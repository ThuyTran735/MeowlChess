import test from 'node:test';
import assert from 'node:assert/strict';
import { isDeepStrictEqual } from 'node:util';
import { paintMeiMei } from '../extension/lib/coach-meimei-art.js';
import { coachPoseAt, COACH_REACTION_DURATIONS } from '../extension/lib/coach-puppet.js';
import { applyCoachRepertoire, coachAnimationTakeCount, COACH_ANIMATION_LABELS } from '../extension/lib/coach-repertoire.js';
import { applyCoachIdleRepertoire, COACH_IDLE_REPERTOIRE } from '../extension/lib/coach-idle-repertoire.js';
import { COACH_PLAY_ACTIONS, coachPlayPoseAt } from '../extension/lib/coach-play.js';

const at = (kind, take, progress) => coachPoseAt(kind, progress * COACH_REACTION_DURATIONS[kind], 'meimei', take);
const bounds = {
  mouth: [0,1], blink: [0,1], lookX: [-1,1], lookY: [-1,1],
  leftWing: [0,1], rightWing: [0,1], leftEar: [-.18,.18], rightEar: [-.18,.18],
  headTilt: [-.1,.1], headNod: [-8,8], tilt: [-.025,.025], lift: [-12,6], bodyX: [-18,18], tail: [-1,1],
};
const maxStep = { leftWing: .09, rightWing: .09, leftEar: .045, rightEar: .045, headTilt: .02, headNod: 1, bodyX: 1.5, tail: .12 };

// Capture the same vector commands used for the portrait and live animation.
// Find the forelegs by moving each one, independent of path order or colors.
function drawing(pose) {
  const root = [], stack = [root];
  const add = item => stack.at(-1).push(item);
  function group(transform) {
    const children = [];
    add({ ...transform, children });
    stack.push(children);
  }
  paintMeiMei({
    begin(x, y, angle = 0, sx = 1, sy = 1) { group({ x, y, angle, sx, sy }); },
    clip(d) { group({ clip: d }); },
    end() { stack.pop(); },
    path(...args) { add(['path', ...args]); },
    ellipse(...args) { add(['ellipse', ...args]); },
  }, pose);
  assert.equal(stack.length, 1, 'Drawing transforms are balanced');
  return root;
}

test('Mei Mei’s front paws mirror each other at rest and move independently throughout a lift', () => {
  const neutral = drawing({});
  assert.deepEqual(drawing({ leftWing: 0, rightWing: 0 }), neutral);
  const positions = new Set();
  for (let step = 1; step <= 20; step++) {
    const lift = step / 20;
    let rest = neutral, left = drawing({ leftWing: lift }), right = drawing({ rightWing: lift });
    const changed = frame => {
      assert.equal(frame.length, rest.length);
      const differences = rest.flatMap((part, i) => isDeepStrictEqual(part, frame[i]) ? [] : [i]);
      assert.equal(differences.length, 1, `Lifting one paw at ${lift} changes just that limb`);
      return differences[0];
    };
    // Descend through the shared body transforms to the first two distinct limbs.
    let l = changed(left), r = changed(right);
    while (l === r) {
      assert(rest[l].children, 'The paws must be separate drawing groups');
      [rest, left, right] = [rest[l].children, left[l].children, right[r].children];
      l = changed(left); r = changed(right);
    }
    for (const [a, b] of [[rest[l], rest[r]], [left[l], right[r]]]) {
      assert(a.sx < 0 && b.sx > 0, 'Each channel controls its own side');
      assert.deepEqual({ ...a, sx: -a.sx }, b, `Both paws share the same mirrored geometry at lift ${lift}`);
    }
    positions.add(JSON.stringify(left[l]));
  }
  assert.equal(positions.size, 20, 'The painted paw changes through each intermediate position');
});

test('Mei Mei has 73 distinct body performances, even without blink, gaze or mouth cues', () => {
  const idles = COACH_IDLE_REPERTOIRE.meimei;
  assert(Object.isFrozen(idles));
  assert(idles.every(item => Object.isFrozen(item) && Object.isFrozen(item.beats)));
  assert.equal(new Set(idles.map(item => item.beats.map(beat => beat.action).join('/'))).size, 40);
  assert(new Set(idles.flatMap(item => item.beats.map(beat => beat.action))).size >= 20);
  const fingerprints = new Set();
  for (const kind of Object.keys(COACH_REACTION_DURATIONS)) {
    const labels = COACH_ANIMATION_LABELS[kind].meimei;
    assert(Object.isFrozen(labels));
    assert.equal(coachAnimationTakeCount(kind, 'meimei'), kind === 'idle' ? 40 : 3);
    assert.equal(new Set(labels).size, labels.length);
    for (const take of labels.keys()) {
      const frames = Array.from({ length: 49 }, (_, i) => at(kind, take, i / 48));
      const samples = frames.flatMap(pose => Object.keys(maxStep).map(key => Math.round(pose[key] * 100)));
      fingerprints.add(samples.join(','));
    }
  }
  assert.equal(fingerprints.size, 73);
});

test('all cat poses stay in range, use only cat joints and facial cues, and end at rest', () => {
  function check(sample, label) {
    let previous = {};
    for (let tick = 0; tick <= 500; tick++) {
      const pose = sample(tick / 500);
      assert(!pose.leftWing || !pose.rightWing, `${label}: both front paws left the floor at tick ${tick}`);
      for (const [key, value] of Object.entries(pose)) {
        assert(Object.hasOwn(bounds, key), `${label}: unexpected ${key}`);
        const [low, high] = bounds[key];
        assert(Number.isFinite(value) && value >= low && value <= high, `${label}/${key} in range`);
      }
      for (const [key, limit] of Object.entries(maxStep)) {
        assert(Math.abs((pose[key] || 0) - (previous[key] || 0)) < limit, `${label}/${key} jumps at ${tick}`);
      }
      previous = pose;
    }
    for (const t of [-1,0,1,2,NaN,Infinity]) assert(Object.values(sample(t)).every(value => value === 0), label);
  }
  for (const [kind, { meimei }] of Object.entries(COACH_ANIMATION_LABELS)) {
    for (const [take, label] of meimei.entries()) check(t => at(kind, take, t), label);
  }
  for (const action of COACH_PLAY_ACTIONS.meimei) {
    check(t => coachPlayPoseAt(t * action.durationMs, 'meimei', action.variant), action.label);
  }
});

test('Mei Mei shifts weight before changing paws and looks first when the bait switches sides', () => {
  for (const [time, side] of [[.17,1],[.35,-1],[.53,1],[.72,-1]]) {
    const p = at('signature', 0, time);
    assert(p.bodyX * side > 8);
    assert((p.leftWing - p.rightWing) * side > .48);
  }
  const lure = at('tricky', 0, .29), notice = at('tricky', 0, .43), catchIt = at('tricky', 0, .54);
  assert(lure.lookX < -.6 && lure.leftWing > .5 && lure.tail < -.5);
  assert(notice.lookX > .7 && notice.headTilt < 0 && notice.rightWing < .1);
  assert(catchIt.headTilt > .08 && catchIt.rightWing > .8 && catchIt.tail > .75);
  assert.equal(catchIt.blink, 0);
});

test('quiet idles and gentle replies ignore stale poses while speech retains its envelope', () => {
  const stale = Object.freeze({ mouth: .57, blink: .24, feather: 1, book: 1, wing: .7, tail: Infinity, winkRight: 1 });
  for (let take = 0; take < 40; take++) {
    for (const t of [.14,.32,.47,.61,.76]) {
      const p = applyCoachIdleRepertoire(t, 'meimei', take);
      assert.deepEqual(p, applyCoachRepertoire('idle', stale, t, 'meimei', take + 40));
      assert.equal(p.mouth, 0);
      assert(p.leftWing <= .45 && p.rightWing <= .45);
      assert(Math.abs(p.headTilt) <= .065 && Math.abs(p.headNod) <= 4);
      if (take < 32) assert(!p.bodyX && !p.tilt && !p.lift);
    }
  }
  for (let take = 0; take < 3; take++) {
    for (const t of [.15,.3,.5,.66,.84]) {
      const p = applyCoachRepertoire('talk', stale, t, 'meimei', take);
      assert.equal(p.mouth, stale.mouth);
      assert.equal(p.blink, stale.blink);
      assert(!p.wing && !p.feather && !p.book && !p.winkRight);
      const gentle = at('encourage', take, t);
      assert(!gentle.lift && !gentle.bodyX && gentle.leftWing <= .35 && gentle.rightWing <= .35);
    }
  }
  assert.deepEqual(applyCoachIdleRepertoire(.35, 'meimei', -1), applyCoachIdleRepertoire(.35, 'meimei', 39));
  assert.deepEqual(at('signature', NaN, .35), at('signature', 0, .35));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { coachPoseAt, COACH_REACTION_DURATIONS as durations } from '../extension/lib/coach-puppet.js';
import { COACH_PLAY_ACTIONS, coachPlayPoseAt } from '../extension/lib/coach-play.js';
import { COACH_ANIMATION_LABELS, coachAnimationTakeCount, applyCoachRepertoire } from '../extension/lib/coach-repertoire.js';
import { MEIMEI_LIMITS as catLimits } from '../extension/lib/coach-meimei-motion.js';

const coach = 'ayebruh';
const poseAt = (kind, take, t) => coachPoseAt(kind, durations[kind]*t, coach, take);

test('Chíp looks up and calls twice, with an open-eyed second beat', () => {
  for (const kind of ['greeting','signature','brilliant']) {
    const first = poseAt(kind,0,.27), pause = poseAt(kind,0,.43), second = poseAt(kind,0,.55);
    assert(first.mouth > .8 && pause.mouth === 0 && second.mouth > .95, kind);
    assert(second.headNod < -6 && second.lift < -8 && !second.blink, kind);
    assert(second.leftEar < -.12 && second.rightEar > .12, kind);
  }
  assert(poseAt('signature',0,.55).headTilt > .09);
  const tap = coachPlayPoseAt(COACH_PLAY_ACTIONS[coach][0].durationMs*.55,coach,0);
  assert(tap.headTilt > .09 && tap.headNod < -7 && !tap.blink && tap.mouth > .95);
});

test('Chíp keeps one paw planted through every idle, reaction and click', () => {
  const fingerprints = new Set();
  function check(label, sample) {
    const body = [];
    for (let i=0; i<=200; i++) {
      const p = sample(i/200);
      assert(!(p.leftWing && p.rightWing), label);
      for (const [key,v] of Object.entries(p)) {
        assert(Object.hasOwn(catLimits,key), label+' has unexpected joint '+key);
        const [lo,hi] = catLimits[key];
        assert(Number.isFinite(v) && v >= lo && v <= hi, label+'/'+key);
        if(i===0 || i===200) assert.equal(v,0,label+' must start and end at rest');
      }
      for (const key of ['leftWing','rightWing','leftEar','rightEar','tail','bodyX','headNod','headTilt','lift','tilt']) {
        body.push(Math.round((p[key] || 0)*100));
      }
    }
    const signature = body.join(',');
    assert(!fingerprints.has(signature), label+' needs a distinct movement');
    fingerprints.add(signature);
  }
  for (const [kind, labels] of Object.entries(COACH_ANIMATION_LABELS)) {
    const count = kind === 'idle' ? 40 : 3;
    assert.equal(coachAnimationTakeCount(kind,coach),count);
    assert.equal(new Set(labels[coach]).size,count);
    for (const [take,name] of labels[coach].entries()) check(name,t=>poseAt(kind,take,t));
  }
  for (const {label,variant,durationMs} of COACH_PLAY_ACTIONS[coach]) {
    check(label,t=>coachPlayPoseAt(durationMs*t,coach,variant));
  }
  assert.equal(fingerprints.size,77);
});

test('Chíp keeps speech timing separate from quiet idles and encouragement', () => {
  const stale = Object.freeze({mouth:.73, blink:.27, leftWing:1, rightWing:1, tail:Infinity, feather:1});
  for (let take=0; take<40; take++) for (const t of [.13,.33,.54,.74,.9]) {
    const quiet=applyCoachRepertoire('idle', stale, t, coach, take);
    assert(quiet.mouth===0 && !quiet.feather && quiet.leftWing <= .45 && quiet.rightWing <= .45);
    if (take < 32) assert(!quiet.bodyX && !quiet.tilt && !quiet.lift);
    if (take < 3) {
      const talk=applyCoachRepertoire('talk', stale, t, coach, take);
      assert.equal(talk.mouth,stale.mouth);
      assert.equal(talk.blink,stale.blink);
      assert(talk.leftWing<=.28 && talk.rightWing<=.28);
      const gentle=poseAt('encourage',take,t);
      assert(!gentle.mouth && !gentle.lift && !gentle.bodyX);
    }
  }
});

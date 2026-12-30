import test from 'node:test';
import assert from 'node:assert/strict';
import { coachPoseAt, COACH_REACTION_DURATIONS } from '../extension/lib/coach-puppet.js';
import { paintMeowlPart } from '../extension/lib/coach-meowl-art.js';
import { coachArtworkId, coachPortraitUrl, coachPuppetUrl } from '../extension/lib/coach-portraits.js';
import { COACH_ANIMATION_LABELS } from '../extension/lib/coach-repertoire.js';
import { coachSoundKind } from '../extension/lib/coach-sound-profiles.js';
import { readFile } from 'node:fs/promises';

test('all coach reactions have finite bounded poses and settle to the original portrait', () => {
  for (const coachId of ['meowl','owl','paws','mellow','scout']) for (const [kind,duration] of Object.entries(COACH_REACTION_DURATIONS)) {
    for (const time of [-100,0,duration,duration+200,Infinity,NaN]) {
      assert(Object.values(coachPoseAt(kind,time,coachId)).every(value=>value===0), `${kind}/${coachId} neutral at ${time}`);
    }
    for (let time=0;time<=duration;time+=10) {
      const pose=coachPoseAt(kind,time,coachId);
      assert(Object.values(pose).every(Number.isFinite));
      for (const key of ['mouth','blink','breathe']) assert((pose[key]||0)>=0&&(pose[key]||0)<=1,`${kind} ${key} bounded`);
      for (const key of ['leftWing','rightWing']) assert((pose[key]||0)>=0&&(pose[key]||0)<=1.35,`${kind} wing bounded`);
      for (const key of ['winkLeft','winkRight','squash','bodyBend','blep','eyeSmile','breathe']) assert.equal(pose[key]||0,0,`${kind} never uses ${key}`);
      assert(Math.abs(pose.tilt||0)<=.025);
      assert((pose.lift||0)>=-12&&(pose.lift||0)<=6);
    }
  }
});

test('Meowl follows and bats a feather with separate wings; curiosity stays grounded and idle stays quiet', () => {
  const duration=COACH_REACTION_DURATIONS.signature;
  const first=coachPoseAt('signature',duration*.255);
  const second=coachPoseAt('signature',duration*.515);
  assert(first.rightWing>1&&first.leftWing<.3&&first.featherX>250);
  assert(second.leftWing>1&&second.rightWing<.3&&second.featherX< -250);
  assert.equal(first.feather,1); assert.equal(second.feather,1);
  for (let time=0;time<1600;time+=40) {
    const pose=coachPoseAt('curious',time);
    assert.equal(pose.lift||0,0); assert.equal(pose.wing,0);
  }
  const idles=Array.from({length:24},(_,index)=>coachPoseAt('idle',COACH_REACTION_DURATIONS.idle*index/24));
  for(const idle of idles) for(const key of ['leftStep','rightStep','bodyX','lift','squash','breathe','mouth'])assert.equal(idle[key]||0,0);
  assert(idles.some(idle=>idle.leftEar>0), 'Meowl quietly listens while waiting.');
});

test('coach personalities have distinct timing without changing the source drawing', () => {
  assert.notDeepEqual(coachPoseAt('greeting',450,'owl'),coachPoseAt('greeting',450,'paws'));
  const pose=coachPoseAt('talk',300);pose.mouth=200;
  assert(coachPoseAt('talk',300).mouth<=1);
  assert.deepEqual(coachPoseAt('talk',200,'unknown'),coachPoseAt('talk',200,'meowl'));
});

test('Great has a grounded single-wing acknowledgment distinct from Best and Brilliant', () => {
  const great = coachPoseAt('great', 440);
  assert(great.rightWing > .2);
  assert.equal(great.wing, 0);
  assert.equal(great.lift, 0);
  assert.notDeepEqual(great, coachPoseAt('celebrate', 440));
  assert.notDeepEqual(great, coachPoseAt('brilliant', 440));
});

test('Tricky has 27 distinct physical performances and keeps the eyes open on the reveal', () => {
  const actions = new Set(), names = new Set();
  const sample = (kind, coach, take) => Array.from({ length: 101 }, (_, tick) =>
    coachPoseAt(kind, COACH_REACTION_DURATIONS[kind] * tick / 100, coach, take));
  const physical = poses => JSON.stringify(poses.map(pose =>
    ['leftWing','rightWing','leftElbow','rightElbow','leftStep','rightStep','book','pennant','mug','magnifier','feather','tail']
      .map(key => Math.round((pose[key] || 0) * 100))));
  for (const [coach, labels] of Object.entries(COACH_ANIMATION_LABELS.tricky)) {
    const curious = [0,1,2].map(take => physical(sample('curious', coach, take)));
    for (const [take, name] of labels.entries()) {
      const poses = sample('tricky', coach, take);
      const action = physical(poses);
      assert(!curious.includes(action), name);
      actions.add(action); names.add(name);
      if (take === 0) {
        const reveal = poses.reduce((a,b) => (a.mouth ?? 0) > (b.mouth ?? 0) ? a : b);
        assert(reveal.mouth > .3 && reveal.blink === 0, name);
      }
    }
  }
  assert.equal(actions.size, 27); assert.equal(names.size, 27);
  assert.equal(coachSoundKind('tricky'), 'curious');
});

test('every coach has a local vector portrait shared with its resting animation', async () => {
  const ids = ['meowl', 'owl', 'paws', 'mellow', 'scout', 'evil', 'baby', 'meimei', 'ayebruh'];
  const portraits = ids.map(id => coachPortraitUrl(id));
  assert.equal(new Set(portraits).size, ids.length);
  for (const id of ids) {
    assert.equal(coachArtworkId(id), id);
    assert(coachPortraitUrl(id).endsWith(`MeowlChess-coach-${id}.svg`));
    assert.equal(coachPuppetUrl(id), coachPortraitUrl(id));
    const svg = await readFile(new URL(coachPuppetUrl(id)), 'utf8');
    assert.match(svg, /width="1254" height="1254"/);
    assert.match(svg, /<path\b/);
    assert.doesNotMatch(svg, /<image\b|data:image|<script|<foreignObject|https?:\/\/(?!www\.w3\.org)/i);
  }
  assert.notEqual(coachPortraitUrl('ayebruh', true), coachPuppetUrl('ayebruh'));
  assert.equal(coachPortraitUrl('unknown'), coachPortraitUrl('meowl'));
  assert.equal(coachPuppetUrl('unknown'), coachPuppetUrl('meowl'));
});

test('Meowl leans onto the supporting paw without sliding it sideways', () => {
  function joint(part, pose) {
    let pivot;
    paintMeowlPart({
      begin(x,y,angle=0) { pivot ??= {x:x+(pose.bodyX||0),y,angle}; },
      end() {}, clip() {}, layer() {}, path() {}, ellipse() {},
    }, 'meowl', part, pose);
    return pivot;
  }
  for(const [support,moving,sign] of [['right','left',1],['left','right',-1]]) {
    const pose={bodyX:sign*10,[moving+'Step']:18};
    const planted=joint(support+'Foot',{});
    assert.deepEqual(joint(support+'Foot',pose),planted);
    assert(joint(moving+'Foot',pose).y < joint(moving+'Foot',{}).y);
    const hip=joint('head',pose);
    assert(hip.angle*sign>0,'The upper body shifts toward the planted paw');
    for(const wing of ['leftWing','rightWing']) assert.deepEqual(joint(wing,pose),hip);
  }
});

test('each Meowl carries its face colors through its torso, wings and gripping feathers', () => {
  function fills(id, part) {
    const colors = new Set();
    const record = color => { if (color) colors.add(color); };
    paintMeowlPart({
      begin() {}, end() {}, clip() {}, layer() {},
      path(_shape, color) { record(color); },
      ellipse(_x, _y, _rx, _ry, color) { record(color); },
    }, id, part, { leftWing: 1, rightWing: 1 });
    return colors;
  }
  for (const id of ['meowl','baby','owl','paws','mellow','scout','evil']) {
    const face = fills(id, 'head'), body = fills(id, 'body');
    for (const color of body) assert(face.has(color), id + ' has an unmatched body color ' + color);
    for (const side of ['left','right']) {
      const wing = fills(id, side + 'Wing'), grip = fills(id, side + 'Grip');
      // Base coat, highlight, tabby stripe and cream spots, plus a deeper feather shade.
      assert([...wing].filter(color => body.has(color)).length >= 4, id + ' wing lost its coat colors');
      for (const color of grip) assert(wing.has(color), id + ' grip changed color');
    }
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {COACH_MEOW_CLIPS} from '../extension/lib/coach-audio-clips.js';
import {coachSoundBank} from '../extension/lib/coach-sound-profiles.js';
import {createCoachMouthEnvelope} from '../extension/lib/coach-mouth-envelope.js';
const folder=new URL('../extension/sounds/coaches/',import.meta.url);
test('the expanded local sound bank contains 45 distinct documented real cat clips',async()=>{
 const manifest=JSON.parse(await readFile(new URL('provenance.json',folder),'utf8'));
 const files=(await readdir(folder)).filter(name=>name.endsWith('.wav')).sort();
 assert(COACH_MEOW_CLIPS.length>=45);assert.deepEqual(COACH_MEOW_CLIPS.map(c=>c.file).sort(),files);
 const digests=new Set(),newSources=new Set();
 for(const clip of COACH_MEOW_CLIPS){
  const bytes=await readFile(new URL(clip.file,folder)),record=manifest.clips.find(c=>c.file===clip.file);
  assert(record,clip.file+' needs provenance');assert.equal(record.source.license,'CC0-1.0');assert.match(record.source.page,/^https:\/\/freesound\.org\/people\/[^/]+\/sounds\/\d+\/$/);
  const hash=createHash('sha256').update(bytes).digest('hex');assert.equal(hash,record.sha256,clip.file+' provenance hash');assert(!digests.has(hash),clip.file+' duplicates existing audio');digests.add(hash);
  assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WAVE');assert.equal(bytes.readUInt16LE(20),1);assert.equal(bytes.readUInt16LE(22),1);assert.equal(bytes.readUInt32LE(24),32000);assert.equal(bytes.readUInt16LE(34),16);
  const samples=bytes.readUInt32LE(40)/2,duration=samples/32000;assert(duration>.05&&duration<5,clip.file+' duration');assert.equal(bytes.length,44+samples*2);
  let energy=0,peak=0;for(let n=0;n<samples;n++){const value=bytes.readInt16LE(44+n*2)/32768;peak=Math.max(peak,Math.abs(value));energy+=value*value;}
  assert(peak>.05&&peak<1,clip.file+' must be audible without clipped samples');assert(energy/samples>.00001,clip.file+' must contain a real signal');
  if(Number(clip.id.slice(5))>=26){newSources.add(record.source.id);assert(record.source.checked>='2026-11-04');assert.match(record.processing,/Original pitch and speed preserved/);assert.equal(bytes.readInt16LE(44),0);assert.equal(bytes.readInt16LE(bytes.length-2),0);}
 }
 assert(newSources.size>=10,'New calls come from10distinct recordings, not pitch variants of old clips.');
});

test('Baby and Mellow have real kitten and purr voices with distinct reaction choices',()=>{
 const kitten=COACH_MEOW_CLIPS.filter(c=>c.sound==='kitten-meow'&&c.coaches?.includes('baby'));
 const purr=COACH_MEOW_CLIPS.filter(c=>c.sound==='purr'&&c.coaches?.includes('mellow'));
 assert(kitten.length>=4,'Baby needs several genuine kitten calls');
 for(const kind of ['talk','greeting','curious','encourage','brilliant','celebrate']) assert(kitten.filter(c=>c.kinds.includes(kind)).length>=3,kind+' needs a varied kitten bank');
 assert.notDeepEqual(kitten.filter(c=>c.kinds.includes('talk')).map(c=>c.id),kitten.filter(c=>c.kinds.includes('brilliant')).map(c=>c.id));
 for(const kind of ['talk','greeting','encourage']) assert(purr.filter(c=>c.kinds.includes(kind)).length>=2,kind+' needs calm purr choices');
});

async function recordedMouth(clip) {
  const bytes = await readFile(new URL(clip.file, folder));
  const sampleRate = bytes.readUInt32LE(24);
  const samples = Float32Array.from({ length: bytes.readUInt32LE(40) / 2 }, (_, i) => bytes.readInt16LE(44 + 2 * i) / 32768);
  const duration = samples.length / sampleRate;
  const mouth = createCoachMouthEnvelope({ duration, sampleRate, getChannelData: () => samples }, clip.sound);
  return { duration, mouth, frames: Array.from({ length: Math.ceil(duration * 100) }, (_, frame) => mouth(frame / 100)) };
}

test('Mei Mei uses short meows, with a softer purr-chirp for encouragement and a mouth timed to each recording', async () => {
  const bank = kind => coachSoundBank(COACH_MEOW_CLIPS, 'meimei', kind);
  assert(bank('talk').some(clip => clip.id === 'meow-15'));
  for (const kind of ['talk', 'greeting', 'approve', 'brilliant']) {
    assert(bank(kind).every(clip => clip.sound === 'meow'));
  }
  assert(bank('encourage').some(clip => clip.sound === 'purr-chirp'));
  const clips = new Set(['talk', 'greeting', 'curious', 'encourage', 'approve', 'brilliant'].flatMap(bank));
  for (const clip of clips) {
    const { duration, mouth, frames } = await recordedMouth(clip);
    assert(duration < 1, clip.file);
    const peak = Math.max(...frames);
    assert(peak > .1 && peak <= (clip.sound === 'purr-chirp' ? .42 : .9), clip.file);
    assert.equal(mouth(0), 0);
    assert.equal(mouth(duration), 0);
  }
});

test('Chíp greets with two distinct mouth openings and saves longer calls for Brilliant moves', async () => {
  const bank = kind => coachSoundBank(COACH_MEOW_CLIPS, 'ayebruh', kind);
  const calls = bank('signature');
  assert.deepEqual(calls, bank('greeting'));
  assert(calls.length >= 3);
  for (const clip of calls) {
    const { frames } = await recordedMouth(clip);
    // Two strong peaks separated by a visible dip and at least 160 ms.
    const doubleTake = frames.some((value, i) => {
      if (i < 8 || i + 8 >= frames.length) return false;
      const threshold = Math.max(.55, value + .2);
      return frames.slice(0, i - 7).some(v => v >= threshold)
        && frames.slice(i + 8).some(v => v >= threshold);
    });
    assert(doubleTake, clip.file);
  }
  assert(bank('encourage').every(clip => clip.sound.includes('chirp')));
  const cheers = await Promise.all(bank('brilliant').map(recordedMouth));
  assert(cheers.filter(clip => clip.duration > 1).length >= 3);
});

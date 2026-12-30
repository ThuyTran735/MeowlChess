import { coachFaceId, coachEyeArt, coachMouthArt, drawCoachFaceArt } from './coach-face-art.js';

/** Animation bases contain clean fur. Static and animated features share one scene. */
export function createCoachEyes(_artwork, _document, coachId = 'meowl') {
  return { coachId: coachFaceId(coachId) };
}
// Small glances need to travel far enough to read at portrait size. Ease out
// near the original drawing's limits, retaining the same pupil size and ink.
function gaze(value) {
  const t = Number.isFinite(value) ? Math.max(-1, Math.min(1, value)) : 0;
  return t * (1.45 - .45 * t * t);
}
export function drawCoachEyes(context, eyes, closed = 0, lookX = 0, lookY = 0) {
  drawCoachFaceArt(context, coachEyeArt(eyes.coachId, {blink:closed, lookX:gaze(lookX), lookY:gaze(lookY)}));
}
export function drawCoachMouth(context, eyes, amount = 0) {
  drawCoachFaceArt(context, coachMouthArt(eyes.coachId, amount));
}

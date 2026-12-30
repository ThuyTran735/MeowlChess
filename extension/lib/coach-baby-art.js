import { COACH_WING_GEOMETRY } from './coach-wing-kinematics.js';

const torsoWidth=.99;
export const BABY_PAW_WIDTH=.99/torsoWidth;

// Fixed, independent proportions preserve the kitten's head and paws when
// it bends a wing. The feet share the hips' anchor, with a rounder toe.
export function babyFrame(layer,side) {
  if(layer==='head'||layer.endsWith('Ear')) return [626,535,626,1150+(535-1150)*.54,1.04,1.09];
  if(layer.endsWith('Wing')||layer.endsWith('Grip')) {
    const [x,y]=COACH_WING_GEOMETRY[side].shoulder;
    return [x,y,626+(x-626)*1.035,1150+(y-1150)*.54,.59,.59];
  }
  return [626,1150,626,1150,torsoWidth,.54];
}

export function babyBodyFrame(context) {
  const [x,y,tx,ty,sx,sy]=babyFrame('body');
  context.translate(tx,ty);context.scale(sx,sy);context.translate(-x,-y);
}

import { drawCoachBook } from './coach-accessories.js';
import { resolveCoachWingPose, coachWingGrip, coachBookCarryOffset, coachMugCarryOffset } from './coach-wing-kinematics.js';
import { drawCoachPitchfork, resolveEvilPitchforkPose, coachPitchforkSvg } from './coach-pitchfork.js';
import { drawMeiMei } from './coach-meimei-art.js';
import { drawAyeBruh } from './coach-ayebruh-art.js';
import { drawCat } from './coach-cat-canvas.js';
import { paintMeowlPart } from './coach-meowl-art.js';
import { coachArtworkId } from './coach-portraits.js';

export function createCoachPuppet(_image,_document,coachId='meowl') {
  return {coachId:coachArtworkId(coachId),width:1254,height:1254};
}

function feather(context,pose) {
  if(!(pose.feather>.01)) return;
  context.save();context.globalAlpha=pose.feather;context.translate(626+pose.featherX,pose.featherY);context.rotate(pose.featherAngle||0);
  context.fillStyle='#e8dfbd';context.strokeStyle='#74664d';context.lineWidth=4;context.lineCap='round';
  context.beginPath();context.moveTo(0,-53);context.bezierCurveTo(-39,-22,-29,15,0,39);
  context.bezierCurveTo(35,4,29,-34,0,-53);context.closePath();context.fill();context.stroke();
  context.beginPath();context.moveTo(0,-40);context.quadraticCurveTo(-5,11,2,52);context.stroke();
  context.lineWidth=2;
  for(const [y,spread] of [[-24,17],[-8,22],[9,18],[23,10]]) {
    context.beginPath();context.moveTo(-2,y+8);context.lineTo(-spread,y-3);context.moveTo(-2,y+8);context.lineTo(spread,y-3);context.stroke();
  }
  context.restore();
}

function drawMug(context,pose) {
  if(!(pose.mug>.01))return;
  context.save();context.globalAlpha=Math.min(1,pose.mug*8);context.translate(626,795-(pose.mugLift||0));
  context.lineJoin='round';context.lineCap='round';context.strokeStyle='#564455';context.lineWidth=6;
  context.beginPath();context.moveTo(58,-30);context.bezierCurveTo(111,-42,113,36,59,27);context.stroke();
  context.fillStyle='#aa8cae';context.beginPath();context.moveTo(-65,-43);context.lineTo(65,-43);
  context.lineTo(56,35);context.quadraticCurveTo(0,66,-56,35);context.closePath();context.fill();context.stroke();
  context.strokeStyle='#c9afd0';context.lineWidth=4;context.beginPath();context.moveTo(-51,-21);context.lineTo(-46,24);context.stroke();
  context.strokeStyle='#564455';context.lineWidth=6;
  context.fillStyle='#f3e3c4';context.beginPath();context.ellipse(0,-43,65,14,0,0,Math.PI*2);context.fill();context.stroke();
  context.fillStyle='#8d6248';context.beginPath();context.ellipse(0,-43,53,7,0,0,Math.PI*2);context.fill();
  context.fillStyle='#f3dfbd';context.beginPath();context.ellipse(0,13,18,14,0,0,Math.PI*2);context.fill();
  for(const [x,y]of[[-20,-6],[-7,-15],[9,-15],[23,-4]]){context.beginPath();context.ellipse(x,y,6,8,-x*.02,0,Math.PI*2);context.fill();}
  if(pose.steam>.01){
    context.globalAlpha*=pose.steam*.7;context.strokeStyle='#e7ded0';context.lineWidth=5;
    const drift=Math.sin((pose.steamPhase||0)*Math.PI*2)*9;
    for(const [x,offset]of[[-29,8],[0,-8],[29,2]]){
      context.beginPath();context.moveTo(x,-65);context.bezierCurveTo(x-16+drift,-90,x+15+drift,-104+offset,x+drift,-130+offset);context.stroke();
    }
  }
  context.restore();
}

function drawMagnifier(context,pose) {
  if(!(pose.magnifier>.01))return;
  const tip=coachWingGrip(pose,'right');
  context.save();context.globalAlpha=pose.magnifier;context.translate(...tip);context.rotate(pose.glassAngle||0);
  context.lineCap='round';context.strokeStyle='#493e2d';context.lineWidth=17;
  context.beginPath();context.moveTo(0,26);context.lineTo(0,-61);context.stroke();
  context.strokeStyle='#bd9862';context.lineWidth=9;context.stroke();
  context.fillStyle='rgba(187,220,204,.24)';context.strokeStyle='#493e2d';context.lineWidth=9;
  context.beginPath();context.arc(0,-110,49,0,Math.PI*2);context.fill();context.stroke();
  context.strokeStyle='#c3a66d';context.lineWidth=4;context.beginPath();context.arc(0,-110,43,0,Math.PI*2);context.stroke();
  context.strokeStyle='#eee7d0';context.lineWidth=6;context.beginPath();context.arc(-4,-112,31,Math.PI*1.1,Math.PI*1.55);context.stroke();
  context.restore();
}

function drawPennant(context,pose) {
  if(!(pose.pennant>.01))return;
  const tip=coachWingGrip(pose,'left'),flutter=(pose.flagFlutter||0)*35;
  context.save();context.globalAlpha=pose.pennant;context.translate(...tip);context.lineJoin='round';context.lineCap='round';
  context.strokeStyle='#614c32';context.lineWidth=8;context.beginPath();context.moveTo(0,38);context.lineTo(0,-207);context.stroke();
  context.fillStyle='#e0b66a';context.beginPath();context.arc(0,-211,9,0,Math.PI*2);context.fill();
  context.fillStyle='#38495f';context.strokeStyle='#d9b475';context.lineWidth=5;
  context.beginPath();context.moveTo(4,-199);context.quadraticCurveTo(58,-209+flutter,139,-175+flutter);
  context.lineTo(100,-137+flutter);context.lineTo(140,-100+flutter);context.quadraticCurveTo(64,-122+flutter,4,-105);context.closePath();context.fill();context.stroke();
  context.fillStyle='#efd9aa';context.beginPath();context.ellipse(54,-147+flutter*.3,15,12,0,0,Math.PI*2);context.fill();
  for(const [x,y]of[[37,-163],[50,-172],[63,-171],[74,-160]]){context.beginPath();context.ellipse(x,y+flutter*.3,5,6,0,0,Math.PI*2);context.fill();}
  context.restore();
}

function props(context,id,original,pose) {
  if(id==='owl' && pose.book>0) {
    context.save(); context.translate(...coachBookCarryOffset(original,pose));
    drawCoachBook(context,pose.book,pose.pageTurn); context.restore();
  }
  if(id==='mellow' && pose.mug>0) {
    context.save(); context.translate(...coachMugCarryOffset(original,pose));
    drawMug(context,pose); context.restore();
  }
  if(id==='scout') drawMagnifier(context,pose);
  if(id==='paws') drawPennant(context,pose);
}

// A single layer can also be painted separately, in its own joint space.
export function drawMeowlLayer(ctx,id,layer,pose={}) {
  drawCat(ctx,pose,g=>paintMeowlPart(g,id,layer,pose),1254);
}

export function paintMeowl(g,id,source={},foreground=true) {
  let pose=resolveCoachWingPose(source,id);
  if(id==='evil') pose=resolveEvilPitchforkPose(pose);
  g.begin(626+(pose.bodyX||0),1150+(pose.lift||0),pose.tilt||0);
  g.begin(-626,-1150);
  for(const layer of ['body','head','leftWing','rightWing']) paintMeowlPart(g,id,layer,pose);
  if(id==='meowl') paintMeowlPart(g,id,'breast',pose);
  if(id==='evil') g.layer(ctx=>drawCoachPitchfork(ctx,pose),()=>coachPitchforkSvg(pose));
  else g.layer(ctx=>props(ctx,id,source,pose),()=>'');
  if(foreground) for(const side of ['left','right']) {
    const amount=pose[side+'Grip'];
    if(!(amount>.001))continue;
    // Cover only the near feathers, leaving the object visible on both sides.
    g.begin(0,0);
    g.layer(ctx=>{ctx.globalAlpha*=amount;},()=>'');
    paintMeowlPart(g,id,side+'Grip',pose);
    g.end();
  }
  g.end();g.end();
  if(pose.feather>.01) g.layer(ctx=>feather(ctx,pose),()=>'');
}

export function drawCoachPuppet(context,puppet,pose={},foreground=true) {
  if(puppet.coachId==='meimei') return drawMeiMei(context,pose);
  if(puppet.coachId==='ayebruh') return drawAyeBruh(context,pose);
  drawCat(context,pose,g=>paintMeowl(g,puppet.coachId,pose,foreground),1254);
}

import assert from 'node:assert/strict';
import { cp, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, dirname, basename } from 'node:path';
import { chromium } from 'playwright-core';
import { closeTestContext } from './ui-helpers.mjs';

const root=resolve(import.meta.dirname,'..'),temporaryRoot=resolve(tmpdir());
const profilePrefix='MeowlChess-coach-body-test-',bundlePrefix='MeowlChess-coach-body-bundle-';
const profile=await mkdtemp(join(temporaryRoot,profilePrefix)),bundle=await mkdtemp(join(temporaryRoot,bundlePrefix)),extension=join(bundle,'extension');
const baseline=process.argv.includes('--baseline');
const sourceExtension=baseline?join(root,'test-results/MeowlChess-refinement-baseline'):join(root,'extension');
const html='<meta charset="utf-8"><title>MeowlChess body coverage</title><script type="module" src="body-fixture.js"></script>';
const script=`
import {createCoachPuppet,drawCoachPuppet,coachPoseAt,COACH_REACTION_DURATIONS as durations} from './lib/coach-puppet.js';
import {coachPuppetUrl} from './lib/coach-portraits.js';
import * as renderer from './lib/coach-action-renderer.js';
const ids=['meowl','owl','paws','mellow','scout','evil'],images=[],puppets=[],creationMs=[];
for(const id of ids){const image=new Image();image.src=coachPuppetUrl(id);await image.decode();images.push(image);const start=performance.now();puppets.push(createCoachPuppet(image,document,id));creationMs.push({id,ms:performance.now()-start});}
function canvas(w=1254,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function paint(index,pose={},bodyOnly=false){
  const c=canvas(),ctx=c.getContext('2d',{willReadFrequently:true});
  if(!bodyOnly)drawCoachPuppet(ctx,puppets[index],pose);
  else if(renderer.drawMeowlLayer)renderer.drawMeowlLayer(ctx,ids[index],'body',pose);
  else { // --baseline may load a pre-vector reference build.
    const body=puppets[index].rigid.body;ctx.drawImage(body.canvas,body.x,body.y);
  }
  return c;
}
function avatarPixels(image){const c=canvas(320),ctx=c.getContext('2d');ctx.fillStyle='#25251f';ctx.fillRect(0,0,320,320);ctx.drawImage(image,0,0,320,320);return ctx.getImageData(0,0,320,320).data;}
// Anatomical interior, independent of wing silhouettes and their erase masks.
const rows=[[630,547,706],[670,505,747],[700,490,762],[750,477,775],[800,475,777],[850,485,767],[890,506,746],[920,539,713]];
function probes(c,pose={}){const ctx=c.getContext('2d'),result=[],a=pose.tilt||0;for(const[y,left,right]of rows)for(let x=left;x<=right;x+=8){const dx=x-626,dy=y-1150,px=Math.round(626+dx*Math.cos(a)-dy*Math.sin(a)+(pose.bodyX||0)),py=Math.round(1150+dx*Math.sin(a)+dy*Math.cos(a)+(pose.lift||0));const alpha=ctx.getImageData(px,py,1,1).data[3];if(alpha<245)result.push({x,y,alpha});}return result;}
const poses=[{leftWing:1.25,rightWing:1.25},{leftWing:1.1,rightElbow:1.55},{rightWing:1.1,leftElbow:1.55},{leftWing:.12,rightWing:.12,leftElbow:1.6,rightElbow:1.6}];
window.bodyCheck={
 materials(){
  const silhouettes=[];
  for(let index=0;index<ids.length;index++){
    const pixels=paint(index,{},true).getContext('2d').getImageData(0,0,1254,1254).data;
    const alpha=(x,y)=>pixels[(y*1254+x)*4+3];
    let holes=0,area=0,narrowest=Infinity;
    // Scan every interior pixel across the rounded shoulders, waist and hips.
    // This also catches pinholes between our fixed animation probes.
    for(let y=660;y<=880;y++){
      let left=360,right=900;
      while(left<626&&alpha(left,y)<245)left++;
      while(right>626&&alpha(right,y)<245)right--;
      narrowest=Math.min(narrowest,right-left);
      for(let x=left+2;x<=right-2;x++){
        area++;
        if(alpha(x,y)<245)holes++;
      }
    }
    silhouettes.push({id:ids[index],holes,area,narrowest});
  }
  return{silhouettes,creationMs};
 },
 inspect(){const cases=[],rest=[];
 for(let index=0;index<ids.length;index++){
  cases.push({id:ids[index],kind:'isolated torso',holes:probes(paint(index,{},true))});
  for(const [take,pose]of poses.entries())cases.push({id:ids[index],kind:'wing extent '+take,holes:probes(paint(index,pose),pose)});
  for(let take=0;take<3;take++)for(let frame=1;frame<16;frame++){const pose=coachPoseAt('signature',durations.signature*frame/16,ids[index],take);cases.push({id:ids[index],kind:'signature '+take+' frame '+frame,holes:probes(paint(index,pose),pose)});}
  const originalImage=paint(index),original=originalImage.getContext('2d').getImageData(0,0,1254,1254).data,originalAvatar=avatarPixels(originalImage);
  for(const [label,pose]of [['blink',{blink:.8}],['start',{leftWing:.00011,rightWing:.00011}]]){
   const afterImage=paint(index,pose),after=afterImage.getContext('2d').getImageData(0,0,1254,1254).data,afterAvatar=avatarPixels(afterImage);let opaqueChanges=0,transparentChanges=0,interiorChanges=0,avatarChanges=0,avatarMaxDifference=0;const transparentPixels=[];
   for(let y=580;y<1035;y++)for(let x=340;x<920;x++){const o=(y*1254+x)*4,different=[0,1,2,3].some(k=>Math.abs(original[o+k]-after[o+k])>24);if(different&&original[o+3]===255){opaqueChanges++;if(label==='blink'||(x>535&&x<717&&y>675&&y<870))interiorChanges++;}if(original[o+3]===0&&after[o+3]>24){transparentChanges++;transparentPixels.push([x,y]);}}
   for(let y=Math.ceil(580*320/1254);y<Math.floor(1035*320/1254);y++)for(let x=Math.ceil(340*320/1254);x<Math.floor(920*320/1254);x++){const o=(y*320+x)*4,diff=Math.max(...[0,1,2,3].map(k=>Math.abs(originalAvatar[o+k]-afterAvatar[o+k])));if(diff>24)avatarChanges++;avatarMaxDifference=Math.max(avatarMaxDifference,diff);}
   rest.push({id:ids[index],pose:label,opaqueChanges,transparentChanges,transparentPixels,interiorChanges,avatarChanges,avatarMaxDifference});
  }
 }return{cases,rest};},
 contact(){const c=canvas(1560,1200),ctx=c.getContext('2d');ctx.fillStyle='#343a40';ctx.fillRect(0,0,c.width,c.height);for(let row=0;row<2;row++)for(let index=0;index<6;index++){const x=index*260,y=row*600;ctx.fillStyle='#fff';ctx.font='600 17px system-ui';ctx.fillText(ids[index]+(row?' · raised':' · folded'),x+15,y+28);const pose=row?poses[0]:poses[3];ctx.drawImage(paint(index,pose),330,450,600,680,x+10,y+45,240,272);ctx.fillStyle='#fff';ctx.font='14px system-ui';ctx.fillText('Torso beneath the wings',x+15,y+345);ctx.drawImage(paint(index,{},true),420,550,420,450,x+25,y+363,210,225);}return c.toDataURL('image/png').split(',')[1];}
};window.fixtureReady=true;`;
let context,page;
try{
 await cp(sourceExtension,extension,{recursive:true});await writeFile(join(extension,'body-fixture.html'),html);await writeFile(join(extension,'body-fixture.js'),script);
 context=await chromium.launchPersistentContext(profile,{...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{channel:'chromium'}),headless:true,viewport:{width:1200,height:700},ignoreDefaultArgs:['--disable-extensions'],args:['--mute-audio',`--disable-extensions-except=${extension}`,`--load-extension=${extension}`]});
 const errors=[];await context.route(/^https?:\/\//,route=>route.abort());const worker=context.serviceWorkers()[0]||await context.waitForEvent('serviceworker');page=await context.newPage();page.on('pageerror',error=>errors.push(error.message));await page.goto('chrome-extension://'+new URL(worker.url()).hostname+'/body-fixture.html');await page.waitForFunction(()=>window.fixtureReady);
 const result=await page.evaluate(()=>window.bodyCheck.inspect()),materials=await page.evaluate(()=>window.bodyCheck.materials());await mkdir(join(root,'test-results'),{recursive:true});const tag=baseline?'before':'after';await writeFile(join(root,'test-results/MeowlChess-coach-body-'+tag+'.json'),JSON.stringify({...result,materials},null,2));await writeFile(join(root,'test-results/MeowlChess-coach-body-'+tag+'.png'),Buffer.from(await page.evaluate(()=>window.bodyCheck.contact()),'base64'));
 console.log(JSON.stringify({cases:result.cases.length,withHoles:result.cases.filter(x=>x.holes.length).length,maxHoles:Math.max(...result.cases.map(x=>x.holes.length)),rest:result.rest}));
 if(!baseline){for(const item of result.cases)assert.deepEqual(item.holes,[],item.id+' '+item.kind+' keeps the complete body covered.');for(const item of result.rest){
  assert.equal(item.transparentChanges,0,JSON.stringify(item)+' must not grow a stationary wing, staff or body outline.');
  // A blink must not repaint the body. A subpixel wing rotation may
  // change antialiasing at the outline but must leave the chest untouched.
  assert.equal(item.interiorChanges,0,JSON.stringify(item)+' must not repaint the body interior during a blink.');
  assert(item.opaqueChanges<300,JSON.stringify(item)+' must keep source-edge antialiasing differences bounded.');
  assert(item.avatarChanges<16,JSON.stringify(item)+' must keep displayed body color stable.');
 }}
 console.log(JSON.stringify({materials}));
 if(!baseline)for(const item of materials.silhouettes){
  assert.equal(item.holes,0,item.id+' must have no transparent holes beneath the wings.');
  assert(item.narrowest>=230 && item.area>=64000,item.id+' must have a full torso beneath both wings. '+JSON.stringify(item));
 }
 assert.deepEqual(errors,[]);
}finally{await closeTestContext(context,profile,profilePrefix);if(dirname(bundle)===temporaryRoot&&basename(bundle).startsWith(bundlePrefix))await rm(bundle,{recursive:true,force:true,maxRetries:3});}

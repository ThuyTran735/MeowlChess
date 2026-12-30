import assert from 'node:assert/strict';
import {cp,mkdtemp,mkdir,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve,join,dirname,basename} from 'node:path';
import {chromium} from 'playwright-core';
import {closeTestContext} from './ui-helpers.mjs';

const root=resolve(import.meta.dirname,'..'),output=join(root,'test-results');
const temporary=resolve(tmpdir()),prefix='MeowlChess-catalog-ui-',bundlePrefix='MeowlChess-catalog-source-';
const profile=await mkdtemp(join(temporary,prefix)),bundle=await mkdtemp(join(temporary,bundlePrefix)),extension=join(bundle,'extension');
const phase=process.env.MEOWLCHESS_PREVIEW_PHASE||'complete';
const roster={meowl:'Meowl',owl:'Professor',paws:'Captain',mellow:'Mellow',scout:'Scout',evil:'Evil Meowl',baby:'Baby Meowl',meimei:'Mei Mei',ayebruh:'Chíp'};
const fixture=`
import {createCoachPuppet,drawCoachPuppet,coachPoseAt,COACH_REACTION_DURATIONS as durations} from './lib/coach-puppet.js';
import {drawMeowlLayer} from './lib/coach-action-renderer.js';
import {coachPuppetUrl} from './lib/coach-portraits.js';
import {COACH_ANIMATION_LABELS as labels,coachAnimationTakeCount} from './lib/coach-repertoire.js';
const roster=${JSON.stringify(roster)},ids=Object.keys(roster),names=Object.values(roster),puppets=[];
for(const id of ids){const image=new Image();image.src=coachPuppetUrl(id);await image.decode();puppets.push(createCoachPuppet(image,document,id));}
const catalog=[];for(const coach of ids)for(const[kind,duration]of Object.entries(durations))for(let take=0;take<coachAnimationTakeCount(kind,coach);take++)catalog.push({id:coach+':'+kind+':'+take,coach,kind,take,label:labels[kind][coach][take],duration});
const canvas=document.createElement('canvas');canvas.width=canvas.height=1254;const ctx=canvas.getContext('2d',{willReadFrequently:true});
const forbidden=['squash','bodyBend','winkLeft','winkRight','blep','eyeSmile','leftFlop','rightFlop','breathe','rightReach','leftReach','hug'];
function draw(id,pose){ctx.clearRect(0,0,1254,1254);drawCoachPuppet(ctx,puppets[ids.indexOf(id)],pose);}
function edgePixels(){let count=0;for(const[x,y,w,h]of[[0,0,1254,2],[0,1252,1254,2],[0,2,2,1250],[1252,2,2,1250]]){const data=ctx.getImageData(x,y,w,h).data;for(let i=3;i<data.length;i+=4)if(data[i]>20)count++;}return count;}
function png(c){return c.toDataURL('image/png').split(',')[1];}
function sheet(width,height){const c=document.createElement('canvas');c.width=width;c.height=height;const t=c.getContext('2d');t.fillStyle='#25271f';t.fillRect(0,0,width,height);return[c,t];}
window.catalogFixture={catalog,
 async portraitDifference(coach) {
   const portrait=new Image();
   portrait.src=coachPuppetUrl(coach);
   await portrait.decode();
   draw(coach,{});
   const rest=ctx.getImageData(0,0,1254,1254).data;
   ctx.clearRect(0,0,1254,1254);
   ctx.drawImage(portrait,0,0);
   const still=ctx.getImageData(0,0,1254,1254).data;
   let changes=0, visible=0;
   for (let i=0; i<rest.length; i+=4) {
     if (still[i+3] || rest[i+3]) visible++;
     if ([0,1,2,3].some(channel=>Math.abs(rest[i+channel]-still[i+channel])>32)) changes++;
   }
   return {visible,changes};
 },
 pawContact() {
   // Look at a narrow strip below the back feet. The supporting toes
   // should stay in the same place even as the shoulders shift and roll.
   const failures=[];
   const strip=side=>ctx.getImageData(627 + side*94 - 48,1116,96,24).data;
   draw('meimei',{});
   for(const side of [-1,1]) {
     const rest=strip(side);
     if(rest[3]<200) failures.push({side,reason:'missing resting paw'});
     for(const lift of [.4,.7,1]) {
       const pose={bodyX:side*15,tilt:side*.022,lift:-9,[side===1?'leftWing':'rightWing']:lift};
       draw('meimei',pose);
       const planted=strip(side),raised=strip(-side);
       const drift=planted.filter((v,i)=>Math.abs(v-rest[i])>24).length;
       if(drift>planted.length*.01 || raised.some((v,i)=>i%4===3 && v>100)) failures.push({pose,drift});
     }
     draw('meimei',{});
   }
   return failures;
 },
 pawConnections(id) {
   // Check the rendered silhouette independently of the foreleg paths. A
   // gap at the shoulder or wrist leaves a separate island of opaque ink.
   const size=512, n=size*size, failures=[], queue=new Int32Array(n), mask=new Uint8Array(n);
   const probe=document.createElement('canvas');
   probe.width=probe.height=size;
   const g=probe.getContext('2d',{willReadFrequently:true});
   const puppet=puppets[ids.indexOf(id)];
   g.scale(size/puppet.width,size/puppet.height);
   for (let step=0;step<=20;step++) {
     const lift=step/20;
     for (const pose of step ? [{leftWing:lift},{rightWing:lift},{leftWing:lift,rightWing:lift}] : [{}]) {
       g.clearRect(0,0,puppet.width,puppet.height);
       drawCoachPuppet(g,puppet,pose);
       const pixels=g.getImageData(0,0,size,size).data, areas=[];
       for (let i=0;i<n;i++) mask[i]=pixels[4*i+3]>=200;
       for (let start=0;start<n;start++) {
         if (!mask[start]) continue;
         let read=0, write=0;
         const visit=i=>{if(mask[i]){mask[i]=0;queue[write++]=i;}};
         visit(start);
         while (read<write) {
           const i=queue[read++], x=i%size;
           if (x>0) visit(i-1);
           if (x<size-1) visit(i+1);
           visit(i-size); visit(i+size);
         }
         if (write>=8) areas.push(write); // Exclude isolated antialiasing specks.
       }
       if (areas.length!==1) failures.push({pose,areas});
     }
   }
   return failures;
 },
 initial(){const[c,t]=sheet(ids.length*300,1050);const poses=[{}, {leftWing:1.15,rightWing:1.15},{leftWing:.5,rightWing:.5,headTilt:.1,leftEar:.18,rightEar:-.18,leftStep:28,leftFoot:.3,rightFoot:-.3}];for(let r=0;r<poses.length;r++)for(let i=0;i<ids.length;i++){draw(ids[i],poses[r]);const x=i*300,y=r*350;t.fillStyle='#f2eee4';t.font='600 17px system-ui';t.fillText(names[i]+' · '+['Rest','Raised','Head + legs'][r],x+12,y+28);t.drawImage(canvas,x+8,y+43,284,284);}return png(c);},
 parts(){
   const keys=['body','head','leftEar','rightEar','leftFoot','rightFoot','leftWing','rightWing'];
   const meowls=ids.filter(id=>!['ayebruh','meimei'].includes(id));
   const[c,t]=sheet(keys.length*240,meowls.length*274);
   for(const [row,id] of meowls.entries())for(const [column,key] of keys.entries()){
     const x=column*240,y=row*274;
     t.fillStyle='#f2eee4';t.font='600 16px system-ui';
     t.fillText(roster[id]+' · '+key,x+12,y+24);
     t.save();t.translate(x,y+31);t.scale(240/1254,240/1254);
     drawMeowlLayer(t,id,key);t.restore();
   }
   return png(c);
 },
 check(coach){const items=catalog.filter(a=>a.coach===coach),failures=[];let frames=0;const neutral=()=>{draw(coach,{});return ctx.getImageData(0,0,1254,1254).data;};const rest=neutral();
  for(const item of items){for(const u of[0,.12,.28,.44,.6,.78,.92,1]){const pose=coachPoseAt(item.kind,item.duration*u,coach,item.take);for(const[key,value]of Object.entries(pose))if(!Number.isFinite(value))failures.push({id:item.id,u,reason:'nonfinite '+key});for(const key of forbidden)if(pose[key])failures.push({id:item.id,u,reason:'deformation '+key});draw(coach,pose);const edge=edgePixels();if(edge)failures.push({id:item.id,u,reason:'clipped outer edge',pixels:edge});frames++;}
   const finish=ctx.getImageData(0,0,1254,1254).data;let changed=0;for(let p=0;p<rest.length;p+=4)if([0,1,2,3].some(c=>Math.abs(rest[p+c]-finish[p+c])>18))changed++;if(changed>100)failures.push({id:item.id,reason:'did not settle',pixels:changed});}
  return {coach,takes:items.length,frames,failures};},
 contact(coach,section){const items=catalog.filter(a=>a.coach===coach).slice(section*18,section*18+18),[c,t]=sheet(1440,Math.ceil(items.length/6)*294);for(let i=0;i<items.length;i++){const item=items[i],x=(i%6)*240,y=Math.floor(i/6)*294;const poses=[.23,.44,.65,.82].map(u=>coachPoseAt(item.kind,item.duration*u,coach,item.take));const weights=p=>Object.entries(p).reduce((s,[key,v])=>s+Math.abs(v)*(/Wing|Elbow|book|mug|pennant|magnifier|feather$/.test(key)?20:1),0);const pose=poses.reduce((a,b)=>weights(a)>weights(b)?a:b);draw(coach,pose);t.fillStyle='#f2eee4';t.font='600 14px system-ui';t.fillText(item.label.slice(0,31),x+8,y+22);t.fillStyle='#aeb5a0';t.font='12px system-ui';t.fillText(item.kind+' · take '+(item.take+1),x+8,y+42);t.drawImage(canvas,x+2,y+48,236,236);}return png(c);}
};window.fixtureReady=true;`;

let context;
try{
 await mkdir(output,{recursive:true});await cp(join(root,'extension'),extension,{recursive:true});
 await writeFile(join(extension,'catalog-fixture.html'),'<!doctype html><meta charset="utf-8"><script type="module" src="catalog-fixture.js"></script>');await writeFile(join(extension,'catalog-fixture.js'),fixture);
 context=await chromium.launchPersistentContext(profile,{executablePath:process.env.CHROMIUM_PATH,headless:true,ignoreDefaultArgs:['--disable-extensions'],args:['--mute-audio',`--disable-extensions-except=${extension}`,`--load-extension=${extension}`]});
 await context.route(/^https?:\/\//,route=>route.abort());const worker=context.serviceWorkers()[0]||await context.waitForEvent('serviceworker'),page=await context.newPage(),errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('chrome-extension://'+new URL(worker.url()).hostname+'/catalog-fixture.html');await page.waitForFunction(()=>window.fixtureReady);
 const catalog=await page.evaluate(()=>window.catalogFixture.catalog);assert.equal(catalog.length,9*(40+11*3));assert.equal(new Set(catalog.map(a=>a.id)).size,catalog.length);
 for(const id of Object.keys(roster)) {
   const cat=await page.evaluate(id=>window.catalogFixture.portraitDifference(id),id);
   const feline=['meimei','ayebruh'].includes(id);
   assert(cat.visible>(feline?200000:100000) && cat.changes<cat.visible*.002,id+' should look the same when animation starts. '+JSON.stringify(cat));
   if(!feline)continue;
   const gaps=await page.evaluate(id=>window.catalogFixture.pawConnections(id),id);
   assert.deepEqual(gaps,[],id+' should have no detached limbs or outlines during a paw lift.');
 }
 const slips=await page.evaluate(()=>window.catalogFixture.pawContact());
 assert.deepEqual(slips,[],'Mei Mei keeps one forepaw planted during a reach.');
 for(const method of['initial','parts'])await writeFile(join(output,'MeowlChess-'+phase+'-'+method+'.png'),Buffer.from(await page.evaluate(method=>window.catalogFixture[method](),method),'base64'));
 if(!process.argv.includes('--visual-only')){
  const results=[];for(const coach of Object.keys(roster)){const result=await page.evaluate(coach=>window.catalogFixture.check(coach),coach);results.push(result);console.log(JSON.stringify(result));for(let section=0;section<Math.ceil(result.takes/18);section++)await writeFile(join(output,'MeowlChess-catalog-'+coach+'-'+section+'.png'),Buffer.from(await page.evaluate(({coach,section})=>window.catalogFixture.contact(coach,section),{coach,section}),'base64'));}
  await writeFile(join(output,'MeowlChess-catalog-results.json'),JSON.stringify(results,null,2));assert.equal(results.flatMap(r=>r.failures).length,0,JSON.stringify(results.flatMap(r=>r.failures)));
 }
 assert.deepEqual(errors,[]);console.log('Native animation catalog rendered.');
}finally{await closeTestContext(context,profile,prefix);if(dirname(bundle)===temporary&&basename(bundle).startsWith(bundlePrefix))await rm(bundle,{recursive:true,force:true,maxRetries:3});}

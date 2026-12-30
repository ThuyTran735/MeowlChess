import assert from 'node:assert/strict';
import { readFile, mkdtemp } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { chromium } from 'playwright-core';
import { closeTestContext } from './ui-helpers.mjs';

const root=resolve(import.meta.dirname,'..'),prefix='MeowlChess-garments-test-',profile=await mkdtemp(join(tmpdir(),prefix));
let context;
try {
  context=await chromium.launchPersistentContext(profile,{executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--mute-audio']});
  await context.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if(url.hostname!=='meowlchess.test')return route.abort();
    if(/^\/lib\/[a-z0-9-]+\.js$/i.test(url.pathname)){
      return route.fulfill({body:await readFile(join(root,'extension',url.pathname.slice(1))),contentType:'text/javascript'});
    }
    return route.fulfill({body:'<!doctype html><html><body></body></html>',contentType:'text/html'});
  });
  const page=await context.newPage();await page.goto('http://meowlchess.test/');
  const results=await page.evaluate(async()=>{
    const {drawMeowlLayer}=await import('/lib/coach-action-renderer.js');
    const {coachGarmentSvg,drawCoachGarment}=await import('/lib/coach-garment-art.js');
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=1254;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    const pixels=(id,layer,pose={})=>{
      ctx.clearRect(0,0,1254,1254);
      drawMeowlLayer(ctx,id,layer,pose);
      return ctx.getImageData(0,0,1254,1254).data;
    };
    // Allow highlights and shaded folds, but require the material's own hues
    // behind each wing. A patch of opaque brown fur is not a blue jacket.
    const fabric={
      owl:(r,g,b)=>b>r+12 && g>r,
      paws:(r,g,b)=>b>r+12 && b>g,
      mellow:(r,g,b)=>r>g+5 && b>g+5,
      scout:(r,g,b)=>g>r && g>b+5,
      evil:(r,g,b)=>r>g+20 && r>b+15,
    };
    const results=[];
    for(const id of ['meowl','baby',...Object.keys(fabric)]){
      // The poster uses SVG while live frames use Canvas. Verify they paint
      // the same front and flank details independently of the wings.
      const art=coachGarmentSvg(id);
      const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1254" height="1254">'+art+'</svg>';
      const image=new Image();image.src='data:image/svg+xml,'+encodeURIComponent(svg);await image.decode();
      ctx.clearRect(0,0,1254,1254);
      ctx.drawImage(image,0,0);
      const poster=ctx.getImageData(0,0,1254,1254).data;
      ctx.clearRect(0,0,1254,1254);
      drawCoachGarment(ctx,id);
      const cloth=ctx.getImageData(0,0,1254,1254).data;
      let fabricArea=0,disagreements=0;
      for(let i=0;i<cloth.length;i+=4){
        if(cloth[i+3]>=245)fabricArea++;
        if(Math.max(cloth[i+3],poster[i+3])>200 && [0,1,2,3].some(c=>Math.abs(poster[i+c]-cloth[i+c])>24))disagreements++;
      }
      const body=pixels(id,'body'), lifted=pixels(id,'body',{leftWing:1.25,rightWing:1.25});
      let changed=0;
      for(let i=0;i<body.length;i+=4)if([0,1,2,3].some(c=>body[i+c]!==lifted[i+c]))changed++;
      const bare=!fabric[id];
      for(const side of ['left','right']){
        const layer=side+'Wing', folded=pixels(id,layer), raised=pixels(id,layer,{[layer]:1.25});
        let wing=0,exposed=0,matching=0,missing=0;
        const baby=id==='baby';
        for(let y=600;y<1130;y++)for(let x=335;x<920;x++){
          const i=(y*1254+x)*4;
          if(folded[i+3]<245)continue;
          wing++;
          if(raised[i+3]>10 || y<(baby?885:690) || y>(baby?1000:845))continue;
          // Stay inside the contour. Probe pixels actually covered at rest
          // and newly visible when this wing moves out of the way.
          if(body[i-4*10+3]<245 || body[i+4*10+3]<245)continue;
          exposed++;
          if(body[i+3]<245)missing++;
          const r=body[i],g=body[i+1],b=body[i+2];
          if(bare ? r>g && g>b && r>110 : fabric[id](r,g,b))matching++;
        }
        results.push({id,side,wing,exposed,matching,missing,changed,fabricArea,disagreements,bare});
      }
    }
    return results;
  });
  console.log(JSON.stringify(results,null,2));
  for(const result of results){
    const label=result.id+' '+result.side;
    if(result.bare)assert.equal(result.fabricArea,0,label+' must be free of clothing');
    else assert(result.fabricArea>35000,label+' garment must cover the torso');
    assert(result.disagreements<Math.max(5,result.fabricArea*.002),label+' SVG and Canvas must draw the same garment');
    assert.equal(result.changed,0,label+' torso details must stay fixed during a wing lift');
    assert(result.wing>6000,label+' folded wing must have a visible silhouette');
    assert(result.exposed>250,label+' lift must reveal a measurable area of the torso');
    assert.equal(result.missing,0,label+' must reveal a continuous garment or feather surface');
    assert(result.matching>result.exposed*.65,label+' must reveal the matching torso material');
  }
} finally { await closeTestContext(context,profile,prefix); }

// Static portraits and articulated faces share this small native vector scene.
// Pupils travel inside fixed eye outlines; the head and eyes never stretch.
const INK='#49382d';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number.isFinite(v)?v:0));
const path=(d,fill='none',stroke=INK,width=5)=>({d,fill,stroke,width});
const ellipse=(cx,cy,rx,ry,fill)=>({cx,cy,rx,ry,fill,stroke:'none',width:0});
const IDS=['meowl','baby','owl','paws','mellow','scout','evil'];
export const coachFaceId=id=>IDS.includes(id)?id:'meowl';
function markings(id){
  if(id==='evil')return [
    path('M485 279 Q528 282 560 299 Q544 280 485 279Z','#39314b','#39314b',6),
    path('M673 299 Q699 285 746 276 Q709 273 673 299Z','#39314b','#39314b',6)];
  if(id==='owl')return [path('M488 291 Q523 276 559 289 M672 291 Q707 280 744 294','none','#715941',9),path('M494 279 Q522 267 545 274 M685 278 Q711 272 735 282','none','#a68a61',4)];
  if(id==='paws')return [path('M485 291 Q526 284 564 303 M672 305 Q711 286 750 293','none','#53402d',11),path('M458 389 L483 397 M754 402 L781 392','none','#856344',8)];
  if(id==='mellow')return [path('M494 294 Q524 286 553 295 M676 297 Q706 289 737 298','none','#997b59',6),path('M482 396 Q499 404 513 397 M723 402 Q741 408 754 400','none','#d1a38a',5)];
  if(id==='scout')return [path('M486 282 Q522 263 553 281 M675 296 Q710 285 746 300','none','#665037',7),...[[484,400],[494,408],[508,402],[735,405],[748,413],[756,402]].map(([x,y])=>ellipse(x,y,3,3,'#9c7650'))];
  return [path('M486 292 Q509 282 531 291','none','#b59268',4)];
}
// The inner corner sits against the pale bridge of the nose. All seven tabbies
// share the gaze, with the kitten's eyes lower and a little larger.
function pair({blink,lookX,lookY},kitten) {
  const s=kitten?1.15:1, closed=clamp(blink,0,1), scene=[];
  const x=clamp(lookX,-1,1)*10*s,y=clamp(lookY,-1,1)*7*s;
  for(const [cx,cy] of (kitten?[[528,365],[706,368]]:[[528,345],[706,348]])){
    const top=cy-44*s+closed*56*s, bottom=cy+40*s-closed*28*s;
    const px=cx+x,py=cy+y+3*s;
    const d=`M${cx-36*s} ${cy} C${cx-36*s} ${cy-48*s} ${cx+36*s} ${cy-48*s} ${cx+36*s} ${cy} C${cx+37*s} ${cy+47*s} ${cx-36*s} ${cy+47*s} ${cx-36*s} ${cy}Z`;
    const lid=`M${cx-48*s} ${top} Q${cx} ${top+closed*10*s} ${cx+48*s} ${top}`;
    if(closed>.97) {
      scene.push(path(`M${cx-32*s} ${cy+10*s} Q${cx} ${cy+26*s} ${cx+32*s} ${cy+10*s}`,'none',INK,8));
      continue;
    }
    const mask=lid+` L${cx+48*s} ${bottom} Q${cx} ${bottom+9*s} ${cx-48*s} ${bottom}Z`;
    const inside=cx<600?s:-s;
    const corner=`M${cx+26*inside} ${cy-24*s} Q${cx+39*inside} ${cy-9*s} ${cx+40*inside} ${cy+19*s} Q${cx+39*inside} ${cy+24*s} ${cx+35*inside} ${cy+20*s} L${cx+29*inside} ${cy+13*s}Z`;
    const iris=[path(d,'#43372c','none',0),ellipse(px,py-3*s,34*s,36*s,'#332d27'),
      ellipse(px-2*s,py-6*s,29*s,31*s,'#211e23'),ellipse(px+10*s,py-16*s,5.6*s,5.6*s,'#fff2d8')];
    scene.push({clip:mask,children:[path(corner,'#33271f','none',0),{clip:d,children:iris},path(d,'none','#30261e',3.5)]});
    if(closed>.015)scene.push({clip:d,children:[path(lid,'none',INK,7)]});
  }
  return scene;
}
export function coachEyeArt(coachId,pose={}) {
  const id=coachFaceId(coachId);
  return [...markings(id),...pair(pose,id==='baby')];
}
export function coachMouthArt(coachId,amount=0){
  const id=coachFaceId(coachId),open=clamp(amount,0,1),line=id==='evil'?'#59474b':'#76563b',stem=path('M605 431 L605 445','none',line,5);
  if(id==='baby'){
    const babyStem=path('M605 431 L605 439','none',line,4);
    if(open>.04){
      const depth=6+open*17;
      return [babyStem,path(`M593 441 Q605 446 617 441 Q620 ${441+depth} 605 ${444+depth} Q590 ${441+depth} 593 441Z`,'#694331',line,4),
        ...(open>.55?[path(`M599 ${440+depth} Q605 ${437+depth} 611 ${440+depth}`,'none','#bc8374',3)]:[])];
    }
    return [babyStem,path('M593 446 Q600 444 605 439 Q610 444 617 446','none',line,4)];
  }
  if(id==='evil'){
    const depth=2+open*21;
    return [stem,
      path(`M588 450 Q607 457 633 446 Q623 ${455+depth} 609 ${455+depth} Q596 ${455+depth} 588 450Z`,'#694331',line,3.5),
      path(`M617 452 L630 448 L626 ${466+open*6}Z`,'#f7e7c9',line,1.5),
    ];
  }
  if(open>.04){const width=id==='mellow'?12:id==='owl'?13:17,depth=7+open*(id==='mellow'?18:23);return [stem,path(`M${605-width} 447 Q605 452 ${605+width} 447 Q${609+width} ${447+depth} 605 ${450+depth} Q${601-width} ${447+depth} ${605-width} 447Z`,'#694331',line,4),...(open>.55?[path(`M596 ${445+depth} Q605 ${440+depth} 614 ${445+depth}`,'none','#bc8374',4)]:[])];}
  const mouths={owl:'M586 453 Q597 456 605 445 Q615 456 626 452',paws:'M582 451 Q597 461 605 445 Q619 464 637 448',mellow:'M590 450 Q599 456 605 445 Q611 456 620 450',scout:'M587 454 Q597 458 605 445 Q618 456 630 447',meowl:'M583 460 Q596 454 605 445 Q614 454 626 460'};
  return [stem,path(mouths[id],'none',id==='mellow'?'#8b6c50':line,id==='meowl'?5.6:id==='paws'?5:4)];
}
function svgScene(shapes,prefix,serial={value:0}){return shapes.map(s=>{
  if(s.children){const id=`${prefix}-${serial.value++}`;return `<defs><clipPath id="${id}"><path d="${s.clip}"/></clipPath></defs><g clip-path="url(#${id})">${svgScene(s.children,prefix,serial)}</g>`;}
  const common=`fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.width}" stroke-linecap="round" stroke-linejoin="round"`;
  return s.d?`<path d="${s.d}" ${common}/>`:`<ellipse cx="${s.cx}" cy="${s.cy}" rx="${s.rx}" ry="${s.ry}" ${common}/>`;
}).join('');}
export function coachFaceSvg(id){return svgScene([...coachEyeArt(id),...coachMouthArt(id)],`face-${coachFaceId(id)}`);}
export function drawCoachFaceArt(context,shapes){for(const s of shapes){
  if(s.children){context.save();context.clip(new Path2D(s.clip));drawCoachFaceArt(context,s.children);context.restore();continue;}
  const ink=s.d?new Path2D(s.d):new Path2D();if(!s.d)ink.ellipse(s.cx,s.cy,s.rx,s.ry,0,0,Math.PI*2);
  if(s.fill!=='none'){context.fillStyle=s.fill;context.fill(ink);}if(s.stroke!=='none'&&s.width){context.strokeStyle=s.stroke;context.lineWidth=s.width;context.lineCap='round';context.lineJoin='round';context.stroke(ink);}
}}

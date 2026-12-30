import { drawCat, scale } from './coach-cat-canvas.js';

// Chíp faces screen right. The ear on the far side is almost hidden in
// silhouette, with the whisker pads and lower jaw foreshortened separately.
const ink = '#392c28', fur = '#908071', shade = '#756254', stripe = '#514339';
const fawn = '#c3a586', buff = '#e2c8aa', cream = '#fff0d9';
const unit = n => Math.min(1, Math.max(0, n || 0));

function eye({ path, ellipse, clip, begin, end }, near, p) {
  const open = 1 - unit(p.blink);
  // Local x runs from the outer to the inner canthus. Blink along the
  // diagonal of the eye so the pupil disappears behind the upper lid.
  begin(near ? 517 : 669, near ? 86 : 102, near ? .43 : -.46, near ? 1 : -.57, near ? 1 : .85);
  const upper = `M0 0 C19 ${7-38*open} 57 ${11-35*open} 78 7`;
  const shape = upper + ` C56 ${11+18*open} 23 ${9+27*open} 0 0Z`;
  if (open > .035) {
    path(shape, near ? '#cfbfc1' : '#e3d2c4', ink, 3);
    clip(shape);
    const gaze = (p.lookX || 0) * (near ? 7 : -10);
    const x = (near ? 44 : 34) + gaze, y = 1 + 5*(p.lookY || 0) - gaze*.45;
    ellipse(x,y,near ? 23 : 29,25,'#665a51');
    ellipse(x+(near ? 3 : -4),y,near ? 20 : 24,23,'#201d24');
    ellipse(x-3,y-7,near ? 3.6 : 5,3.6,'#fffaf2');
    end();
  }
  path(upper,null,'#332425',near ? 6 : 7.5);
  end();
}

function muzzle({path,begin,end,clip}, amount) {
  const t = unit(amount);
  // Keep the pivot near the cheek. The chin opens down and back, while
  // the nose stays fixed. Only the bottom teeth catch the light in a call.
  const x = 585-29*t, y = 202+52*t;
  const jaw = `M538 184 Q${519+30*(1-t)} ${y+5} ${x} ${y+10} Q${x+26} ${y+15} 625 180`;
  path(jaw,buff,ink,6);
  const left = 552-25*t;
  const lip = `M${left} ${191+5*t} Q571 ${182+23*t} 616 180`;
  if (t > .02) {
    const opening = lip + ` Q${612-9*t} ${190+9*t} ${x+24} ${y-7} Q${x+15} ${y+3} ${x-9} ${y-4} Q${x-19} ${y-5} ${left} ${191+5*t}Z`;
    path(opening,'#2c1c24',ink,3);
    clip(opening);
    begin(x,y);
    path('M-32 -6 Q-24 -28 11 -12 L28 -9 L22 2 L-30 3Z','#7d4544');
    path('M-15 -18 L-4 -12 L19 -12 L28 -17 L22 -6 L-10 -4Z',cream);
    path('M-5 -8 L0 -13 L3 -8Z','#ad846e');
    end();
    end();
  }
  path(`M506 182 Q531 160 563 159 L550 155 Q578 149 615 161 L625 159 Q647 145 656 163 Q652 185 616 181 Q573 ${181+27*t} ${left} ${191+5*t} L${left+5} 188 L506 196 L517 186Z`,cream);
  path(lip+' Q623 183 636 179 M615 163 L616 180',null,ink,4.2);
  path('M591 134 Q614 130 637 134 Q634 151 617 165 Q601 160 591 134Z','#352323',ink,4);
  path('M594 135 Q610 132 633 135 L615 147 Q610 139 594 135Z','#81544a');
  path('M545 171 h2 M558 176 h2 M557 165 h1 M638 166 h1 M645 162 h1',null,shade,3);
  path('M540 171 Q484 156 411 165 M540 176 Q461 177 400 205 M534 182 Q459 195 429 238 M541 181 Q493 194 468 235 M648 161 Q685 149 729 163 M645 165 Q680 158 732 183 M643 169 Q683 169 717 201 M639 174 Q669 180 690 207',null,cream,3.5);
}

export function ayeBruhHead(g,p) {
  const { path,begin,end } = g;
  // Use a fixed head space for both the full cat and the picker close-up.
  begin(0,0,0,.555,.555);
  begin(-550,-133);
  begin(630,53,(p.rightEar||0)*.65);
  path('M-24 -8 Q6 -21 22 -16 Q29 -8 24 22Z',shade,ink,6);
  path('M8 -11 L21 -14 L22 3Z',fawn);
  end();
  path('M446 64 Q471 14 539 10 L532 5 L557 9 L551 4 Q607 3 643 45 Q667 67 674 106 L678 102 L676 119 Q690 161 651 186 Q621 206 555 213 Q484 243 435 180 L437 188 Q402 132 433 79 L425 84Z',fur,ink,6.2);
  path('M430 102 Q453 55 500 47 L485 56 Q529 43 554 79 L569 58 L578 70 L598 44 L610 62 Q631 44 652 66 L645 62 Q685 108 674 155 Q639 202 579 201 Q504 242 448 189 L460 194 Q434 173 423 135 L434 140Z',fawn);
  path('M459 103 Q489 69 544 70 Q585 70 595 127 L603 110 L615 127 Q631 84 657 94 L674 104 Q654 153 620 149 L573 149 Q538 122 475 113 L486 109Z',buff);
  path('M465 156 Q503 178 544 148 L536 156 L576 143 L592 113 L598 128 L608 121 L625 139 L637 136 L629 153 L666 142 Q665 180 623 186 Q537 217 504 204 L508 199Z',buff);
  // Uneven brow bars, the long stripe into the near eye and short cheek bars.
  path('M496 25 L517 17 L531 41 L519 39 L535 60 L512 47Z M527 14 L548 13 L571 65 L555 52 L555 61 L544 37 L542 46Z M559 12 L578 15 L595 53 L588 49 L595 80 L575 50 L581 52Z M593 19 Q619 24 628 45 L612 38 L627 65 L606 48Z M639 50 L654 68 L648 66 L659 85 L643 73Z',stripe);
  path('M435 109 Q466 84 491 84 L482 87 Q506 76 531 81 L522 89 Q484 92 459 113 L465 106Z M429 133 Q487 131 526 153 Q476 138 452 146 L463 141Z M441 152 Q487 148 525 163 Q485 157 465 165 L473 160Z M669 101 L675 103 L677 116 L665 108Z M666 141 L678 130 L676 142Z',stripe);
  path('M548 124 Q570 134 583 128 L579 136 L589 132 L581 143Z M495 62 L527 53 L537 68Z M607 88 L614 70 L619 101Z',shade);
  begin(461,52,(p.leftEar||0)*.74);
  path('M-14 19 Q-40 0 -52 -43 Q-38 -57 11 -40 L24 -42 L40 -29',fur,ink,6);
  path('M-44 -39 Q-30 -42 -4 -31 L-12 -30 L18 -17 Q-7 -16 -18 6Z','#b98d78');
  path('M-46 -40 Q-24 -43 6 -33 L-10 -33 L21 -21 L-8 -26 L-1 -19Z',buff);
  path('M-36 -29 L-15 -14 L-22 -14 L-13 0Z',shade);
  end();
  begin(3*(p.lookX||0),2*(p.lookY||0));
  eye(g,true,p); eye(g,false,p);
  muzzle(g,p.mouth);
  end(); end(); end();
}

function tail({path}, wag) {
  // The tail hangs just behind the hock. Swing the tip more than the root.
  const t = wag || 0, x = 39 + 18*t, y = 292-15*t*t;
  const curve = `M58 161 C28 182 ${43+8*t} 238 ${x} ${y}`;
  path(curve,null,ink,23);
  path(curve,null,shade,16);
  path(`M${35+t*7} 231 l11 0 M${34+t*11} 249 l11 1`,null,stripe,6);
  path(`M${x+3-5*t} ${y-22} Q${x+1} ${y-13} ${x} ${y}`,null,'#3a302e',16);
}

function backLeg({path,begin,end}, far) {
  begin(far?151:99,215,0,far?.83:1,far?.84:1);
  path('M-43 -10 Q-43 25 -29 52 L-32 66 L-35 109 Q-43 126 -23 126 Q1 130 7 124 Q16 111 0 102 L9 65 Q31 44 37 28Z',far?shade:fur,ink,3.7);
  path('M-29 53 L7 61 L-30 61Z M-31 72 L-6 80 L-32 80Z M-32 88 L-10 96 L-33 96Z',stripe);
  path('M-35 108 L-25 113 L-25 108 L-17 111 L-12 106 Q2 104 7 116 Q12 126 -10 125 Q-44 128 -35 108Z',far?fur:buff);
  path('M-16 125 Q-19 119 -14 115 M-4 125 Q-8 118 -3 116',null,ink,2);
  end();
}

function body({path}) {
  path('M58 236 C38 213 31 143 72 110 Q117 74 201 101 Q246 115 277 116 L310 185 Q301 230 270 264 Q222 277 175 259 Q148 251 131 253 L120 262',shade,ink,4);
  path('M62 245 Q48 219 51 183 L58 197 Q71 122 130 113 L118 120 Q176 106 210 133 L192 129 Q224 154 219 210 L278 222 L248 258 Q185 264 144 249 L126 264 L134 244 Q106 270 72 253Z',fur);
  path('M130 251 Q143 208 126 175 Q150 203 138 237 Q154 221 191 235 L179 228 L215 235 L256 226 L247 265 Q220 272 175 257 Q149 249 130 251Z','#a9947c');
  path('M49 178 Q48 131 88 102 Q68 126 65 166 L61 157 L61 176Z M86 159 Q91 113 117 94 Q103 115 105 123 L103 119 L94 152 L92 143Z M121 157 Q119 117 142 93 Q126 130 133 159 L127 149 L133 177Z M151 104 Q144 133 162 163 L156 160 L167 188 Q149 169 146 134Z M171 101 Q158 128 179 155 L175 142 L188 160 Q174 130 182 115Z M194 109 L207 112 L199 128 L202 151Z', '#665548');
  path('M56 212 Q77 190 105 194 L87 198 L94 198 Q76 202 56 220Z M58 229 Q86 210 111 218 Q87 218 61 239Z M63 248 Q80 235 102 238 Q81 241 66 254Z M90 176 L96 170 L92 181Z M74 157 L80 149 L78 161Z M110 166 L117 171 L115 184Z M146 189 L155 195 L148 199Z M164 209 L173 212 L170 215Z',shade);
  path('M190 127 Q216 111 252 126 L307 180 Q299 215 274 251 L271 232 L263 241 Q241 223 217 205 L225 206 Q202 185 190 127Z','#634d3f');
  path('M208 155 Q210 189 279 210 L273 206 L296 205 Q287 222 270 232 L273 221 Q240 215 223 196Z','#4c392e');
  path('M228 204 L237 213 L237 209 L251 222 L249 215 Q263 224 289 216 Q280 248 265 262 L231 264Z',fur);
}

// Keep the elbow close to the chest. The wrist comes up and back, with
// the toes following it down. Work in floor coordinates for fixed contacts.
function frontLeg({path,begin,end}, near, lift, shift, rise) {
  const t = unit(lift), x = near?204:271, y = near?237:220;
  const elbowX = x + shift - 6*t, elbowY = y + rise - 8*t;
  const wx = (near?222:276) + 9*t + shift*t, wy = (near?332:303) - (27+39*t)*t;
  const coat = near?fur:shade;
  const length = Math.hypot(wx-elbowX,wy-elbowY);
  const angle = Math.atan2(elbowX-wx,wy-elbowY);
  const upper = `M${elbowX-23} ${elbowY} Q${elbowX-30} ${elbowY-23} ${elbowX-19} ${elbowY-53} Q${elbowX+17} ${elbowY-74} ${elbowX+24} ${elbowY} a23.5 23.5 0 0 1 -47 0`;
  const leg = `M-23 0 Q-23 ${length*.5} -15 ${length} a15 15 0 0 0 30 0 Q18 ${length*.65} 23 0 `;
  const paw = 'M-15 -3 Q-10 -15 14 -6 Q14 2 23 7 Q35 15 29 24 Q26 30 14 28 Q10 31 -4 28 Q-17 29 -17 17Z';
  for(const outline of [true,false]) {
    const fill = outline?null:coat, line = outline?ink:null;
    // Fade the shoulder into the back instead of outlining a separate sleeve.
    path(upper,fill);
    if (outline) {
      path(`M${elbowX-23} ${elbowY} q-4 -16 0 -37 M${elbowX+24} ${elbowY} q0 -23 -8 -37`,null,line,3.8);
    } else if (near) {
      begin(elbowX,elbowY);
      path('M-21 -33 Q-7 -24 8 -28 Q-4 -19 -19 -23Z M-16 -18 L-8 -14 L-15 -13Z',shade);
      end();
    }
    begin(elbowX,elbowY,angle);
    path(leg+'a23 23 0 0 0 -46 0Z',fill);
    if (outline) path(leg,null,line,4);
    if (!outline) {
      path('M-22 -6 Q-6 -1 21 -7 L20 0 Q-2 9 -22 3Z',stripe);
      path(`M-20 ${length*.23} q18 6 40 -1 l-1 6 q-20 9 -38 3Z M-17 ${length*.65} q12 6 33 -2 l-1 6 q-19 8 -31 3Z`,stripe);
    }
    end();
    begin(wx,wy,.48*t);
    path(paw,fill,line,5.5);
    if (!outline) {
      path('M-15 6 L-9 9 L-9 5 L-1 9 L3 4 Q12 10 19 6 Q34 15 28 23 Q22 30 14 27 Q9 31 -4 27 Q-19 29 -15 6Z',near?buff:fawn);
      path('M3 28 Q-1 18 5 16 M17 28 Q14 20 19 16',null,ink,2.2);
      if(t>.2) path('M-13 7 Q-16 -2 -11 -5',null,stripe,(t-.2)*3);
    }
    end();
  }
}

export function paintAyeBruh(g,p={}) {
  const shift = (p.bodyX||0)/scale, rise = (p.lift||0)/scale;
  const roll = p.tilt||0;
  tail(g,p.tail);
  backLeg(g,true);
  backLeg(g,false);
  frontLeg(g,false,p.rightWing,shift,rise);
  g.begin(145+shift*.45,216+rise*.48,roll);
  g.begin(-145,-216);
  body(g);
  g.end(); g.end();
  frontLeg(g,true,p.leftWing,shift,rise);
  g.begin(272+shift+(p.lookX||0)*3,136+rise+(p.headNod||0)*.95,-.075+roll+(p.headTilt||0)*.76);
  ayeBruhHead(g,p);
  g.end();
}

export function drawAyeBruh(ctx,pose) {
  drawCat(ctx,pose,paintAyeBruh);
}

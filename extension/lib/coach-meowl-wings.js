import { COACH_WING_GEOMETRY, COACH_WING_GRIP_POINTS, STANDING_WING_GEOMETRY } from './coach-wing-kinematics.js';

// Positive x points outwards on both sides. The shoulder is behind the
// short overlapping coverts, with the elbow at (0,0). The two lobes share
// a round centre so even a folded wing has no cut edge at the joint.
const mantle = 'M-44 -5 C-47 -65 -60 -127 -51 -184 Q-43 -218 -11 -208 C42 -189 68 -100 68 -30 Q70 13 43 31 Q39 36 33 33 Q14 55 -1 42 Q-17 53 -27 35 Q-42 27 -44 -5Z';
const flights = 'M-42 0 C-41 -54 43 -61 59 -13 Q74 45 47 108 Q44 117 38 120 C34 137 23 157 13 167 Q6 174 0 169 Q-12 179 -21 160 Q-31 141 -33 123 Q-48 76 -42 0Z';

function coverts({path,ellipse}, color) {
  const {coat,flight,light,bar,stripe=bar,white}=color;
  path(mantle,coat);
  path('M-40 -28 C-43 -91 -58 -141 -46 -183 Q-36 -210 -12 -202 Q20 -189 36 -139 Q14 -164 -7 -162 L1 -151 Q-20 -153 -31 -118 L-35 -127Z',light);
  path('M-42 -23 Q-36 19 -21 22 Q-12 25 -9 16 Q3 42 16 19 Q26 30 36 17 Q61 -10 57 -80 Q77 3 43 30 Q38 37 33 33 Q14 55 -1 42 Q-17 53 -27 35 Q-39 25 -42 -23Z',flight);
  path('M10 -141 Q22 -114 31 -126 Q22 -103 10 -141Z M-23 -102 Q-14 -70 3 -93 Q-14 -58 -23 -102Z M5 -85 Q14 -59 27 -76 Q15 -47 5 -85Z M-23 -47 Q-10 -21 0 -46 Q-9 -6 -23 -47Z',stripe);
  path('M-14 -144 Q1 -139 -2 -124 Q-17 -127 -14 -144Z M19 -107 Q30 -103 27 -91 Q17 -93 19 -107Z M9 -42 Q23 -37 19 -23 Q8 -23 9 -42Z',white);
  ellipse(-23,-66,4.5,6,light);
  ellipse(36,-54,4.5,7,light);
  path('M-27 32 Q-15 52 -2 39 Q13 52 31 31 M-2 39 Q-8 31 -9 21 M31 30 Q39 15 39 1',null,stripe,5);
}

// The grip is a second pass over the very same distal feathers. It crosses
// the shaft / book edge at the solver's contact, without an extra fist.
function primaries(g,color,gripOnly) {
  const {path}=g;
  const {ink,flight,light,bar,stripe=bar,white}=color;
  if (gripOnly) {
    g.clip('M-57 104 Q-26 117 -8 96 Q16 114 62 91 L62 184 L-57 184Z');
    path(flights,null,ink,10);
  }
  path(flights,flight);
  path('M-41 21 Q-44 71 -31 116 L-26 103 Q-28 128 -19 147 L-16 131 Q-16 80 -24 47Z',light);
  path('M-31 121 Q-16 125 -9 103 Q0 121 13 96 Q23 110 38 88 L37 98 Q49 88 54 65 Q52 98 46 108 Q43 117 38 120 C34 137 23 157 13 167 Q6 174 0 169 Q-12 179 -21 160 Q-31 141 -31 121Z',stripe);
  path('M-13 60 Q-8 114 -2 167 Q-17 126 -13 60Z M20 49 Q25 118 2 168 Q16 121 20 49Z M44 30 Q47 80 36 119 Q39 80 44 30Z',ink);
  path('M-2 69 Q7 77 11 65 Q12 82 2 85 Q-3 82 -2 69Z M27 57 Q35 60 39 49 Q37 67 29 69Z',white);
  if (gripOnly) g.end();
}

// For the standing coach the leading edge runs from under the cheek to the
// outermost primary. Keep the longest feather on the rig's tip and sweep the
// shorter ones underneath it as the wing opens.
const fan = [
  { spread: 0, fill: 'flight',
    edge: 'M-49 -22 Q19 -64 58 -3 C61 100 16 174 -25 221 Q-36 230 -43 204 Q-57 119 -49 -22Z',
    shaft: 'M43 49 Q36 127 -24 210 Q20 127 43 49Z' },
  { spread: .18, fill: 'coat', spot: 'M-23 107 Q-8 106 -1 94 Q-3 112 -19 120Z',
    edge: 'M-53 -25 Q-19 -52 36 -15 Q32 96 -42 193 Q-56 205 -60 175 Q-68 115 -53 -25Z',
    shaft: 'M11 55 Q-1 126 -43 175 Q-15 127 11 55Z' },
  { spread: .39, fill: 'flight',
    edge: 'M-54 -27 Q-25 -55 13 -22 Q13 91 -53 162 Q-65 175 -69 142 Q-76 98 -54 -27Z',
    shaft: 'M-8 42 Q-18 105 -51 144 Q-33 97 -8 42Z' },
  { spread: .64, fill: 'light',
    edge: 'M-55 -32 Q-33 -45 -13 -22 Q-12 74 -60 124 Q-76 135 -74 104 Q-77 56 -55 -32Z' },
  { spread: .92, fill: 'coat',
    edge: 'M-48 -34 Q-28 -23 -25 8 Q-35 73 -55 95 Q-74 110 -76 76 Q-77 39 -48 -34Z' },
];

function standingPrimaries(g,color,open,gripOnly) {
  if(gripOnly) g.clip('M-180 110 H80 V280 H-180Z');
  for(const feather of fan) {
    g.begin(0,0,feather.spread*open);
    g.path(feather.edge,color[feather.fill],color.ink,feather.spread ? 5 : 9);
    if(feather.shaft) g.path(feather.shaft,color.stripe);
    if(feather.spot) g.path(feather.spot,color.light);
    g.end();
  }
  if(gripOnly) g.end();
}

function smoothStep(value) {
  const t=Math.max(0,Math.min(1,value));
  return t*t*(3-2*t);
}

function standingCoverts(g,color,outline,x,y) {
  const {path}=g;
  const {white,coat,flight,stripe,light}=color;
  path(outline,coat);
  g.clip(outline);
  path(`M${x} ${y} Q${x+46} ${y+97} 45 -102 Q34 -115 13 -116 L12 -93 Q-18 -133 -69 -48 L-94 -194Z`,light);
  g.begin(0,-75,0,.91,.9);
  path('M-76 -91 Q-63 -48 -45 -40 L-45 -75 Q-29 -26 -13 -28 Q1 -46 -4 -105 Q14 -86 16 -57 Q32 -77 29 -109 Q54 -88 53 -43 L69 -60 L94 96 L67 81 L65 104 L34 66 L36 89 L14 55 L14 79 L-8 54 L-1 84 L-49 73 L-71 132 H-90Z',flight);
  path('M-65 -29 Q-47 28 -27 3 Q-19 35 -5 -27 Q14 -4 26 -50 Q43 -9 53 -41 Q51 -4 28 -12 Q16 25 3 12 Q-21 52 -33 23 Q-56 42 -65 -29Z M-34 44 Q-12 68 3 32 Q-3 66 -27 71Z M15 29 Q40 2 46 4 Q34 31 15 29Z M-40 -115 Q-24 -84 -16 -109 Q-14 -62 -40 -115Z M10 -121 Q23 -90 14 -78 Q32 -89 10 -121Z',stripe);
  path('M-43 -81 Q-27 -78 -28 -64 Q-42 -64 -43 -81Z M21 -55 Q32 -61 33 -74 Q38 -57 21 -55Z M-22 -6 Q-10 -10 -8 4 Q-22 6 -22 -6Z M23 40 Q32 40 38 28 Q37 46 23 40Z M-23 44 Q-6 45 -10 57 Q-20 57 -23 44Z',white);
  path('M-10 -140 L-9 -132 M42 -102 L46 -91 M-50 -29 L-47 -21 M8 -25 L13 -34 M53 -9 L50 -4 M12 -171 L16 -162',null,white,5);
  g.end();
  path('M-8 -18 Q1 14 -12 58 L-20 19 L-28 41 L-30 -12Z M29 -13 Q44 32 31 64 L21 32Z',flight);
  g.end();
}

// Seen from a slight angle, the breast hides more of the far wing.
// Only the down moves out of the way when a wing folds across the chest.
// The paired shoulder, elbow and tip positions stay mirror images.
export function paintStandingBreast(g,color,pose) {
  const {begin,path,end}=g;
  for(const side of ['left','right']) {
    const lift=pose[side+'Wing']??pose.wing??0;
    const fold=Math.abs(pose[side+'Elbow']||0);
    const reach=1-(1-smoothStep((lift-.06)/1.15))*(1-smoothStep(fold));
    const far=side==='left';
    const edge=far
      ? 'M-146 -14 Q-163 27 -165 120 L-159 108 Q-181 180 -161 262 L-169 254 Q-161 292 -187 310 L-171 307 L-186 323 L-164 315 Q-170 350 -158 386 L-162 365 Q-149 401 -132 422 L-140 400 Q-125 441 -92 455 L-101 430 Q-80 462 -47 445 L-53 423 L-21 350 L8 -9Z'
      : 'M152 -11 Q179 49 167 106 L161 94 Q167 151 151 192 Q169 244 172 307 Q149 268 140 227 Q142 297 119 352 L125 340 Q107 402 134 468 L102 431 Q99 464 65 463 L68 410 L-6 350 L-16 -8Z';
    begin(597,497,0,.87-.17*reach,1-.68*reach);
    if(far && reach<.62) {
      // The soft leading edge hides the far tips as they settle.
      begin(-160,320,0,1,1-smoothStep(reach/.62));
      begin(160,-320);
      path('M-181 312 Q-162 413 -116 471 L-123 453 Q-106 488 -86 499 L-90 485 L-64 500 L-74 483 L-54 453 L-51 325Z',color.light);
      path('M-173 345 Q-156 416 -111 453 L-118 437 Q-106 470 -64 482 L-77 462 Q-60 479 -30 482 L-49 327Z',color.white);
      end();end();
    }
    if(reach<.75) {
      const shadow=smoothStep(1-reach/.75);
      // Keep the shadow on the outer edge, clear of the center of the bib.
      g.clip(far?'M-220 0 H-102 V540 H-220Z':'M92 0 H190 V540 H136 L103 380Z');
      begin((far?-6:7)*shadow,4*shadow);
      path(edge,color.shadow);
      end();end();
    }
    path(edge,color.white);
    end();
  }
  path('M604 870 Q623 892 642 874 Q627 902 604 870Z M508 600 Q525 610 543 596 Q531 616 508 600Z M627 563 Q646 569 660 551 Q655 575 627 563Z M629 686 Q649 696 663 677 Q655 700 629 686Z M521 771 Q531 792 552 790 Q528 803 521 771Z',color.shadow);
}

// Work in elbow coordinates with +x outwards. The root is fixed to the
// breast in torso space even when the upper wing swings out horizontally.
function standingWing(g,color,side,angle,bend,gripOnly) {
  const {path,begin,end}=g;
  const {ink,stripe}=color;
  const {shoulder,elbow}=STANDING_WING_GEOMETRY[side];
  const sign=side==='right'?1:-1, lift=-sign*angle, fold=sign*bend;
  const dx=elbow[0]-shoulder[0], dy=elbow[1]-shoulder[1];
  const raised=smoothStep((lift-.06)/1.15);
  const tucked=smoothStep(fold/1.22);
  const open=raised*.86*(1-tucked);
  const rootX=-12;
  const x=rootX*Math.cos(lift)+132*Math.sin(lift)-sign*dx;
  const y=rootX*Math.sin(lift)-132*Math.cos(lift)-dy;
  const shoulderEdge=`M${x} ${y} C${x+45} ${y+73} ${55+raised*46} -148 58 0`;
  const innerEdge=`C-61 -130 ${x-35-raised*75} ${y+36} ${x} ${y}`;
  // When the primaries turn in across the belly the coverts wrap around
  // the bend instead of leaving a second set of tips below the elbow.
  const drop=1-.38*tucked;
  const fringe=` Q55 ${49*drop} 32 ${82*drop} L32 ${64*drop} Q12 ${97*drop} -8 ${95*drop} L-5 ${74*drop} Q-34 ${96*drop} -44 ${73*drop} Q-63 ${49*drop} -65 0 `;
  const outline=shoulderEdge+fringe+innerEdge+'Z';
  begin(shoulder[0],shoulder[1],angle);
  begin(dx,dy,0,sign,1);
  if(!gripOnly) {
    path(shoulderEdge,null,ink,14);
    path('M-65 0 '+innerEdge,null,stripe,6);
  }
  begin(0,0,fold);
  standingPrimaries(g,color,open,gripOnly);
  end();
  if(!gripOnly) standingCoverts(g,color,outline,x,y);
  end();end();
}

export function paintMeowlWing(g, color, pose, side, gripOnly=false, standing=false) {
  const {shoulder,elbow}=COACH_WING_GEOMETRY[side];
  const grip=COACH_WING_GRIP_POINTS[side];
  const sign=side==='left' ? -1 : 1;
  const shoulderAngle=-sign*(pose[side+'Wing'] ?? pose.wing ?? 0);
  const bend=sign*(pose[side+'Elbow'] || 0);
  if(standing) return standingWing(g,color,side,shoulderAngle,bend,gripOnly);
  // Align the central primary with the grip, allowing for the asymmetric
  // original stance. Both sides pivot in source coordinates, before mirroring.
  const dx=grip[0]-elbow[0], dy=grip[1]-elbow[1];
  const angle=bend-Math.atan2(dx,dy);
  const length=Math.hypot(dx,dy)/140;
  g.begin(shoulder[0],shoulder[1],shoulderAngle);
  g.begin(elbow[0]-shoulder[0],elbow[1]-shoulder[1]);
  if (!gripOnly) {
    // Outline the union first, so the elbow has no internal black ring.
    g.begin(0,0,0,sign,1);
    g.path(mantle,null,color.ink,10);
    g.end();
  }
  g.begin(0,0,angle,sign,length);
  if (!gripOnly) g.path(flights,null,color.ink,10);
  primaries(g,color,gripOnly);
  g.end();
  if (!gripOnly) {
    g.begin(0,0,0,sign,1);
    coverts(g,color);
    g.end();
  }
  g.end();
  g.end();
}

import { drawCat, scale } from './coach-cat-canvas.js';
import { coachMouthArt } from './coach-face-art.js';

// Draw both sides in local coordinates, starting from the same shoulder.
// The static SVG and the live canvas share all of the geometry below.
const ink = '#493221', tabby = '#c6a06e', dark = '#765338';
const honey = '#dcb780', soft = '#eed7b0', cream = '#f5e9d4';
const unit = value => Math.max(0, Math.min(1, value || 0));

function tail({ path }, amount) {
  const t = Math.max(-1, Math.min(1, amount || 0));
  const x = 307 - t * 8 - t*t*9, y = 307 - t * 39;
  const curve = `M241 338 Q${x + 1} 360 ${x} ${y}`;
  path(curve, null, ink, 26);
  path(curve, null, tabby, 20);
  path(`M${x} ${y} l${-2+2*t} ${9+7*t}`, null, dark, 20);
}

function torso({ path, begin, end }) {
  // The full chest and two haunches continue behind a raised paw.
  path('M150 169 C130 195 124 222 129 256 C103 277 105 320 119 336 Q134 357 164 351 Q200 357 236 351 Q266 357 281 336 C295 320 297 277 271 256 C276 222 270 195 250 169Z',tabby,ink,3.7);
  path('M143 174 Q148 191 173 198 L162 196 Q196 214 238 197 L227 198 Q253 189 257 174Z','#a67b50');
  path('M160 200 Q181 211 205 208 L201 211 Q220 211 240 200 L233 218 L238 214 Q230 237 229 264 Q222 292 227 314 L222 331 L230 348 Q200 355 170 348 L178 331 L173 314 Q178 292 171 264 Q170 237 162 214 L167 218Z',honey);
  path('M171 213 Q196 224 226 213 L219 222 L225 220 L215 240 L219 237 Q208 267 223 297 L215 293 L216 315 L203 337 L200 331 L193 342 Q182 312 185 291 L178 297 Q191 262 179 234 L184 238Z',soft);
  path('M188 227 Q198 231 210 226 L202 234 L205 232 L201 241Z',cream);
  for (const side of [-1,1]) {
    begin(200,0,0,side,1);
    path('M71 257 C55 261 44 275 44 301 Q42 315 52 330 Q70 337 79 333',null,ink,2.9);
    path('M80 276 Q65 266 54 280 Q65 275 86 286Z M87 297 Q73 285 63 291 Q77 294 87 304Z',dark);
    path('M80 324 Q68 322 60 315 L61 321 Q46 313 41 319 L40 347 Q59 354 79 341Z',honey);
    path('M45 325 C34 325 28 335 31 343 Q32 352 44 350 Q55 354 65 350 Q84 351 81 333 Q76 325 66 326',tabby,ink,3.2);
    path('M33 340 Q39 331 46 332 L43 335 Q53 330 63 335 L59 335 Q72 335 79 342 Q74 350 66 348 Q55 352 44 349 Q33 350 33 340Z',honey);
    path('M45 349 Q43 342 47 338 M57 350 Q56 343 61 340',null,dark,2);
    end();
  }
}

// In this front view the elbow stays by the ribs. As the forearm points
// towards the viewer its projected length shortens and the wrist folds in.
function foreleg({ path, begin, end }, side, lift, pose) {
  const t = unit(lift);
  const x = 45 + 3*t, y = 278 - 11*t;

  // Map the floor contact back through the body's lean. A resting paw
  // stays fixed on the floor, even when the shoulders move over it.
  const roll = pose.tilt || 0;
  const dx = side*30 - (pose.bodyX || 0)/scale, dy = -31 - (pose.lift || 0)/scale;
  const plantedX = side*(dx*Math.cos(roll) + dy*Math.sin(roll));
  const plantedY = 365 + dy*Math.cos(roll) - dx*Math.sin(roll);
  const wx = plantedX + (24 - plantedX)*t;
  const wy = plantedY + (334 - plantedY)*t - t*(33 + 46*t);
  const length = Math.hypot(wx-x, wy-y);
  const angle = Math.atan2(x-wx, wy-y);
  const curl = .34*t - side*roll*(1-t);
  // The toes spread on contact and gather as the pad leaves the floor.
  const spread = 1 - .1*unit(t/.35);
  const upper = `M30 238 Q${x-21} 250 ${x-20} ${y} a20 20 0 0 0 40 0 Q${x+23} ${y-13} 70 240`;
  const lower = `M-20 0 Q-20 ${length*.4} -15 ${length} a15 15 0 0 0 30 0 Q20 ${length*.4} 20 0 a20 20 0 0 0 -40 0Z`;
  const paw = 'M-15 0 C-16 8 -23 13 -18 21 Q-14 27 -6 26 Q0 29 7 26 Q16 27 18 20 C21 13 15 7 15 0 Q15 -14 0 -14 Q-15 -14 -15 0Z';

  begin(200,0,0,side,1);
  // Paint all three outlines before filling. The paw covers the wrist
  // at full flexion and the toes always hang below it.
  for (const outline of [true, false]) {
    const fill = outline ? null : tabby, stroke = outline ? ink : null;
    path(upper,fill,stroke,5.3);
    if (!outline) {
      path('M32 236 Q34 226 44 221 L40 227 Q53 218 68 229 Q52 224 32 236Z',dark);
      path('M51 236 Q61 231 70 238 L70 244 Q61 236 51 236Z',dark);
      path('M32 237 Q35 235 41 236 L38 239 L47 238 L42 242 L45 242 L36 248Z',honey);
    }
    begin(x,y,angle);
    path(lower,fill,stroke,5.3);
    end();
    begin(wx,wy,curl,spread,1);
    path(paw,fill,stroke,5.3);
    if (!outline) {
      path('M-14 4 L-12 -7 L-9 -3 L-5 -11 L-2 -4 L1 -8 Q6 -1 13 0 Q13 8 17 15 Q17 25 7 25 Q0 28 -6 25 Q-19 26 -17 15Z',honey);
      path('M-17 16 Q-12 9 -6 10 L-9 12 L3 8 L2 11 Q12 9 17 16 Q17 25 7 25 Q0 28 -6 25 Q-19 26 -17 16Z',soft);
      path('M-6 26 Q-9 19 -5 16 M7 26 Q5 20 8 17',null,dark,2.1);
      if (t > .25) {
        const bend = (t-.25)/.75;
        path('M5 -13 Q15 -10 15 -2 Q15 6 18 12',null,dark,3*bend);
      }
    }
    end();
  }
  end();
}

function features(g, shapes) {
  for (const s of shapes) {
    if (s.children) {
      g.clip(s.clip);
      features(g,s.children);
      g.end();
    } else {
      const fill = s.fill === 'none' ? null : s.fill;
      const stroke = s.stroke === 'none' ? null : s.stroke;
      if (s.d) g.path(s.d, fill, stroke, s.width);
      else g.ellipse(s.cx, s.cy, s.rx, s.ry, fill);
    }
  }
}

function ear({ path, begin, end }, side, tilt) {
  begin(200+side*53,95,side*(tilt+(side>0 ? .085 : 0)),side,1);
  path('M-20 -10 Q17 -14 37 -34 Q43 -40 41 -32 Q32 -4 11 5Z',tabby,ink,3.5);
  path('M-6 -9 Q17 -12 36 -29 Q23 -6 8 1Z','#bc8465');
  path('M-4 -6 L16 -12 L11 -8 L31 -20 L18 -8 L27 -12 L12 0Z',soft);
  path('M-6 -10 Q17 -14 35 -29',null,dark,2.2);
  end();
}

// The glint and ink match the other Meowls. Her outer eye corners sit
// higher than the inner ones, with a narrow olive rim below the pupil.
function eye({path,ellipse,begin,end,clip}, side, p) {
  const closed = unit(p.blink);
  begin(200+side*31,123,-side*.235,side,1);
  const lid = `M-15 ${7-closed*6} C-14 ${-15+24*closed} 11 ${-16+23*closed} 14 ${-6+7*closed}`;
  if (closed < .98) {
    const aperture = lid + ` C19 ${9-6*closed} 0 ${16-6*closed} -15 ${7-closed*6}Z`;
    path(aperture,'#747653',ink,2.2);
    clip(aperture);
    const x = (p.lookX || 0)*side*3.5+.6, y = (p.lookY || 0)*2.8-1.3;
    ellipse(x,y,11.6,12.5,'#26221f');
    ellipse(x+side*3.3,y-4,2.1,1.6,'#fff4dd');
    end();
  }
  path(lid,null,'#39291f',2.25);
  end();
}

function head(g,p) {
  const { path, begin, end } = g;
  begin(200,173+(p.headNod || 0)/scale, (p.headTilt || 0)+.037);
  begin(-200,-173);
  ear(g,-1,p.leftEar || 0);
  ear(g,1,p.rightEar || 0);
  path('M124 116 Q132 73 199 73 Q263 73 276 114 L279 131 L277 129 Q285 179 245 193 Q226 198 200 198 Q170 198 152 191 Q117 177 122 131 L120 134Z',tabby,ink,3.7);
  path('M133 151 Q145 171 170 164 L196 151 L226 161 Q253 168 269 150 Q266 192 218 195 L224 192 Q200 198 168 193 L173 192 Q141 187 133 151Z',honey);
  path('M143 171 L165 159 L163 160 L182 147 L217 148 L237 161 L235 158 L257 171 Q246 181 230 185 L236 184 Q203 201 165 184 L170 184Z',soft);
  path('M150 172 Q162 165 177 157 L173 158 Q181 152 192 157 L209 157 Q218 153 228 159 L224 158 Q237 166 249 172 L232 172 L236 174 Q215 181 201 175 Q184 181 164 174 L168 172Z',cream);
  path('M142 90 Q174 73 197 75 Q229 75 251 86 L231 85 L238 89 L221 85 L217 93 L214 89 L203 112 L200 106 L196 113 L185 88 L184 95 L179 85 L158 88 L163 85Z',dark);
  path('M183 77 Q204 74 218 77 L210 83 L205 81 L202 92 L197 87 L192 92 L189 80Z',ink);
  path('M185 104 L191 99 L199 116 L209 100 L214 108 L209 133 L216 146 L204 159 L188 152 L184 146 L191 133Z','#ae814d');
  for (const side of [-1,1]) {
    begin(200,0,0,side,1);
    path('M12 138 Q14 104 24 95 L23 104 L35 92 L31 104 Q40 99 51 101 L46 106 L56 119 L46 134 L25 141Z',soft);
    path('M14 136 Q16 115 19 110 L21 113 Q27 105 38 105 L35 109 L43 106 L48 111 L42 129 L31 138Z',cream);
    path('M20 106 Q16 100 22 92 L23 98 L25 96 Q25 102 20 106Z M31 83 L44 88 L37 89Z',dark);
    path('M42 109 Q56 106 61 115 Q55 111 44 113Z M66 129 Q56 144 32 144 L35 142 L27 140 Q48 138 56 132 L54 136Z',dark);
    path('M45 149 Q61 146 71 138 L67 146 L70 145 Q64 150 45 149Z','#946d43');
    path('M15 131 L20 137 L14 150 L11 149Z','#935e34');
    path('M32 163 Q62 158 88 173 M30 167 Q57 168 78 189 M28 170 Q45 182 47 201',null,cream,1.55);
    end();
    eye(g,side,p);
  }
  path('M178 158 l4 1 M172 160 l2 1 M218 159 l4 -1 M226 161 l2 -1',null,dark,1.6);
  path('M186 152 Q200 149 214 152 Q212 159 201 166 L198 166 Q188 160 186 152Z','#39251b');
  path('M189 154 Q200 152 211 154 Q204 154 201 161 L198 161 Q197 156 189 154Z','#99563c');
  begin(200,165);
  if (p.mouth > .04) {
    begin(-605*.36,-431*.36,0,.36,.36);
    features(g,coachMouthArt('meowl',p.mouth));
    end();
  } else {
    path('M0 0 L0 6 M-11 7 Q-3 7 0 6 Q4 7 11 7',null,'#563a29',2.05);
  }
  end(); end(); end();
}

export function paintMeiMei(g, p = {}) {
  g.begin(200 + (p.bodyX || 0) / scale, 365 + (p.lift || 0) / scale, p.tilt || 0);
  g.begin(-200, -365);
  tail(g, p.tail);
  torso(g);
  foreleg(g, -1, p.leftWing, p);
  foreleg(g, 1, p.rightWing, p);
  head(g, p);
  g.end();
  g.end();
}

export function drawMeiMei(ctx, pose) {
  drawCat(ctx, pose, paintMeiMei);
}

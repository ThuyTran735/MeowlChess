// A Tricky move has two beats: notice the tempting line, then spot the catch.
// The blink falls in the pause or recovery so the eyes stay open on the reveal.
// Use the existing directors for all joints, prop constraints and interpolation.
function doubleTake(c, side, turn = .4) {
  c.set('lookX', [[.045,0],[.13,side*.7],[turn-.045,side*.62],[turn+.085,-side*.74],[.67,-side*.48],[.84,0]]);
  c.set('headTilt', [[.09,0],[.24,side*.064],[turn,side*.05],[turn+.19,-side*.084],[.79,-side*.045],[.96,0]]);
  c.set('headNod', [[.1,0],[.26,3],[turn,2],[turn+.14,-5],[.77,2],[.93,0]]);
  c.ear(side > 0 ? 'left' : 'right', side*.16, turn-.04, turn+.09, turn+.36);
}

const takes = {
  ayebruh: [
    ['Wait, that was bait!', .77, c => {
      doubleTake(c,-1,.37);
      c.set('mouth', [[.15,0],[.24,.48],[.34,0],[.41,0],[.55,.97],[.67,0]]);
      c.set('lift', [[.22,3],[.34,1],[.54,-10],[.74,3],[.95,0]]);
      c.set('tail', [[.23,.41],[.39,-.75],[.51,.98],[.64,.62],[.75,-.37]]);
    }],
    ['Put that paw back', .32, c => {
      c.hold('leftWing', .69, .12,.31,.45,.57);
      c.hold('bodyX', 11, .06,.23,.51,.76);
      c.set('lookY', [[.15,.71],[.35,.62],[.46,-.68],[.63,-.48],[.79,0]]);
      c.set('headNod', [[.2,4],[.38,5],[.54,-8],[.75,-3],[.9,1]]);
      c.set('tail', [[.27,-.62],[.56,.85],[.79,-.15],[.94,0]]);
    }],
    ['One square too far', .73, c => {
      doubleTake(c,.91,.41);
      c.pulse('bodyX',-12,.04,.22,.51);
      c.pulse('rightWing',.75,.12,.28,.46);
      c.hold('tail',-.93,.24,.45,.71,.91);
      c.ear('right',-.15,.37,.54,.87);
    }],
  ],
  meimei: [
    ['The bait switches sides', .73, c => {
      // The eyes catch the reversal first. The paw cancels its tap midair.
      c.set('lookX', [[.12,-.72],[.32,-.67],[.43,.8],[.63,.67],[.84,0]]);
      c.set('lookY', [[.19,.55],[.34,.48],[.47,-.46],[.74,0]]);
      c.set('headTilt', [[.22,-.067],[.37,-.052],[.54,.094],[.8,.02]]);
      c.set('headNod', [[.25,5],[.37,4],[.52,-6],[.77,2]]);
      c.pulse('leftWing', .55, .1, .3, .4);
      c.set('bodyX', [[.24,9],[.51,-11],[.66,-9],[.94,0]]);
      c.hold('rightWing', .89, .42, .56, .64, .87);
      c.set('tail', [[.27,-.65],[.48,.96],[.65,.42],[.76,.62],[.94,0]]);
      c.pulse('rightEar', .16, .32, .42, .64);
      c.pulse('mouth', .66, .42, .52, .62);
    }],
    ['One paw on the bait', .29, c => {
      c.hold('lookX', .57, .03, .12, .36, .49);
      c.hold('lookY', .69, .09, .22, .41, .57);
      c.set('headTilt', [[.23,.05],[.4,.045],[.56,-.08],[.85,-.02]]);
      c.set('rightWing', [[.08,0],[.24,.42],[.41,.44],[.51,.07],[.7,.73],[.9,0]]);
      c.set('bodyX', [[.22,-9],[.46,-6],[.61,-14],[.82,-4]]);
      c.set('tail', [[.17,.2],[.4,-.39],[.52,.89],[.67,-.16],[.84,.27]]);
      c.pulse('leftEar', -.17, .38, .5, .77);
    }],
    ['Freeze, then swat', .76, c => {
      c.set('lookX', [[.14,.47],[.36,.39],[.49,-.79],[.7,-.59],[.92,0]]);
      c.hold('headNod', 6, .12, .27, .42, .56);
      c.pulse('headTilt', -.09, .42, .56, .84);
      c.hold('leftEar', .16, .11, .22, .4, .51);
      c.hold('rightEar', .15, .15, .24, .42, .53);
      c.set('tail', [[.13,-.36],[.2,.42],[.29,-.5],[.39,.59],[.53,-.89],[.75,.3]]);
      c.set('leftWing', [[.38,0],[.55,.99],[.65,.12],[.76,.32],[.9,0]]);
      c.set('tilt', [[.33,-.006],[.53,.023],[.67,-.006],[.93,0]]);
    }],
  ],
  meowl: [
    ['The feather feint', .75, c => {
      // The feather slips left just as the right wing reaches for it.
      c.hold('feather',1,.04,.14,.68,.88);
      c.set('featherX',[[.14,230],[.32,265],[.48,12],[.6,-244],[.77,-190],[.9,-225]],175,-235);
      c.set('featherY',[[.17,640],[.32,714],[.45,548],[.61,685],[.76,607],[.9,800]],560,830);
      c.set('featherAngle',[[.14,.42],[.3,-.22],[.46,.84],[.61,-.47],[.77,.31],[.89,-.24]]);
      c.wing('right',1.04,.34,.11,.35,.56);
      c.wing('left',1.08,.27,.4,.62,.86);
      c.set('tilt',[[.09,0],[.31,.014],[.58,-.018],[.82,.004],[.95,0]]);
      c.ear('left',.14,.37,.48,.73);
      c.pulse('mouth',.6,.38,.47,.59);
    }],
    ['Almost pounced', .71, c => {
      doubleTake(c,-1);
      c.step('left',.17,.31,.46,22);
      c.wing('left',.53,-.25,.08,.28,.49);
      c.wing('right',.87,.3,.42,.61,.9);
      c.set('bodyX',[[.1,0],[.3,10],[.5,-8],[.77,1],[.94,0]]);
    }],
    ['Hide the clue', .33, c => {
      c.look(.57,.06,.22,.47);
      c.hold('rightElbow',1.47,.12,.3,.47,.65);
      c.pulse('leftWing',.93,.55,.72,.94);
      c.set('leftElbow',[[.08,0],[.26,1.52],[.51,1.5],[.73,-.15],[.94,0]]);
      c.nod(-5,.48,.68,.87); c.ear('right',-.15,.61,.76,.97);
    }],
  ],
  owl: [
    ['Check the fine print', .72, c => {
      c.book(true);
      c.set('lookX',[[.11,0],[.2,-.47],[.32,.35],[.53,-.32],[.66,.4],[.83,0]]);
      c.set('headNod',[[.08,0],[.27,6],[.51,4],[.71,-6],[.87,2],[.97,0]]);
      c.pulse('glasses',.92,.54,.73,.92); c.ear('left',.12,.57,.69,.88);
      c.pulse('mouth',.38,.49,.58,.68);
    }],
    ['Two possible replies', .32, c => {
      doubleTake(c,1,.44);
      c.wing('right',.54,.3,.07,.25,.47);
      c.wing('left',.68,.4,.43,.65,.91);
      c.pulse('glasses',.65,.22,.36,.54);
    }],
    ['Look over the lenses', .7, c => {
      c.hold('glasses',1,.11,.28,.55,.79);
      c.hold('rightElbow',1.5,.08,.29,.51,.78);
      c.hold('headTilt',-.075,.12,.34,.5,.85);
      c.set('headNod',[[.08,0],[.26,7],[.45,5],[.6,-5],[.8,2],[.93,0]]);
      c.wing('left',.65,.18,.45,.65,.93);
    }],
  ],
  paws: [
    ['Change of course', .74, c => {
      c.flag();
      c.set('leftWing',[[.03,0],[.24,.47],[.36,.35],[.53,1.02],[.69,.78],[.91,0]]);
      c.set('flagFlutter',[[.17,0],[.32,-.14],[.48,.34],[.6,-.3],[.72,.12],[.86,0]]);
      c.wing('right',.9,.19,.04,.23,.47);
      c.step('right',.41,.56,.71,21);
      c.set('headNod',[[.08,0],[.32,4],[.56,-5],[.77,3],[.95,0]]);
      c.pulse('mouth',.72,.39,.52,.66);
    }],
    ['Halt the march', .73, c => {
      c.step('left',.07,.19,.31,20); c.step('right',.36,.5,.67,26);
      c.wing('left',.38,.2,.29,.46,.65);
      c.hold('rightWing',1.18,.38,.56,.7,.9);
      c.hold('rightElbow',-.48,.42,.59,.71,.93);
      c.set('bodyX',[[.06,0],[.19,9],[.32,0],[.5,-12],[.68,3],[.87,0]]);
      c.nod(6,.53,.69,.87);
    }],
    ['Watch both flanks', .29, c => {
      doubleTake(c,-1,.43);
      c.hold('leftElbow',1.3,.1,.29,.67,.9);
      c.wing('right',1.13,-.27,.43,.63,.9);
      c.pulse('tilt',.017,.44,.64,.92);
    }],
  ],
  mellow: [
    ['A sip interrupted', .69, c => {
      c.cup();
      c.set('mugLift',[[.23,0],[.41,58],[.52,58],[.62,33],[.68,38],[.8,0]]);
      c.set('headTilt',[[.1,0],[.34,-.025],[.51,.085],[.67,.075],[.92,0]]);
      c.set('lookX',[[.29,0],[.46,.62],[.59,.48],[.73,0]]);
      c.ear('left',.16,.34,.48,.72); c.ear('right',-.14,.44,.57,.81);
      c.pulse('mouth',.37,.42,.51,.64);
    }],
    ['Wait a moment', .37, c => {
      c.hold('leftElbow',1.27,.12,.35,.66,.9);
      c.hold('rightWing',.83,.25,.46,.64,.92);
      c.hold('rightElbow',-.37,.28,.51,.66,.95);
      c.pulse('headTilt',-.072,.1,.4,.84);
      c.nod(5,.51,.71,.94);
    }],
    ['A sleepy double take', .27, c => {
      doubleTake(c,.85,.45);
      c.wing('right',.45,.37,.11,.33,.59);
      c.wing('left',.56,.42,.48,.68,.93);
    }],
  ],
  scout: [
    ['Pick up the false trail', .76, c => {
      c.lens(.5,-.73);
      c.set('rightWing',[[.04,0],[.25,.48],[.38,.3],[.57,.96],[.69,.76],[.91,0]]);
      c.set('glassAngle',[[.17,0],[.32,-.32],[.53,.33],[.66,.12],[.84,0]]);
      c.look(-.64,.04,.14,.32);
      c.step('left',.39,.54,.7,18); c.ear('right',-.16,.42,.55,.78);
      c.pulse('mouth',.57,.45,.57,.68);
    }],
    ['Retrace the steps', .28, c => {
      doubleTake(c,1);
      c.step('right',.1,.23,.35,18); c.step('left',.43,.57,.72,21);
      c.wing('left',.88,.12,.42,.62,.9);
      c.set('bodyX',[[.08,0],[.23,-8],[.38,0],[.57,10],[.8,0]]);
    }],
    ['Check the other side', .73, c => {
      c.lens(.62,-.7);
      c.hold('magnifier',1,.13,.26,.4,.61);
      c.set('rightWing',[[.04,0],[.27,.71],[.42,.64],[.69,0]]);
      c.set('rightElbow',[[.06,0],[.26,-.66],[.42,-.71],[.7,0]]);
      c.wing('left',1.01,.27,.47,.68,.93);
      c.look(-.85,.45,.63,.89); c.nod(4,.61,.76,.91);
    }],
  ],
  evil: [
    ['Spring the trap', .72, c => {
      // The left wing always carries the pitchfork. Unfold the free wing.
      doubleTake(c,-1,.39);
      c.set('rightElbow',[[.08,0],[.27,1.45],[.43,1.54],[.61,-.31],[.73,.1],[.94,0]]);
      c.set('rightWing',[[.12,0],[.39,.11],[.59,1.19],[.7,1.03],[.93,0]]);
      c.set('tilt',[[.07,0],[.28,-.013],[.57,.018],[.83,-.004],[.96,0]]);
      c.pulse('mouth',.6,.45,.58,.7);
    }],
    ['A suspicious tiptoe', .3, c => {
      c.look(.68,.04,.2,.41); c.step('right',.13,.27,.41,16);
      c.set('bodyX',[[.1,0],[.27,-7],[.45,3],[.68,-3],[.86,0]]);
      c.set('rightElbow',[[.08,0],[.23,1.1],[.45,1.4],[.59,.91],[.71,1.48],[.92,0]]);
      c.ear('left',.13,.37,.5,.74); c.nod(5,.51,.69,.9);
    }],
    ['The decoy', .67, c => {
      c.wing('right',1.07,.2,.09,.34,.65);
      c.set('lookX',[[.05,0],[.2,.64],[.29,.6],[.44,-.72],[.66,-.6],[.88,0]]);
      c.pulse('headTilt',-.084,.3,.54,.93);
      c.ear('left',.16,.31,.47,.69); c.nod(-5,.42,.61,.85);
    }],
  ],
  baby: [
    ['Peek at the surprise', .31, c => {
      c.set('leftElbow',[[.06,0],[.23,1.5],[.42,1.5],[.58,.07],[.91,0]]);
      c.set('rightElbow',[[.09,0],[.28,1.53],[.47,1.53],[.66,.09],[.94,0]]);
      c.pulse('leftWing',.91,.38,.59,.9);
      c.pulse('rightWing',1.02,.44,.66,.92);
      c.set('lookX',[[.08,0],[.21,-.42],[.39,-.32],[.52,.51],[.7,0]]);
      c.set('headTilt',[[.11,0],[.29,-.041],[.49,0],[.64,.058],[.91,0]]);
      c.set('headNod',[[.08,0],[.28,5],[.42,4],[.59,-6],[.78,2],[.94,0]]);
      c.ear('left',.16,.43,.56,.76); c.ear('right',-.14,.5,.64,.87);
      c.pulse('mouth',.7,.46,.6,.75);
    }],
    ['A wobbly guess', .73, c => {
      doubleTake(c,.8);
      c.step('right',.12,.28,.46,15); c.step('left',.47,.61,.77,12);
      c.wing('left',.66,.09,.15,.36,.58);
      c.wing('right',.71,.12,.42,.63,.88);
    }],
    ['Which little wing?', .32, c => {
      c.wing('left',.4,1.35,.08,.29,.52);
      c.wing('right',.47,1.26,.43,.64,.89);
      doubleTake(c,-.84,.44);
    }],
  ],
};

export const TRICKY_LABELS = Object.freeze(Object.fromEntries(Object.entries(takes)
  .map(([id, actions]) => [id, Object.freeze(actions.map(([name]) => name))])));

export function trickyBlinkCenter(coach, take) {
  return takes[coach][take][1];
}

export function performTricky(c, coach, take) {
  const [, center, action] = takes[coach][take];
  action(c);
  c.blink(center-.06,center,center+.08);
}

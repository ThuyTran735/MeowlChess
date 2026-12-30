// The shared leftWing/rightWing channels lift Mei Mei's forepaws from the
// floor (0) to full reach (1). A positive tail cue uncurls and lifts the tip.
export const MEIMEI_LIMITS = Object.freeze({
  mouth: [0, 1], blink: [0, 1], lookX: [-1, 1], lookY: [-1, 1],
  leftWing: [0, 1], rightWing: [0, 1], tail: [-1, 1],
  leftEar: [-.18, .18], rightEar: [-.18, .18], headTilt: [-.1, .1], headNod: [-8, 8],
  bodyX: [-18, 18], lift: [-12, 6], tilt: [-.025, .025],
});

export const MEIMEI_IDLE_LIMITS = Object.freeze({
  ...MEIMEI_LIMITS, leftWing: [0, .45], rightWing: [0, .45],
  leftEar: [-.16, .16], rightEar: [-.16, .16], headTilt: [-.065, .065], headNod: [-4, 4],
  bodyX: [-14, 14], lift: [-8, 4], tilt: [-.018, .018],
});

// Eyes acquire a target before the nose follows. Leave time for the head
// to settle after the gaze returns to the viewer.
function watch(c, x, y, start = .05, arrive = .2, release = .53, end = .8) {
  c.hold('lookX', x, start, arrive, release, end);
  c.hold('lookY', y, start, arrive, release, end);
  c.hold('headTilt', x * .09, start + .06, arrive + .11, release + .07, end + .09);
  c.hold('headNod', y * 7, start + .04, arrive + .1, release + .05, end + .07);
}

function twitch(c, side, peak, angle = .15) {
  c.set(side, [[peak - .11, 0], [peak, angle], [peak + .1, -angle * .32], [peak + .23, 0]]);
}

// A planted paw takes the weight while the other flexes. Stagger release
// and contact, with the shoulders arriving just ahead of the raised paw.
function knead(c, height, shift) {
  c.set('bodyX', [[.13,shift],[.3,-shift],[.49,shift],[.68,-shift],[.9,0]]);
  c.set('leftWing', [[.06,0],[.17,height],[.245,0],[.455,0],[.53,height*.89],[.61,0]]);
  c.set('rightWing', [[.265,0],[.35,height*.95],[.435,0],[.635,0],[.72,height*.8],[.81,0]]);
  c.set('headNod', [[.14,-1],[.28,3],[.37,0],[.46,2],[.54,-1],[.65,3],[.73,0],[.84,2]]);
}

function stalk(c) {
  c.set('lookX', [[.11,-.6],[.3,-.51],[.44,.66],[.58,.63],[.7,-.41],[.9,0]]);
  c.set('lookY', [[.14,.36],[.37,.74],[.6,.48],[.78,.18]]);
  c.set('headTilt', [[.2,-.066],[.34,-.054],[.51,.072],[.65,.055],[.77,-.044]]);
  c.set('headNod', [[.21,3],[.39,6],[.52,-3],[.66,4],[.75,-2],[.85,2]]);
  c.set('bodyX', [[.25,-7],[.38,-4],[.48,-12],[.62,-2],[.73,11],[.9,0]]);
  c.set('tail', [[.17,.41],[.27,-.4],[.36,.84],[.49,-.82],[.64,-.17],[.79,.95],[.95,0]]);
  c.pulse('rightWing', .83, .37, .52, .61);
  c.pulse('leftWing', .58, .65, .76, .86);
  twitch(c, 'leftEar', .16);
}

const reactions = {
  signature: [
    ['Making biscuits', c => {
      knead(c, .64, 15);
      c.hold('lookY', .63, .05, .16, .59, .78);
      c.set('tail', [[.19,.5],[.42,.19],[.63,.92],[.77,.71],[.94,0]]);
      c.pulse('headTilt', -.066, .51, .78, .96);
      twitch(c, 'rightEar', .72);
      c.blink(.64,.7,.8);
    }],
    ['A game of chase', c => { stalk(c); c.blink(.8,.85,.92); }],
    ['Stretch into a chin rub', c => {
      c.pulse('bodyX', 9, .32, .6, .92);
      c.set('lift', [[.25,5],[.39,4],[.61,-10],[.79,-7],[.96,0]]);
      c.set('lookY', [[.2,.58],[.4,.3],[.54,-.57],[.75,-.29],[.9,0]]);
      c.set('headNod', [[.24,7],[.4,4],[.59,-7],[.74,-4],[.83,-6]]);
      c.set('headTilt', [[.3,-.037],[.53,.075],[.68,.097],[.8,.04],[.9,.055]]);
      c.hold('tail', .96, .16, .39, .67, .94);
      c.hold('rightEar', .16, .45, .59, .72, .91);
      c.blink(.57,.65,.74);
    }],
  ],
  greeting: [
    ['Tail high, paw up', c => {
      c.hold('tail', .99, .025, .19, .66, .95);
      c.hold('rightWing', .75, .19, .39, .51, .74);
      c.hold('bodyX', -10, .09, .32, .55, .83);
      c.pulse('headTilt', -.082, .19, .46, .85);
      c.pulse('mouth', .66, .16, .32, .52);
      twitch(c, 'leftEar', .65);
    }],
    ['Lean in for a head bump', c => {
      c.set('headNod', [[.19,-6],[.39,7],[.62,-3],[.79,2]]);
      c.set('headTilt', [[.17,.025],[.37,-.088],[.61,-.046],[.78,.023]]);
      c.set('lookY', [[.13,-.53],[.31,.19],[.56,-.25],[.77,0]]);
      c.pulse('tilt', -.022, .07, .35, .72);
      c.pulse('tail', .82, .2, .55, .96);
      c.blink(.32,.4,.5);
    }],
    ['Two little hello chirps', c => {
      c.set('mouth', [[.08,0],[.21,.65],[.34,0],[.41,0],[.54,.83],[.73,0]]);
      c.set('headNod', [[.21,-4],[.36,2],[.55,-6],[.72,2]]);
      c.set('tail', [[.23,.51],[.39,.13],[.61,.94],[.93,0]]);
      c.pulse('leftWing', .41, .31, .53, .79);
      twitch(c, 'leftEar', .2); twitch(c, 'rightEar', .53, -.13);
    }],
  ],
  brilliant: [
    ['Catch a star', c => {
      watch(c, .52, -.87, .03, .14, .41, .67);
      c.set('lift', [[.16,6],[.36,-12],[.54,3],[.72,0]]);
      c.set('rightWing', [[.14,0],[.36,1],[.49,.76],[.68,0]]);
      c.pulse('bodyX', -13, .05, .31, .75);
      c.set('tail', [[.19,-.43],[.42,1],[.65,.35],[.79,.59],[.94,0]]);
      c.pulse('mouth', .8, .23, .39, .58);
    }],
    ['Whiskers to the sky', c => {
      c.hold('lookY', -.9, .05, .16, .44, .7);
      c.set('headNod', [[.13,3],[.29,-8],[.47,-7],[.64,4],[.82,-1]]);
      c.hold('tail', .99, .1, .33, .69, .95);
      c.hold('leftWing', .91, .19, .38, .47, .75);
      c.pulse('bodyX', 11, .09, .34, .8);
      c.pulse('tilt', .016, .14, .42, .8);
      twitch(c, 'leftEar', .3); twitch(c, 'rightEar', .39);
    }],
    ['Two quick victory taps', c => {
      c.set('lookX', [[.16,-.62],[.27,-.5],[.43,.73],[.61,.4],[.72,0]]);
      c.set('headTilt', [[.24,-.071],[.34,-.044],[.54,.089],[.75,.018]]);
      c.pulse('leftWing', .66, .1, .24, .36);
      c.pulse('rightWing', .8, .41, .56, .72);
      c.set('tail', [[.26,.8],[.48,-.48],[.69,.95],[.95,0]]);
      c.set('bodyX', [[.21,11],[.52,-13],[.78,2],[.92,0]]);
      c.pulse('mouth', .62, .4, .57, .74);
      c.blink(.7,.78,.88);
    }],
  ],
  celebrate: [
    ['Happy paws', c => {
      c.pulse('leftWing', .54, .04, .23, .36);
      c.pulse('rightWing', .66, .41, .56, .77);
      c.set('tilt', [[.19,.02],[.52,-.023],[.7,.007],[.94,0]]);
      c.set('tail', [[.21,-.29],[.42,.88],[.56,.59],[.76,.96]]);
    }],
    ['A delighted trill', c => {
      c.set('mouth', [[.07,0],[.25,.85],[.42,.17],[.54,.56],[.7,0]]);
      c.set('headTilt', [[.2,.025],[.41,-.08],[.65,-.048],[.89,0]]);
      c.pulse('lift', -11, .03, .25, .7);
      c.hold('tail', .87, .07, .21, .44, .86);
      twitch(c, 'rightEar', .56, -.16);
    }],
    ['A proud little bounce', c => {
      c.set('lift', [[.16,4],[.34,-11],[.55,4],[.71,-3],[.9,0]]);
      c.set('headNod', [[.2,4],[.4,-7],[.61,4],[.76,-2]]);
      twitch(c, 'leftEar', .39);
      c.set('tail', [[.18,-.57],[.43,.89],[.68,.18],[.82,.39]]);
    }],
  ],
  great: [
    ['Mark the square', c => {
      watch(c, -.48, .51, .03, .17, .36, .58);
      c.set('leftWing', [[.09,0],[.28,.74],[.47,0],[.54,0],[.66,.21],[.79,0]]);
      c.pulse('bodyX', 10, .04, .25, .63);
      c.pulse('tail', .69, .24, .53, .95);
    }],
    ['Ears up in delight', c => {
      c.set('headNod', [[.23,-7],[.49,6],[.71,-2],[.89,0]]);
      c.hold('leftEar', -.13, .08, .21, .44, .7);
      c.hold('rightEar', -.16, .1, .25, .48, .76);
      c.set('tail', [[.18,.36],[.37,-.14],[.55,.8],[.89,0]]);
      c.pulse('mouth', .51, .12, .24, .46);
    }],
    ['A paw of approval', c => {
      c.pulse('headTilt', .075, .09, .42, .84);
      c.hold('rightWing', .81, .11, .31, .52, .75);
      c.pulse('bodyX', -11, .05, .29, .78);
      c.set('tail', [[.27,-.21],[.55,.93],[.78,.47]]);
      twitch(c, 'leftEar', .6);
    }],
  ],
  think: [
    ['Watch the diagonal', c => {
      watch(c, -.7, .52, .03, .21, .47, .76);
      c.hold('leftWing', .28, .19, .36, .54, .84);
      c.pulse('tail', -.49, .14, .53, .95);
      c.blink(.55,.64,.78);
    }],
    ['Listen for a reply', c => {
      twitch(c, 'rightEar', .2); twitch(c, 'leftEar', .46, -.14);
      c.hold('headTilt', .078, .11, .37, .59, .91);
      c.pulse('lookX', .59, .05, .23, .63);
      c.set('tail', [[.31,.39],[.56,-.35],[.78,.2]]);
    }],
    ['Hold that thought', c => {
      c.hold('rightWing', .41, .07, .26, .56, .86);
      c.set('headNod', [[.22,4],[.42,3],[.62,-5],[.89,0]]);
      c.set('lookY', [[.12,.55],[.34,.42],[.51,-.6],[.8,0]]);
      c.pulse('tail', .47, .36, .65, .98);
    }],
  ],
  curious: [
    ['Is that moving?', c => {
      watch(c, .8, -.44);
      twitch(c, 'rightEar', .15);
      c.pulse('rightWing', .48, .22, .48, .79);
      c.set('tail', [[.23,-.32],[.4,.73],[.58,.17],[.71,.52]]);
    }],
    ['Peer around the corner', c => {
      c.hold('lookX', -.85, .05, .19, .56, .76);
      c.hold('headTilt', -.095, .12, .32, .52, .8);
      c.pulse('bodyX', -17, .18, .46, .86);
      c.pulse('tail', -.82, .24, .55, .97);
      twitch(c, 'leftEar', .3, -.14);
      c.blink(.63,.73,.85);
    }],
    ['Investigate a paw', c => {
      watch(c, -.58, .79, .09, .25, .5, .73);
      c.set('leftWing', [[.09,0],[.25,.49],[.39,.37],[.52,.63],[.81,0]]);
      c.hold('rightEar', .13, .25, .46, .58, .82);
      c.pulse('tail', .68, .14, .4, .94);
    }],
  ],
  approve: [
    ['A contented nod', c => {
      c.set('headNod', [[.18,-3],[.4,7],[.61,-2],[.76,2]]);
      c.hold('tail', .59, .14, .34, .58, .92);
      c.blink(.31,.41,.54);
    }],
    ['One soft tap', c => {
      c.pulse('leftWing', .44, .08, .32, .6);
      c.pulse('headTilt', -.057, .26, .53, .91);
      c.pulse('lookY', .4, .16, .36, .65);
      c.set('tail', [[.24,-.32],[.59,.68],[.89,0]]);
    }],
    ['A pleased ear flick', c => {
      twitch(c, 'leftEar', .21); twitch(c, 'rightEar', .47, -.17);
      c.pulse('rightWing', .29, .32, .54, .84);
      c.set('headTilt', [[.22,-.036],[.51,.069],[.82,.014]]);
      c.pulse('tail', .74, .08, .37, .91);
    }],
  ],
  encourage: [
    ['A paw beside yours', c => {
      c.hold('leftWing', .31, .09, .34, .65, .92);
      c.pulse('headTilt', -.065, .06, .39, .91);
      c.pulse('tail', -.43, .2, .64, .98);
    }],
    ['Stay a little longer', c => {
      c.set('headNod', [[.21,-2],[.45,5],[.72,1],[.93,0]]);
      c.hold('leftEar', .08, .09, .29, .55, .8);
      c.hold('rightEar', .09, .12, .32, .57, .82);
      c.pulse('tail', .51, .18, .6, .96);
      c.blink(.36,.47,.63);
    }],
    ['Take it one paw at a time', c => {
      c.pulse('rightWing', .29, .04, .27, .44);
      c.pulse('leftWing', .24, .5, .67, .91);
      c.set('headTilt', [[.22,.041],[.56,-.053],[.89,0]]);
      c.set('tail', [[.24,.26],[.5,-.29],[.78,.22]]);
    }],
  ],
  talk: [
    ['A small suggestion', c => {
      c.pulse('leftWing', .22, .13, .4, .73);
      c.pulse('headTilt', -.05, .12, .46, .88);
      c.pulse('tail', .37, .25, .64, .92);
    }],
    ['Look at both sides', c => {
      c.set('lookX', [[.18,-.35],[.34,-.28],[.55,.48],[.8,0]]);
      c.set('headTilt', [[.27,-.039],[.6,.05],[.86,0]]);
      twitch(c, 'rightEar', .47);
      c.pulse('tail', -.33, .1, .47, .87);
    }],
    ['Listen to this part', c => {
      c.set('headNod', [[.21,-2],[.39,4],[.55,0],[.67,3],[.91,0]]);
      c.pulse('rightWing', .25, .34, .56, .88);
      c.set('tail', [[.25,.24],[.44,-.14],[.71,.41]]);
    }],
  ],
};

export const MEIMEI_REACTION_LABELS = Object.freeze(Object.fromEntries(
  Object.entries(reactions).map(([kind, takes]) => [kind, Object.freeze(takes.map(([label]) => label))])
));

export function performMeiMeiReaction(c, kind, take) {
  reactions[kind][take][1](c);
}

export function performMeiMeiPlay(c, take) {
  if (take === 0) {
    c.set('headTilt', [[.09,0],[.26,-.086],[.43,-.045],[.62,-.099],[.88,0]]);
    c.set('headNod', [[.14,-3],[.3,-7],[.46,-2],[.65,-6],[.86,0]]);
    c.set('bodyX', [[.29,-13],[.45,-6],[.66,-15],[.93,0]]);
    c.pulse('lookX', -.35, .04, .18, .34);
    c.hold('blink', 1, .2, .31, .67, .8);
    c.hold('leftEar', .17, .16, .28, .65, .85);
    c.pulse('tail', .8, .13, .48, .94);
  } else if (take === 1) {
    knead(c, .51, 13);
    c.hold('lookY', .58, .06, .16, .61, .81);
    c.set('tail', [[.26,.67],[.45,-.24],[.73,.78],[.92,0]]);
    twitch(c, 'rightEar', .64);
  } else if (take === 2) {
    // Watch it sail overhead, pause, then catch it as it comes down.
    c.set('lookX', [[.13,.68],[.26,.47],[.42,-.38],[.62,-.74],[.74,-.58],[.93,0]]);
    c.set('lookY', [[.14,-.21],[.32,-.81],[.48,-.56],[.63,.39],[.78,.51],[.91,0]]);
    c.set('headTilt', [[.21,.07],[.34,.044],[.5,-.054],[.68,-.09],[.93,0]]);
    c.set('headNod', [[.19,-3],[.39,-7],[.53,-5],[.69,6],[.85,-1]]);
    c.set('tail', [[.21,-.42],[.32,.69],[.48,-.33],[.58,.52],[.73,-.74],[.89,.24]]);
    c.pulse('lift', -10, .47, .64, .78);
    c.pulse('leftWing', .98, .55, .68, .83);
    c.pulse('bodyX', 12, .45, .63, .9);
    twitch(c, 'rightEar', .17);
  } else {
    watch(c, .54, .36, .04, .18, .32, .58);
    c.set('rightWing', [[.18,0],[.36,.46],[.46,0],[.53,0],[.68,.83],[.82,0]]);
    c.hold('bodyX', -11, .1, .29, .67, .91);
    c.set('tail', [[.25,-.43],[.5,-.17],[.68,.9],[.93,0]]);
    twitch(c, 'leftEar', .59);
  }
}

export const MEIMEI_IDLE_ACTIONS = {
  leftSound(c) {
    twitch(c, 'leftEar', .2);
    watch(c, -.52, -.14, .13, .3, .5, .8);
  },
  rightSound(c) {
    twitch(c, 'rightEar', .26, -.14);
    c.pulse('lookX', .56, .18, .4, .78);
    c.pulse('headTilt', .057, .23, .5, .91);
  },
  swivel(c) {
    twitch(c, 'rightEar', .21); twitch(c, 'leftEar', .48);
    c.pulse('headNod', -3, .16, .5, .82);
  },
  track(c) {
    c.set('lookX', [[.13,-.57],[.3,-.4],[.58,.64],[.81,.47]]);
    c.set('headTilt', [[.2,-.048],[.38,-.025],[.67,.056],[.87,.026]]);
  },
  overhead(c) { watch(c, .32, -.56); },
  chinDown(c) { watch(c, -.18, .56); },
  blink(c) { c.blink(); c.pulse('headNod', 2.5, .18, .5, .86); },
  sniff(c) {
    c.set('headNod', [[.17,-1],[.32,3.9],[.44,.5],[.56,3.3],[.79,-1]]);
    c.hold('lookY', .41, .07, .18, .54, .77);
  },
  pawCheck(c) {
    watch(c, -.52, .55);
    c.hold('leftWing', .44, .13, .31, .56, .84);
  },
  testFloor(c) {
    c.pulse('lookY', .48, .04, .26, .73);
    c.set('rightWing', [[.11,0],[.32,.4],[.52,.05],[.65,.21],[.83,0]]);
  },
  tailCurl(c) { c.hold('tail', -.78, .06, .41, .57, .94); },
  tailTip(c) { c.set('tail', [[.15,.29],[.31,-.42],[.53,.65],[.71,-.17],[.93,0]]); },
  tailUp(c) { c.hold('tail', .82, .04, .27, .58, .95); },
  pawPress(c) {
    c.pulse('leftWing', .36, .04, .24, .43);
    c.pulse('rightWing', .31, .49, .65, .88);
  },
  earRelax(c) {
    c.hold('leftEar', .12, .09, .26, .56, .78);
    c.hold('rightEar', .14, .18, .32, .65, .92);
    c.pulse('headTilt', -.045);
  },
  inspect(c) {
    c.hold('headTilt', .063, .08, .32, .54, .88);
    c.set('lookY', [[.18,-.4],[.38,-.31],[.6,.49],[.84,0]]);
  },
  chinUp(c) {
    c.pulse('headNod', -4);
    c.pulse('lookY', -.43, .05, .29, .64);
    twitch(c, 'leftEar', .54, -.13);
  },
};

export function meiMeiIdleRecipes(pair, scene, trio) {
  return [
    pair('A rustle to the left', 'leftSound', 'tailTip'),
    pair('Check the windowsill', 'overhead', 'rightSound'),
    scene('Quietly judging that move', 'inspect', 'tailCurl'),
    pair('Check one paw for crumbs', 'pawCheck', 'sniff'),
    pair('Warm paws, sleepy eyes', 'pawPress', 'blink'),
    scene('Two ears on the hallway', 'tailUp', 'swivel'),
    pair('A bird crosses the window', 'overhead', 'track'),
    pair('Test the edge of the board', 'chinDown', 'testFloor'),
    pair('Follow the sound upstairs', 'rightSound', 'chinUp'),
    trio('Listen, look, then blink', 'swivel', 'inspect', 'blink'),
    scene('A flick during a long stare', 'chinDown', 'tailTip'),
    pair('Check both front paws', 'pawCheck', 'testFloor'),
    pair('A smell on the breeze', 'sniff', 'overhead'),
    pair('An ear on the last word', 'blink', 'leftSound'),
    pair('Tail tucked for a nap', 'tailCurl', 'earRelax'),
    scene('A twitch at the doorstep', 'tailUp', 'leftSound'),
    pair('Watch a speck drift down', 'track', 'chinDown'),
    pair('Something tickles a paw', 'testFloor', 'rightSound'),
    pair('Turn toward the warm spot', 'earRelax', 'pawPress'),
    pair('Survey the room', 'swivel', 'track'),
    scene('A patient little squint', 'tailCurl', 'blink'),
    pair('Catch a familiar scent', 'chinUp', 'sniff'),
    trio('A tiptoe in the hall', 'leftSound', 'rightSound', 'tailUp'),
    pair('Look above the pieces', 'chinDown', 'chinUp'),
    scene('Check the floor for a toy', 'track', 'testFloor'),
    pair('That paw needs attention', 'inspect', 'pawCheck'),
    pair('Settle in the sunlight', 'chinUp', 'earRelax'),
    pair('Both paws back in place', 'pawPress', 'tailCurl'),
    pair('An ear catches a whisper', 'tailTip', 'swivel'),
    pair('A sideways glance at you', 'rightSound', 'inspect'),
    trio('A crumb escapes', 'sniff', 'pawCheck', 'tailTip'),
    pair('Hold that look a moment', 'inspect', 'blink'),
  ];
}

export const MEIMEI_BODY_IDLES = [
  ['Knead a soft spot', c => {
    knead(c, .37, 9);
    c.hold('lookY', .46, .07, .18, .62, .85);
    c.pulse('tail', .62, .1, .59, .96);
  }],
  ['Peek over the ledge', c => {
    watch(c, -.46, .53);
    c.pulse('bodyX', -13, .14, .45, .89);
    c.pulse('lift', -7, .13, .36, .79);
    c.pulse('tail', .48, .26, .61, .96);
  }],
  ['Shift off a sleepy paw', c => {
    c.hold('bodyX', 12, .05, .24, .51, .81);
    c.hold('leftWing', .41, .17, .34, .48, .68);
    c.pulse('headTilt', -.05, .11, .35, .7);
    twitch(c, 'leftEar', .69);
  }],
  ['Stretch toward a sunbeam', c => {
    c.hold('lift', -8, .09, .35, .59, .89);
    c.pulse('tilt', .016);
    c.pulse('headNod', -4, .12, .47, .76);
    c.hold('tail', .88, .18, .36, .67, .96);
    c.blink();
  }],
  ['A careful little stalk', c => {
    watch(c, .6, .45);
    c.set('bodyX', [[.21,-6],[.39,4],[.5,0],[.61,-11],[.94,0]]);
    c.set('tail', [[.19,.48],[.32,-.62],[.46,.41],[.56,-.64],[.78,.54]]);
    c.pulse('rightWing', .39, .49, .65, .79);
  }],
  ['Doze and sit back up', c => {
    c.set('lift', [[.43,4],[.62,3],[.78,-6],[.93,0]]);
    c.set('headNod', [[.27,2],[.56,4],[.75,-3],[.86,1]]);
    c.pulse('headTilt', -.059, .12, .49, .74);
    c.blink(); twitch(c, 'rightEar', .66);
  }],
  ['A sleepy paw lift', c => {
    c.hold('bodyX', -10, .08, .29, .56, .87);
    c.hold('rightWing', .43, .18, .36, .55, .79);
    c.pulse('lift', 4, .11, .43, .83);
    c.pulse('tail', -.68, .09, .52, .95);
    c.pulse('headNod', -4, .27, .64, .9);
  }],
  ['Lean into a passing breeze', c => {
    c.set('tilt', [[.26,-.018],[.47,-.009],[.64,.013],[.93,0]]);
    c.set('headTilt', [[.29,.041],[.59,-.06],[.88,0]]);
    c.set('tail', [[.31,.82],[.49,.52],[.7,-.6],[.92,0]]);
    twitch(c, 'rightEar', .22); twitch(c, 'leftEar', .51);
  }],
];

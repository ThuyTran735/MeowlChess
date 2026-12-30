// Chíp reads the board twice. Keep the eyes a beat ahead of the head,
// and leave a short freeze before the big reaction so the turn is legible.
function doubleLook(c, x) {
  c.set('lookX', [[.1,x],[.26,x],[.36,0],[.47,x*.95],[.64,x*.94],[.79,0]]);
  c.set('headTilt', [[.05,0],[.21,x*.08],[.32,x*.055],[.42,0],[.56,x*.105],[.72,x*.074],[.9,0]]);
  c.set('headNod', [[.21,2],[.38,-1],[.56,-5],[.71,-4],[.83,2]]);
}

function flick(c, x, at) {
  c.set(x < 0 ? 'leftEar' : 'rightEar', [[at-.11,0],[at,-x*.16],[at+.1,x*.06],[at+.23,0]]);
}

function bristle(c, peak) {
  c.hold('leftEar', -.16, peak-.16, peak, peak+.08, peak+.29);
  c.hold('rightEar', .16, peak-.14, peak+.02, peak+.1, peak+.32);
}

// The opposite shoulder takes the weight before a paw rises. The shared
// cat renderer anchors the other paw while the body settles over it.
function tap(c, side, height, start, peak, end) {
  c.pulse('bodyX', -side * 14 * height, start-.06, peak-.06, end+.07);
  c.pulse(side < 0 ? 'leftWing' : 'rightWing', height, start, peak, end);
}

// Two syllables with a closed mouth between them. A real recording
// overrides this track via the common playback clock when sound is on.
function callMouth(c) {
  c.set('mouth', [[.19,0],[.27,.84],[.34,.76],[.41,0],[.45,0],[.53,1],[.63,.94],[.71,0]]);
}

function call(c) {
  callMouth(c);
  c.set('headNod', [[.14,4],[.29,-5],[.41,2],[.55,-8],[.63,-7],[.78,4],[.91,0]]);
  c.set('lift', [[.17,4],[.28,-6],[.43,2],[.54,-11],[.65,-8],[.8,3],[.93,0]]);
  bristle(c, .51);
  c.blink(.71, .79, .87);
}

const reactions = {
  signature: [
    ['Chíp’s double meow', c => {
      call(c);
      c.set('lookX', [[.08,.81],[.16,.75],[.24,0],[.64,0],[.75,-.32],[.92,0]]);
      c.set('headTilt', [[.16,.077],[.31,.015],[.41,-.025],[.56,.099],[.7,.083],[.89,-.028]]);
      c.set('tail', [[.15,-.43],[.31,.59],[.41,-.29],[.55,1],[.7,.8],[.82,-.53],[.96,0]]);
    }],
    ['Did you see that too?', c => {
      doubleLook(c, -.93);
      flick(c, -1, .46);
      c.set('bodyX', [[.22,-6],[.4,1],[.56,-17],[.69,-14],[.88,3]]);
      c.set('tail', [[.29,.38],[.41,-.6],[.54,.79],[.67,-.41],[.84,.12]]);
      c.hold('mouth', .69, .5, .57, .68, .77);
      c.blink(.29,.35,.42);
    }],
    ['Almost touched it', c => {
      c.set('lookY', [[.13,.83],[.53,.79],[.64,-.58],[.83,-.51]]);
      c.set('headNod', [[.23,6],[.55,7],[.7,-8],[.79,-6],[.92,1]]);
      c.hold('rightWing', .82, .14, .4, .62, .73);
      c.hold('bodyX', -12, .07, .28, .64, .82);
      c.set('tail', [[.19,-.34],[.44,-.7],[.61,-.6],[.73,.96],[.89,.55]]);
      bristle(c, .64);
      c.blink(.77,.83,.93);
    }],
  ],
  greeting: [
    ['A very vocal hello', c => {
      call(c);
      c.hold('tail', .92, .07, .3, .61, .89);
      c.pulse('headTilt', .092, .19, .55, .91);
    }],
    ['Wait, I know you', c => {
      doubleLook(c, .71);
      c.pulse('tail', .98, .3, .64, .96);
      c.pulse('mouth', .59, .45, .61, .74);
      flick(c, 1, .19);
    }],
    ['One paw at the door', c => {
      c.pulse('lookY', .69, .02, .15, .38);
      tap(c,-1,.67,.16,.39,.62);
      c.set('tail', [[.29,.64],[.43,-.42],[.62,.75],[.9,0]]);
      flick(c,-1,.61);
    }],
  ],
  brilliant: [
    ['That was legal?!', c => {
      call(c);
      c.set('lookY', [[.11,.72],[.21,.42],[.35,0],[.55,-.64],[.66,-.53],[.76,0]]);
      c.set('tail', [[.14,-.75],[.3,.88],[.4,.29],[.56,1],[.72,.91],[.91,0]]);
      c.hold('tilt', -.024, .29, .49, .61, .87);
    }],
    ['Read the move again', c => {
      doubleLook(c,-.84);
      c.hold('mouth', 1, .44, .55, .64, .74);
      c.pulse('lift', -12, .36, .54, .77);
      c.set('tail', [[.22,.59],[.39,-.29],[.58,.94],[.8,-.08]]);
      bristle(c,.55);
      c.blink(.73,.8,.87);
    }],
    ['Stopped mid-tap', c => {
      c.hold('leftWing', .85, .13, .33, .63, .82);
      c.hold('bodyX', 13, .06, .24, .65, .89);
      c.set('lookX', [[.11,-.56],[.27,-.44],[.39,.82],[.61,.81],[.74,0]]);
      c.set('headTilt', [[.22,-.06],[.32,-.04],[.51,.098],[.65,.09],[.86,0]]);
      c.pulse('mouth', .95, .35, .52, .67);
      c.pulse('tail', .96, .29, .55, .9);
      c.blink(.7,.77,.86);
    }],
  ],
  celebrate: [
    ['Two taps for the win', c => {
      c.pulse('rightWing', .69, .07, .23, .38);
      c.pulse('leftWing', .8, .46, .6, .78);
      c.set('bodyX', [[.18,-10],[.41,0],[.54,11],[.88,0]]);
      c.set('tail', [[.22,.97],[.4,.25],[.64,.87],[.86,.06]]);
    }],
    ['A shout and an echo', c => {
      c.set('mouth', [[.1,0],[.27,.94],[.41,0],[.56,0],[.67,.52],[.83,0]]);
      c.set('headTilt', [[.28,-.089],[.46,-.025],[.68,.069],[.93,0]]);
      c.set('tail', [[.14,.27],[.36,.88],[.51,-.33],[.71,.49],[.88,0]]);
      c.blink(.38,.44,.53);
    }],
    ['Straight up in surprise', c => {
      c.set('lift', [[.14,5],[.34,-12],[.52,-8],[.72,3],[.9,0]]);
      c.hold('tail', 1, .14, .32, .5, .89);
      c.hold('lookY', -.76, .06, .21, .44, .69);
      bristle(c,.31);
    }],
  ],
  great: [
    ['Respectful double take', c => {
      doubleLook(c,.8);
      c.set('tail', [[.17,.35],[.36,-.61],[.59,.82],[.96,0]]);
      flick(c,1,.55);
    }],
    ['Paw of respect', c => {
      tap(c,1,.74,.13,.36,.7);
      c.pulse('lookY', .61, .1, .33, .6);
      c.pulse('headNod', 7, .18, .45, .73);
      c.pulse('tail', .68, .35, .59, .91);
    }],
    ['Say that again', c => {
      c.set('headTilt', [[.2,-.07],[.37,-.06],[.62,.091],[.74,.085],[.96,0]]);
      c.set('mouth', [[.15,0],[.3,.7],[.51,0]]);
      flick(c,-1,.31); flick(c,1,.61);
      c.pulse('tail', -.8, .16, .42, .9);
    }],
  ],
  think: [
    ['Count the exits', c => {
      c.set('lookX', [[.13,-.67],[.3,-.63],[.47,.74],[.64,.68],[.83,0]]);
      c.set('headTilt', [[.26,-.061],[.39,-.045],[.59,.072],[.78,.048]]);
      c.hold('tail', -.64);
    }],
    ['Hold up a second', c => {
      c.hold('leftWing', .37, .12, .32, .54, .8);
      c.hold('headTilt', -.093, .07, .29, .58, .91);
      c.pulse('lookY', .45, .16, .48, .85);
      flick(c,1,.6);
    }],
    ['Listen, then decide', c => {
      flick(c,-1,.18); flick(c,1,.47);
      c.pulse('headNod', 5, .32, .58, .84);
      c.set('tail', [[.15,.3],[.38,-.25],[.62,.4],[.92,0]]);
    }],
  ],
  curious: [
    ['The side-eye', c => {
      c.hold('lookX', -.93, .04, .16, .62, .78);
      c.hold('headTilt', .071, .18, .38, .67, .9);
      c.hold('bodyX', 12, .14, .3, .55, .85);
      c.pulse('tail', -.93);
      flick(c,-1,.28);
    }],
    ['A suspicious square', c => {
      c.hold('lookY', .77, .04, .15, .57, .84);
      c.set('headNod', [[.23,6],[.41,3],[.57,7],[.8,-3]]);
      tap(c,-1,.48,.28,.51,.69);
      c.set('tail', [[.28,-.52],[.57,.6],[.7,-.2],[.87,0]]);
    }],
    ['Who said that?', c => {
      doubleLook(c,.62);
      c.pulse('bodyX', 14, .35, .58, .94);
      c.hold('tail', .86, .27, .41, .68, .87);
      flick(c,1,.24);
    }],
  ],
  approve: [
    ['Fair enough', c => {
      c.set('headNod', [[.14,-3],[.42,7],[.63,2],[.77,4],[.9,0]]);
      c.set('tail', [[.16,.14],[.42,.65],[.58,-.28],[.83,.09]]);
      c.blink(.34,.42,.51);
    }],
    ['Quiet tap of approval', c => {
      tap(c,1,.43,.1,.34,.54);
      c.pulse('lookY', .5, .05, .19, .61);
      flick(c,1,.56);
    }],
    ['I see it now', c => {
      c.set('lookX', [[.12,.51],[.38,.47],[.56,0]]);
      c.set('headTilt', [[.24,.07],[.41,.076],[.69,-.035]]);
      c.hold('tail', .73, .27, .52, .66, .95);
    }],
  ],
  encourage: [
    ['Take a breath', c => {
      c.pulse('headNod', 3, .15, .53, .87);
      c.hold('tail', -.58, .07, .32, .59, .94);
      c.blink(.29,.43,.57);
    }],
    ['Still with you', c => {
      c.pulse('leftWing', .26, .14, .39, .83);
      c.hold('headTilt', -.049, .04, .32, .56, .88);
      c.pulse('tail', .32, .32, .58, .96);
    }],
    ['One more look', c => {
      c.hold('lookY', .38, .05, .2, .36, .59);
      c.set('headNod', [[.28,3],[.44,2],[.65,-3],[.91,0]]);
      c.set('tail', [[.26,-.34],[.47,.17],[.74,.34]]);
      flick(c,1,.58);
    }],
  ],
  talk: [
    ['Check the other side', c => {
      c.hold('lookX', -.47, .06, .18, .42, .63);
      c.pulse('headTilt', -.052, .14, .34, .69);
      flick(c,-1,.56);
    }],
    ['Right here', c => {
      c.pulse('rightWing', .26, .18, .42, .71);
      c.pulse('lookY', .47, .07, .26, .53);
      c.pulse('headNod', 4, .18, .46, .8);
    }],
    ['Hear me out', c => {
      c.set('headTilt', [[.24,.049],[.39,.032],[.65,-.058],[.89,0]]);
      c.set('tail', [[.21,.41],[.46,-.31],[.7,.33],[.92,0]]);
      flick(c,1,.23);
    }],
  ],
};

export const AYE_BRUH_REACTION_LABELS = Object.freeze(Object.fromEntries(
  Object.entries(reactions).map(([kind, takes]) => [kind, Object.freeze(takes.map(([name]) => name))])
));

export function performAyeBruhReaction(c, kind, take) {
  reactions[kind][take][1](c);
}

export function performAyeBruhPlay(c, take) {
  if (take === 0) {
    // Show the double take on a muted tap too. Playback replaces the
    // mouth track with the recording's envelope when sound is enabled.
    callMouth(c);
    c.set('lookY', [[.11,.51],[.22,-.61],[.34,-.4],[.45,0],[.54,-.83],[.67,-.71],[.81,0]]);
    c.set('headNod', [[.15,3],[.28,-5],[.41,1],[.55,-8],[.63,-7],[.79,4],[.91,0]]);
    c.set('headTilt', [[.19,-.052],[.32,-.015],[.56,.1],[.68,.087],[.88,-.026]]);
    c.set('lift', [[.14,3],[.28,-5],[.4,2],[.55,-10],[.69,-7],[.86,1]]);
    c.set('tail', [[.13,-.59],[.24,.56],[.38,-.4],[.54,.97],[.72,.81],[.93,0]]);
    bristle(c,.52);
  } else if (take === 1) {
    c.hold('lookY', -.45, .02, .13, .63, .86);
    c.hold('blink', 1, .18, .3, .64, .8);
    c.hold('headNod', -7, .1, .28, .67, .9);
    c.set('headTilt', [[.25,.093],[.49,-.08],[.66,.079],[.89,0]]);
    c.set('bodyX', [[.24,9],[.47,-8],[.65,7],[.91,0]]);
    c.pulse('tail', .66, .15, .61, .93);
  } else if (take === 2) {
    c.set('lookX', [[.09,.83],[.23,.62],[.37,-.73],[.47,-.47],[.58,.49],[.81,.39]]);
    c.set('lookY', [[.12,-.37],[.37,.26],[.61,.7],[.74,.61]]);
    c.set('headTilt', [[.18,.076],[.27,.057],[.46,-.083],[.72,.078],[.94,0]]);
    c.set('tail', [[.15,.52],[.26,-.43],[.39,.5],[.5,-.77],[.71,.91],[.93,0]]);
    tap(c,1,.82,.49,.63,.76);
    flick(c,1,.62);
  } else {
    c.pulse('lookY', .65, .06, .2, .57);
    c.set('headNod', [[.11,3],[.24,-6],[.43,2],[.55,5],[.78,-1]]);
    c.hold('headTilt', -.083, .12, .35, .49, .76);
    c.hold('tail', -.86, .09, .19, .53, .79);
    tap(c,-1,.73,.34,.51,.71);
    flick(c,-1,.29);
  }
}

// Quiet moments alternate eye-led attention with smaller ear and tail cues.
// Keep the first 32 recipes still at the shoulders for text-heavy views.
export const AYE_BRUH_IDLE_ACTIONS = {
  skeptical(c) {
    c.hold('lookX', -.69, .04, .18, .55, .74);
    c.hold('headTilt', .054, .14, .31, .6, .88);
  },
  glanceBack(c) {
    c.set('lookX', [[.15,.56],[.28,.46],[.43,0],[.6,.64],[.75,.54]]);
    c.set('headTilt', [[.29,.034],[.47,0],[.71,.058],[.87,.041]]);
  },
  chin(c) { c.hold('headNod', -4); c.pulse('lookY', -.59, .04, .21, .69); },
  low(c) { c.pulse('lookY', .64, .02, .23, .77); c.pulse('headNod', 4); },
  left(c) { flick(c,-1,.22); c.look(-.57); },
  right(c) { flick(c,1,.33); c.look(.56); },
  rustle(c) { flick(c,-1,.23); flick(c,1,.47); },
  listening(c) { c.hold('leftEar', .13); c.hold('rightEar', -.13); c.nod(-3); },
  settle(c) { c.blink(); c.nod(3); },
  tailUp(c) { c.hold('tail', .71, .03, .4, .56, .95); },
  tailDown(c) { c.hold('tail', -.78, .1, .29, .72, .87); },
  tick(c) { c.set('tail', [[.12,.47],[.23,-.48],[.4,.63],[.65,-.36],[.84,.19]]); },
  tap(c) { c.pulse('leftWing', .36, .16, .39, .57); c.pulse('lookY', .47); },
  hover(c) { c.hold('rightWing', .42, .08, .25, .61, .78); c.pulse('headTilt', .046); },
  follow(c) {
    c.set('lookX', [[.14,-.59],[.28,-.43],[.52,.58],[.76,.52]]);
    c.set('headTilt', [[.26,-.055],[.41,-.046],[.65,.052],[.81,.039]]);
  },
  sniff(c) {
    c.set('headNod', [[.15,2],[.33,-2],[.49,3],[.65,-3],[.83,1]]);
    c.pulse('lookY', .39);
  },
};

export function ayeBruhIdleRecipes(pair,scene,trio) {
  return [
    scene('A dubious glance', 'skeptical','tick'),
    pair('Was that a click?', 'rustle','glanceBack'),
    pair('Checking the ceiling', 'chin','listening'),
    scene('One paw on standby', 'hover','rustle'),
    pair('A tiny protest', 'left','tick'),
    trio('Another look at that square','low','settle','low'),
    scene('Survey the room in silence','tailDown','follow'),
    pair('The desk smells interesting','low','sniff'),
    scene('Not quite convinced','skeptical','listening'),
    pair('A bird goes past','follow','right'),
    scene('Heard you the first time','tailUp','left'),
    pair('Testing the surface','tap','glanceBack'),
    trio('Something on the floor','right','low','tap'),
    scene('Tail gives away the surprise','tick','settle'),
    pair('A strange little sound','listening','left'),
    scene('Watching the pointer','hover','follow'),
    pair('Sunbeam found','chin','settle'),
    pair('Checking behind you','right','glanceBack'),
    scene('A decision about tapping','tailUp','tap'),
    pair('A paw in midair','hover','low'),
    trio('A little too quiet','left','right','listening'),
    scene('Someone moved','tailDown','glanceBack'),
    pair('Nothing to see here','skeptical','settle'),
    trio('A snack bag?','rustle','sniff','chin'),
    scene('Not getting up','tailDown','settle'),
    pair('Too quick to catch','follow','tap'),
    scene('A familiar scent','tailUp','sniff'),
    pair('Mind the whiskers','sniff','skeptical'),
    trio('That light moved','chin','follow','right'),
    pair('Did the board creak?','tap','rustle'),
    scene('Trying to ignore it','listening','tick'),
    pair('One last check','glanceBack','settle'),
  ];
}

export const AYE_BRUH_BODY_IDLES = [
  ['Lean around the corner', c => {
    c.hold('bodyX', 14, .09, .31, .55, .89);
    c.hold('lookX', .72, .03, .18, .59, .76);
    c.pulse('headTilt', .061);
    c.pulse('tail', -.67, .12, .55, .85);
  }],
  ['Recover from a startle', c => {
    c.set('lift', [[.16,3],[.3,-8],[.43,-5],[.61,3],[.85,0]]);
    c.pulse('headNod', -4, .1, .29, .47);
    c.set('tail', [[.2,-.29],[.36,.84],[.55,-.42],[.79,.15]]);
    bristle(c,.31);
  }],
  ['Where did that go?', c => {
    c.set('bodyX', [[.2,-8],[.35,-7],[.59,12],[.86,3]]);
    c.set('lookX', [[.09,-.64],[.3,-.54],[.48,.75],[.69,.65]]);
    c.set('tilt', [[.23,-.014],[.34,-.011],[.63,.017]]);
    c.pulse('tail', .55);
  }],
  ['Paw patrol', c => {
    tap(c,-1,.44,.17,.41,.56);
    c.set('headNod', [[.16,3],[.38,4],[.57,-2],[.74,1]]);
    c.set('tail', [[.28,.68],[.54,-.5],[.68,.25],[.85,0]]);
    flick(c,1,.6);
  }],
  ['Stand a little taller', c => {
    c.hold('lift', -8);
    c.hold('lookY', -.48);
    c.hold('tail', .82);
    c.pulse('headTilt', .057, .27, .54, .84);
    flick(c,-1,.38);
  }],
  ['Rock onto the other paw', c => {
    c.set('bodyX', [[.19,9],[.43,0],[.56,-9],[.85,0]]);
    c.pulse('leftWing', .3,.09,.24,.4);
    c.pulse('rightWing', .37,.48,.62,.79);
    c.pulse('lookY', .41,.2,.57,.83);
    c.pulse('tail', -.55,.17,.53,.96);
  }],
  ['Thinking about a nap', c => {
    c.hold('lift', 4, .03, .23, .51, .76);
    c.hold('tilt', -.018);
    c.hold('tail', -.74);
    c.set('headNod', [[.35,4],[.49,3],[.61,-3],[.73,2]]);
    c.blink();
  }],
  ['The pointer escapes', c => {
    c.hold('bodyX', -11, .07,.31,.52,.79);
    c.hold('rightWing', .44, .13,.38,.47,.7);
    c.set('lookY', [[.12,.47],[.38,.45],[.57,-.64],[.74,-.59]]);
    c.set('headNod', [[.2,3],[.49,4],[.67,-4],[.83,-3]]);
    c.pulse('tail', .84, .21,.53,.94);
  }],
];

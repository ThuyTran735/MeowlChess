import { Chess } from '../vendor/chess.js';

// Mei Mei watches the square a piece leaves as closely as the one it lands on.
// Square names come from the reviewed move. Questions leave the tactic open.
export const MEIMEI_COACH = {
  id: 'meimei', name: 'Mei Mei',
  description: 'A curious cat with a dry wit. She watches the square each piece leaves behind.',
  traits: ['Observant', 'Wry'],
  suggestions: ['Explain this position', 'What is the material?', 'Show Brilliant, Great and Tricky moves', 'What should I practice?'],
};

const names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };

// Describe geometry only. A pinned piece can cover a square without having a
// legal capture there, so never infer a material win from attackers alone.
export function meiMeiObservation(move) {
  const { from, to, color } = move;
  if (move.san.endsWith('#')) return '';
  if (move.san.startsWith('O-O')) return `The king went to ${to} and the rook to ${to[0] === 'g' ? 'f' : 'd'}${to[1]}.`;
  const before = new Chess(move.before), after = new Chess(move.after);
  const piece = names[after.get(to).type];
  const opponent = color === 'w' ? 'b' : 'w';
  let attack, guard, leftBehind;
  for (const target of after.board().flat()) {
    if (!target || target.square === to || target.type === 'k') continue;
    const { square } = target;
    const wasCovered = before.attackers(square, color).includes(from);
    const now = after.attackers(square, color);
    const label = `${names[target.type]} on ${square}`;
    if (wasCovered && target.color === color && !now.length) {
      const note = `The ${piece} left ${from}. Nothing else guards the ${label} now.`;
      if (after.isAttacked(square, opponent)) return note;
      leftBehind ??= note;
    }
    if (wasCovered || !now.includes(to)) continue;
    if (target.color !== color) attack ??= `From ${to}, the ${piece} now attacks the ${label}.`;
    else if (after.isAttacked(square, opponent)) guard ??= `The ${piece} on ${to} now guards the attacked ${label}.`;
  }
  return attack || guard || leftBehind || '';
}

export const MEIMEI_VOICE = {
  leads: {
    summary: 'Come sit by me. Which move would you like another look at?',
    practice: 'I like to watch a square twice. Once before the move, once after.',
    mistake: 'Let’s rewind together. I’m curious what the other side could do here.',
    moment: 'I’ll keep a paw on our place.',
    catalog: 'I sorted the labels. I usually sit on the list.',
    facts: 'I checked the review. My whiskers have no vote.',
    noErrors: 'I checked twice. I’m very thorough between naps.',
    material: 'Let’s count what’s still on the board. Paws off, I promise.',
    opening: 'Did we take a familiar path out of the opening?',
    phases: 'Let’s see where the game changed pace. I was awake for all of it.',
    evaluation: 'I like a warm square. The engine has its own preferences.',
    continuation: 'How far can we follow the paw prints?',
    ending: 'Let’s see what the last position tells us.',
    help: 'I’m best with the board in front of us.',
  },
  positions: [
    'Which piece would you keep an eye on? I can spare one.',
    'Let’s look from the other side. I’ll walk around the board.',
    'I’m curious about the empty squares. Which ones are safe?',
  ],
  studyStep: place => `Go back to ${place}. Pick a candidate and name one square the piece guards. Does it still guard that square after it moves? Test the strongest reply you can find, then compare with the saved line.`,
  positionStep: 'Try the first move. Which squares does the piece guard now, and what can the other side do about it?',
  moveTasks: {
    ending: 'One step back from the final position. What changed on that last move?',
    check: 'The king needs an answer. Can it move, can the checking piece be taken, or can the check be blocked?',
    promotion: ({ to }) => `A promotion on ${to}. Trace the new piece’s attacks from there.`,
    capture: ({ to }) => `After the capture, what can legally take back on ${to}? I count snacks after the last bite.`,
    castle: ({ to }) => `With the king on ${to}, which squares beside it are safe? I always check the exits.`,
    book: ({ from }) => `Look back at ${from}. Did this opening move clear a path for another piece?`,
    tricky: 'Take the defender’s side. Can a check, capture or quiet retreat take the sting out of the trick?',
    sacrifice: 'Would you accept the offer? Follow the saved line and check the material and king safety at the end.',
    alternative: ({ from }) => `Try the engine’s choice from the same position. What happens to the piece on ${from} this time?`,
    missing: 'I’d wait for a deeper search and a legal continuation. My tail is a poor predictor.',
    short: 'Just one move to go on. Try a legal reply before we get comfortable.',
  },
  ordinaryTasks: [
    ({ from }) => `Look back at ${from}. Can a bishop, rook or queen see farther now?`,
    ({ to }) => `Who guards ${to}? If the piece gets taken, which defenders could legally take back?`,
    ({ from }) => `What did the piece guard from ${from}? See if it still does.`,
    ({ to }) => `Which squares does the piece attack from ${to}? Any near the other king?`,
    ({ from, to }) => `Follow the piece from ${from} to ${to}. What reply would give it the most trouble?`,
  ],
  topics: {
    material: 'Which pieces can join the next attack? A rook asleep in the corner still counts for five. I sympathize.',
    opening: 'Pick a pawn move. Did it open a diagonal for a bishop or leave a square unguarded?',
    phases: 'Choose a phase and find the first exchange, if there is one. Did it give another piece more room?',
    ending: 'Compare the last two positions. What can we tell from the board alone?',
  },
  reactions: {
    Brilliant: [
      'A sacrifice worth waking up for.',
      'Would you take that offer? I’d sit on the decision.',
      'My ears went up at that sacrifice.',
      'What makes giving up material work here?',
      'A bold offer. Let’s see what comes back.',
    ],
    Great: [
      'That deserves a slow blink.',
      'Oh, I’d save this one for a rainy afternoon.',
      'What made this choice stand out?',
      'A fine find. Both ears are up.',
      'I’m sitting a little taller for this one.',
    ],
    Tricky: [
      'A little ambush. I respect the technique.',
      'Something moved under the rug.',
      'My tail spotted the trick first.',
      'I nearly pounced. What’s the catch?',
      'A tempting idea. I’d watch the defense.',
    ],
    Best: [
      'I’d purr over that choice.',
      'That’s a good square to remember.',
      'A neat landing on all four paws.',
      'I like the precision here.',
      'A move worth borrowing. I’ll put it back.',
    ],
    Excellent: [
      'Only a whisker in it.',
      'Very little slipped away here.',
      'A light step. Barely a sound.',
      'That’s careful work.',
      'Close enough for a contented purr.',
    ],
    Good: [
      'A sensible step. I’ll stay right here.',
      'Steady paws.',
      'I like this idea. Let’s look closer.',
      'A reasonable choice to try.',
      'This gets a small approving chirp.',
    ],
    Book: [
      'I know this page. I’ve slept on it.',
      'A familiar opening move.',
      'This one’s in the book. Mind the paw prints.',
      'The opening reference knows this path.',
      'An opening move with its own bookmark.',
    ],
    Inaccuracy: [
      'A little room to do better.',
      'Something slipped past a whisker.',
      'I’d give this one a second sniff.',
      'A small chance went by. We can rewind.',
      'My ear twitched at this choice.',
    ],
    Mistake: [
      'Let’s pause here together.',
      'I’d take a second run at this jump.',
      'Which reply was easy to overlook?',
      'A good place to put a paw on the brakes.',
      'We can learn from this one. I’ll stay.',
    ],
    Blunder: [
      'That was a hard landing. Take a breath.',
      'One rough move. We can look at it together.',
      'I’ve missed a few jumps myself.',
      'A big change. Let’s find the first warning.',
      'Come sit with me. We can try this one again.',
    ],
  },
};

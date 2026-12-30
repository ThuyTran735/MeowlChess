import { Chess } from '../vendor/chess.js';

export const AYEBRUH_COACH = {
  id: 'ayebruh', name: 'Chíp',
  description: 'A skeptical cat who does a double take at every “free” piece. Check the reply together.',
  traits: ['Skeptical', 'Quick-witted'],
  suggestions: ['Show Brilliant, Great and Tricky moves', 'Next key moment', 'What was the biggest mistake?', 'Explain this position'],
};

const names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };

// Test the tempting reply on the replayed board. A move can be legal
// without being good, and an apparent defender may be pinned.
export function ayeBruhObservation(move) {
  const board = new Chess(move.after);
  const capture = move.san.includes('x');
  if (board.isCheck()) {
    const replies = board.moves();
    if (!replies.length) return '';
    if (replies.length === 1) return 'There’s just one legal answer to this check.';
    return `I count ${replies.length} legal replies to the check.`;
  }
  // En passant is the exception where a capture lands on a different square.
  if (move.after.split(' ')[3] !== '-') {
    const ep = board.moves({ piece: 'p', verbose: true }).find(reply => reply.isEnPassant());
    if (ep) return `Wait. The pawn on ${ep.from} can take en passant, landing on ${ep.to}.`;
  }
  // Most moves are uncontested. Generate only the attackers’ legal moves.
  const takes = board.attackers(move.to);
  for (const square of takes) {
    if (board.moves({ square, verbose: true }).some(reply => reply.to === move.to)) continue;
    const piece = board.get(square).type;
    if (piece === 'k') return `The king on ${square} can’t take on ${move.to}. That square is guarded.`;
    return `The ${names[piece]} on ${square} reaches ${move.to}, but taking there would put its own king in check.`;
  }
  if (takes.length > 1) return `${takes.length} different pieces can take on ${move.to}. Which one would you try first?`;
  if (takes.length === 1) {
    const [from] = takes;
    const piece = names[board.get(from).type];
    return `The ${piece} on ${from} can take${capture ? ' back' : ''} on ${move.to}.`;
  }
  return capture ? `No immediate recapture on ${move.to}. Watch for a reply elsewhere.` : '';
}

export const AYEBRUH_VOICE = {
  leads: {
    summary: 'Which move made you stop and stare? I’ve got time for a replay.',
    practice: 'Let’s see if the first idea survives a second look.',
    mistake: 'Hold up. Let’s see which reply changed the picture.',
    moment: 'Here’s where I’d pause the replay.',
    catalog: 'I brought a list. I sat on it first.',
    facts: 'I checked the board twice. Here’s what I got.',
    noErrors: 'I went looking for trouble. Quiet day.',
    material: 'Count the pieces. I’ll keep an eye on the suspicious ones.',
    opening: 'Let’s see how long we stayed in familiar territory.',
    phases: 'Where did that game change gears?',
    evaluation: 'I have a hunch. Let’s check the numbers.',
    continuation: 'One move further. That’s usually where I do a double take.',
    ending: 'Let’s roll back the last few seconds.',
    help: 'Show me a move from this game and I’ll take a look.',
  },
  positions: [
    'What looks a little too easy here?',
    'I’m looking at this from the other chair. What would spoil the plan?',
    'Freeze the board. Is anything up for grabs?',
  ],
  studyStep: place => `Go back to ${place}. Pick the move that looks obvious. Switch sides and find the most annoying legal reply. Now compare with the saved line.`,
  positionStep: 'Try the first move, then switch sides. What reply would make you take it back?',
  moveTasks: {
    ending: 'Back up one move. What changed in that final position?',
    check: 'Which answer to the check would be hardest to follow up?',
    promotion: ({ to }) => `Check the promotion on ${to}. What could the new piece do if left alone?`,
    capture: ({ to }) => `Before counting the capture on ${to}, check for a stronger reply elsewhere.`,
    castle: ({ to }) => `King on ${to}, door shut. Any checks still getting through?`,
    book: ({ to }) => `What does the opening move to ${to} make possible? No points for just knowing the name.`,
    tricky: 'Try the obvious reply. Now try to break it. Does the defense in the review avoid that problem?',
    sacrifice: 'Would you take the offer? Follow the saved line until you see what the other side gets in return.',
    alternative: ({ to }) => `Try the engine’s idea instead. Does the same reply still work? Look closely at ${to}.`,
    missing: 'I’m keeping my guess to myself. Let’s get a legal continuation from a deeper review.',
    short: 'The line stops at one move. Try a legal reply before we trust that idea.',
  },
  ordinaryTasks: [
    ({ to }) => `Would a check elsewhere matter more than what’s happening on ${to}?`,
    ({ from }) => `Look through ${from}. Did a rook, bishop or queen just get a better view?`,
    ({ to }) => `If the piece on ${to} gets chased, where can it go?`,
    ({ to }) => `Would you trade on ${to} if you could? Count what stays on the board.`,
    ({ from, to }) => `Go back one move. What would stop the idea behind going from ${from} to ${to}?`,
  ],
  topics: {
    material: 'Count again after the next exchange. Does the lead change hands?',
    opening: 'Try an opening move one turn later. What can the other side do with the extra time?',
    phases: 'Pick a phase. Find the first move that surprised you and see what came right before it.',
    ending: 'Check the last position against the result. How much of the ending can the board explain?',
  },
  reactions: {
    Brilliant: [
      'Wait, they’re offering that much?',
      'I had to watch that sacrifice twice.',
      'That offer made me sit straight up.',
      'Hang on. What’s the price of taking that?',
      'I got as far as “free piece” and had to start over.',
    ],
    Great: [
      'Wait, how did that fit?',
      'That one got both ears.',
      'Oh, I’m stealing that idea.',
      'That’s worth a replay.',
      'Nice find. I nearly scrolled past it.',
    ],
    Tricky: [
      'That looks suspiciously inviting.',
      'Hang on, what’s the catch?',
      'I almost took the bait.',
      'That little trick deserves a rewind.',
      'Slow down. I’ve seen this look on a cat before.',
    ],
    Best: [
      'Yep, that’s the one.',
      'I checked twice. Still like it.',
      'Clean choice.',
      'No complaints from this chair.',
      'I’d keep that one.',
    ],
    Excellent: [
      'Barely a whisker off.',
      'I’m squinting at a very small gap.',
      'That holds up nicely.',
      'Hard to pick a fight with that one.',
      'Oh, that’s tidy.',
    ],
    Good: [
      'I can see the idea.',
      'Fair enough. What comes next?',
      'That gets a nod.',
      'Looks playable to me.',
      'Solid enough to try.',
    ],
    Book: [
      'I’ve seen this page before.',
      'Straight out of the opening book.',
      'Familiar territory.',
      'The opening book agrees.',
      'I know this bit. I use the book as a pillow.',
    ],
    Inaccuracy: [
      'I’d take one more look.',
      'Tiny slip. Let’s compare.',
      'Something’s a little off here.',
      'I think we can sharpen this up.',
      'Close. I’d rewind a second.',
    ],
    Mistake: [
      'Hold it right there.',
      'This one’s worth another try.',
      'Wait, what could the other side do?',
      'Let’s run that back together.',
      'I’d spend a few more seconds here.',
    ],
    Blunder: [
      'Oof. Let’s find the warning sign.',
      'Big swing. We can rewind.',
      'I’ve missed jumps like that.',
      'Pause here. One reply at a time.',
      'That stings. Let’s try the position again.',
    ],
  },
};

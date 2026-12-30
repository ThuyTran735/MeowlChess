import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/vendor/chess.js';
import { classifyTricky } from '../extension/lib/tricky.js';

const score = (cp, bestMove) => ({ cp, mate: null, depth: 12, bestMove, pv: [bestMove] });
const whiteFork = '6k1/pp3ppp/2n1n3/8/3P4/2N1B3/PP3PPP/6K1 w - - 0 1';
const gift = 'r1bq1rk1/pppnbppp/4p3/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQ - 0 1';
const scholar = 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3';
function classify(fen, san, best, reply, options = {}) {
  const played = new Chess(fen).move(san);
  const sign = played.color === 'w' ? 1 : -1;
  const cp = options.baseLabel === 'Inaccuracy' ? -20 : 10;
  // Keep negative tactical fixtures honest: verify both engine choices are legal.
  new Chess(played.before).move(best);
  new Chess(played.after).move(reply);
  return classifyTricky(played, score(40 * sign, best), score(cp * sign, reply), { baseLabel: 'Good', ...options });
}

test('single-line reviews can identify a new two-piece fork from either side', () => {
  assert.deepEqual(classify(whiteFork, 'd5', 'a2a3', 'c6e7'),
    { kind: 'fork', targets: ['c6', 'e6'], replySan: 'Ne7' });
  assert.deepEqual(classify('6k1/pp3ppp/2n1b3/3p4/8/2N1N3/PP3PPP/6K1 b - - 0 1', 'd4', 'a7a6', 'c3e2', { baseLabel: 'Inaccuracy' }),
    { kind: 'fork', targets: ['c3', 'e3'], replySan: 'Ne2' });
});

test('a newly threatened mate has a legal continuation and a real defense', () => {
  assert.deepEqual(classify(scholar, 'Qh5', 'g1f3', 'g7g6'), { kind: 'mate-threat', threatSan: 'Qxf7#', replySan: 'g6' });
  assert.equal(classify(scholar, 'Qh5', 'g1f3', 'a7a6'), null, 'a6 permits mate, contradicting the reported nonmate score');
});

test('sacrifices include declined offers and a rook exchange, excluding even trades and unrelated material', () => {
  assert.deepEqual(classify(gift, 'Bxh7+', 'e1g1', 'g8h8'), { kind: 'sacrifice', targets: ['h7'], replySan: 'Kh8' });
  assert.deepEqual(classify('5k2/8/8/8/3p4/2b5/2R5/K7 w - - 0 1', 'Rxc3', 'a1b1', 'd4c3', { rating: 2400 }),
    { kind: 'sacrifice', targets: ['c3'], replySan: 'dxc3' });
  assert.equal(classify('7k/8/8/8/3p4/2r5/2R5/K7 w - - 0 1', 'Rxc3', 'a1b1', 'd4c3'), null);
  assert.equal(classify('6k1/8/p7/1B6/8/8/8/4K1N1 w - - 0 1', 'Nf3', 'e1e2', 'a6b5'), null);
});

test('the played move cannot repeat the tactical motif of the engine choice', () => {
  assert.equal(classify('6k1/pp3ppp/n1n1n3/8/1P1P4/8/PP3PPP/6K1 w - - 0 1', 'd5', 'b4b5', 'c6e7'), null);
  assert.equal(classify(scholar, 'Qh5', 'd1f3', 'g7g6'), null);
  assert.equal(classify(gift, 'Bxh7+', 'f3g5', 'g8h8'), null);
  assert.equal(classify(whiteFork, 'd5', 'd4d5', 'c6e7'), null);
});

test('trivial recaptures, retreats, quiet positions and pinned pseudo-forks are excluded', () => {
  const game = new Chess('5k2/8/8/1n6/3p4/2B5/2R5/K7 b - - 0 1');
  const previousMove = game.move('Nxc3');
  assert.equal(classify(game.fen(), 'Rxc3', 'a1b2', 'd4c3', { previousMove }), null);
  assert.equal(classify('6k1/pp3ppp/8/4N3/8/r3r3/PP3PPP/6K1 w - - 0 1', 'Nc4', 'h2h3', 'a3b3'), null);
  assert.equal(classify('3r2k1/pp3ppp/2n1n3/8/3P4/8/PP3PPP/3K4 w - - 0 1', 'd5', 'd1e1', 'c6e7'), null);
  assert.equal(classify(new Chess().fen(), 'e4', 'd2d4', 'e7e5', { rating: 400 }), null);
});

test('player rating changes how unusual an idea must be without excluding advanced players', () => {
  const gambit = rating => classify('6k1/pp3ppp/2n1p3/8/3P4/8/PP3PPP/6K1 w - - 0 1', 'd5', 'a2a3', 'e6d5', { rating });
  assert.equal(gambit(1199)?.kind, 'sacrifice');
  for (const rating of [1200, undefined, null, 0, NaN, Infinity, 4001, '900']) assert.equal(gambit(rating), null);
  assert.equal(classify(whiteFork, 'd5', 'a2a3', 'c6e7', { rating: 1799 })?.kind, 'fork');
  assert.equal(classify(whiteFork, 'd5', 'a2a3', 'c6e7', { rating: 1800 }), null);
  assert.equal(classify(scholar, 'Qh5', 'g1f3', 'g7g6', { rating: 1900 }), null);
  assert.equal(classify(gift, 'Bxh7+', 'e1g1', 'g8h8', { rating: 2199 })?.kind, 'sacrifice');
  assert.equal(classify(gift, 'Bxh7+', 'e1g1', 'g8h8', { rating: 2200 }), null);
  assert.deepEqual(classify('6k1/pp3ppp/3q4/r3r3/8/4N3/PP3PPP/6K1 w - - 0 1', 'Nc4', 'a2a3', 'a5b5', { rating: 2600 }),
    { kind: 'fork', targets: ['d6', 'a5', 'e5'], replySan: 'Rab5' });
});

test('en passant pawn offers use the capturing pawn’s landing square to check for a recapture', () => {
  const fen = '6k1/pp3ppp/8/2n5/4p3/8/PP1P1PPP/6K1 w - - 0 1';
  const offer = (position, rating) => classify(position, 'd4', 'a2a3', 'e4d3', { rating });
  assert.deepEqual(offer(fen, 1199), { kind: 'sacrifice', targets: ['d4'], replySan: 'exd3' });
  assert.equal(offer(fen, 1200), null);
  assert.equal(offer(fen.replace('PP1P1PPP', 'PPPP1PPP'), 1199), null, 'c2 can recapture on d3');
});

test('an unusually narrow defense requires coherent legal alternative scores in the defender’s direction', () => {
  const move = new Chess(whiteFork).move('d5');
  const before = score(40, 'a2a3'), after = score(10, 'c6e7');
  const compare = candidate => classifyTricky(move, before, { ...after, candidates: [{ ...after, rank: 1 }, candidate] }, { baseLabel: 'Good', rating: 2250 });
  const worse = { ...score(130, 'e6f8'), rank: 2 };
  assert.equal(compare(worse)?.kind, 'fork');
  for (const candidate of [{ ...worse, cp: -130 }, { ...worse, depth: 9 }, { ...worse, upperbound: true },
    { ...score(130, 'e6e1'), rank: 2 }, { ...worse, cp: 100 }]) assert.equal(compare(candidate), null);
});

test('other grades, unresolved engine evidence and invalid positions cannot be decorated', () => {
  const move = new Chess(whiteFork).move('d5'), before = score(40, 'a2a3'), after = score(10, 'c6e7');
  for (const baseLabel of ['Great', 'Brilliant', 'Best', 'Excellent', 'Book', 'Mistake', 'Blunder', undefined]) {
    assert.equal(classifyTricky(move, before, after, { baseLabel }), null);
  }
  for (const invalid of [{ depth: 2 }, { cp: NaN }, { mate: 5 }, { upperbound: true }, { bestMove: null },
    { bestMove: 'd5d6', pv: ['d5d6'] }, { pv: ['c6d4'] }, { bestMove: 'c6e7q', pv: ['c6e7q'] }]) {
    assert.equal(classifyTricky(move, before, { ...after, ...invalid }, { baseLabel: 'Good' }), null);
  }
  for (const wrong of [{ after: move.before }, { before: 'invalid' }, { color: 'b' }]) {
    assert.equal(classifyTricky({ ...move, ...wrong }, before, after, { baseLabel: 'Good' }), null);
  }
});

test('overwhelming advantages or deficits cannot disguise material losses as Tricky', () => {
  const move = new Chess(gift).move('Bxh7+');
  for (const [before, after] of [[920, 760], [-760, -920]]) {
    assert.equal(classifyTricky(move, score(before, 'e1g1'), score(after, 'g8h8'), { baseLabel: 'Good' }), null);
  }
});

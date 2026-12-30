import { Chess } from '../vendor/chess.js';
import { sacrificeOffer } from './move-highlights.js';

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: Infinity };
const UCI = /^[a-h][1-8][a-h][1-8][qrbn]?$/;

function exact(score) {
  return Number.isFinite(score?.cp) && score.mate == null && Number.isInteger(score.depth) && score.depth >= 6
    && !score.bound && !score.lowerbound && !score.upperbound && UCI.test(score.bestMove)
    && (score.pv == null || Array.isArray(score.pv) && score.pv[0] === score.bestMove);
}

function play(board, uci) {
  const move = board.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  if (move.lan !== uci) throw new Error('Invalid engine move');
  return move;
}

// A partial or out-of-order MultiPV report cannot establish that the defense
// was narrow. Other tactical evidence works on single-line engines too.
function narrowDefense(board, after) {
  if (!Array.isArray(after.candidates)) return false;
  const [first, second] = after.candidates;
  if (!exact(first) || !exact(second) || first.rank !== 1 || second.rank !== 2
    || first.depth !== after.depth || second.depth !== after.depth || first.cp !== after.cp
    || first.bestMove !== after.bestMove || first.bestMove === second.bestMove
    || (first.cp - second.cp) * (board.turn() === 'w' ? 1 : -1) < 100) return false;
  try { play(new Chess(board.fen()), second.bestMove); return true; }
  catch { return false; }
}

// Count profitable attacks on pieces, not merely two defended squares. Removing
// the attacker exposes absolute pins even when the move itself gives check.
function attacks(move, board) {
  if (move.piece === 'k') return [];
  const targets = board.board().flat().filter(piece => piece?.color === board.turn() && piece.type !== 'p'
    && (VALUE[piece.type] > VALUE[move.promotion || move.piece] || !board.isAttacked(piece.square, piece.color))
    && board.attackers(piece.square, move.color).includes(move.to));
  if (!targets.length) return [];
  const unblocked = new Chess(move.after);
  unblocked.remove(move.to);
  const king = unblocked.findPiece({ color: move.color, type: 'k' })[0];
  if (!king || unblocked.isAttacked(king, board.turn())) return [];
  const prior = new Chess(move.before);
  // Sliding along the same line without creating an attack is not a new fork.
  if (targets.every(piece => prior.attackers(piece.square, move.color).includes(move.from))) return [];
  return targets.map(piece => piece.square);
}

function offer(move, board, targets, allowPawn) {
  if (move.piece === 'p') {
    if (!allowPawn || move.captured || !targets.length) return null;
    // An en passant reply captures the just-advanced pawn on a different square.
    const exposed = board.moves({ verbose: true }).some(reply => reply.captured === 'p'
      && (reply.to === move.to || reply.isEnPassant())
      && !new Chess(reply.after).isAttacked(reply.to, move.color));
    return exposed ? { square: move.to, investment: 1 } : null;
  }
  if (move.piece === 'k' || !board.isAttacked(move.to, board.turn())) return null;
  // Only attribute a newly offered piece to this move. A pre-existing loose
  // piece elsewhere on the board must not turn a quiet move into a sacrifice.
  const offered = sacrificeOffer(move);
  return offered?.square === move.to ? offered : null;
}

function mateThreat(move, board, defense) {
  if (board.isCheck() || board.isGameOver()) return null;
  // A null turn identifies a *candidate* only. Require a real legal reply
  // allowing this same mate and verify that the engine's reply avoids mate.
  const probe = new Chess(move.after);
  probe.setTurn(move.color);
  const san = probe.moves().find(value => value.endsWith('#'));
  if (!san || new Chess(move.before).moves().some(value => value.endsWith('#'))) return null;
  if (defense && new Chess(defense.after).moves().some(value => value.endsWith('#'))) return null;
  const threat = probe.move(san);
  const replies = board.moves({ verbose: true });
  for (const reply of replies) {
    if (reply.lan === defense?.lan) continue;
    const line = new Chess(reply.after);
    if (line.isGameOver()) continue;
    if (line.moves({ square: threat.from, verbose: true }).some(next => next.lan === threat.lan && next.san.endsWith('#'))) return threat;
  }
  return null;
}

/** Local estimate of surprising tactical pressure. The original score and
 * engine search are left intact. Rating bands are proxies for familiarity,
 * not a prediction derived from player-frequency data. */
export function classifyTricky(move, before, after, { baseLabel, previousMove, rating } = {}) {
  if (!['Good', 'Inaccuracy'].includes(baseLabel) || !move?.before || !move.after
    || !exact(before) || !exact(after) || move.promotion) return null;
  // Near either end of the score curve even a gratuitous material loss can
  // cost only a few percentage points. Don't reward it as a practical tactic.
  if (Math.abs(before.cp) >= 800 || Math.abs(after.cp) >= 800) return null;
  try {
    const board = new Chess(move.before);
    if (board.isGameOver() || board.turn() !== move.color) return null;
    const played = board.move({ from: move.from, to: move.to });
    if (played.after !== move.after || played.lan === before.bestMove || board.isGameOver()
      || (played.to[1] - played.from[1]) * (played.color === 'w' ? 1 : -1) < 0
      || (played.captured && previousMove?.captured && previousMove.to === played.to)) return null;
    const alternate = new Chess(played.before);
    const best = play(alternate, before.bestMove);
    const defense = play(new Chess(played.after), after.bestMove);
    const replySan = defense.san;
    const elo = Number.isInteger(rating) && rating >= 100 && rating <= 4000 ? rating : 1500;
    const targets = attacks(played, board);
    const mate = mateThreat(played, board, defense);
    const offered = offer(played, board, targets, elo < 1200);
    if (targets.length < 2 && !mate && !offered) return null;

    // Require an original tactical idea, even when the engine's move uses
    // different squares or a different piece to create the same kind of threat.
    const bestTargets = attacks(best, alternate);
    if ((targets.length >= 2 && bestTargets.length >= 2)
      || (mate && mateThreat(best, alternate))
      || (offered && offer(best, alternate, bestTargets, true))) return null;

    const narrow = elo >= 1800 && narrowDefense(board, after);
    if (mate && (elo < 1800 || mate.from !== played.to || offered || narrow)) {
      return { kind: 'mate-threat', threatSan: mate.san, replySan };
    }
    if (targets.length >= 2 && (elo < 1800 || targets.length > 2 || offered || narrow)) {
      return { kind: 'fork', targets, replySan };
    }
    if (offered && (elo < 2200 || offered.investment >= 3 || VALUE[played.piece] >= 5 || narrow)) {
      return { kind: 'sacrifice', targets: [offered.square], replySan };
    }
    return null;
  } catch { return null; } // Invalid FEN, game history or engine choice.
}

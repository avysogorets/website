// Fast value search for PreferAnswer: the number of further tricks the declarer takes under optimal
// play by everyone, from a serialized game state (same format and move generator as solver.js).
// Alpha-beta with a bounds transposition table; the two whisters play as a team.
import { get_options } from './utils.js';
import { MISERE } from '../globals.js';

export class ValueSolver {
    constructor() {
        this.tt = new Map(); // game_str -> [lower, upper] bound on declarer's future tricks
        this.nodes = 0;
    }

    /** Exact declarer future tricks from `game_str`. */
    value(game_str) {
        const remaining = this._tricksLeft(game_str);
        return this._search(game_str, 0, remaining);
    }

    /** For each legal move: [child_game_str, declarer tricks gained now + after]. */
    moveValues(game_str) {
        const { new_game_strs, new_game_ress } = get_options(game_str);
        return new_game_strs.map((s, i) => [s, new_game_ress[i][0] + this.value(s)]);
    }

    _tricksLeft(s) {
        // every remaining card (in hands or already in the current trick) belongs to one of the remaining tricks
        return Math.round(s.split('.')[0].replace(/ /g, '').length / 3);
    }

    _search(s, alpha, beta) {
        this.nodes++;
        if (s.length <= 9) return 0;
        let lo = 0, hi = this._tricksLeft(s);
        const e = this.tt.get(s);
        if (e) { lo = Math.max(lo, e[0]); hi = Math.min(hi, e[1]); }
        if (lo >= beta) return lo;
        if (hi <= alpha) return hi;
        if (lo === hi) return lo;
        alpha = Math.max(alpha, lo); beta = Math.min(beta, hi);
        const parts = s.split('.');
        const turn = parts[1], type = parts[2];
        // declarer maximises his tricks in a normal game, minimises them in misère
        const maximize = (turn === '0') !== (type === `${MISERE}`);
        const { new_game_strs: kids, new_game_ress: gains } = get_options(s);
        const a0 = alpha, b0 = beta;
        let best = maximize ? -1 : Infinity;
        for (let i = 0; i < kids.length; i++) {
            const g = gains[i][0];
            const v = g + this._search(kids[i], alpha - g, beta - g);
            if (maximize) {
                if (v > best) best = v;
                if (best > alpha) alpha = best;
            } else {
                if (v < best) best = v;
                if (best < beta) beta = best;
            }
            if (alpha >= beta) break;
        }
        // store as bounds relative to the window we searched with
        const prev = this.tt.get(s) || [0, Infinity];
        if (best <= a0) this.tt.set(s, [prev[0], Math.min(prev[1], best)]);
        else if (best >= b0) this.tt.set(s, [Math.max(prev[0], best), prev[1]]);
        else this.tt.set(s, [best, best]);
        return best;
    }
}

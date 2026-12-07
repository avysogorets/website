// On-demand replacement for solver.js's full table, built on the alpha-beta ValueSolver.
// table.vector(game_str) returns the same [declarer, player 1, player 2] future-trick vector
// that solver.js stores in dp[game_str], but computes it only when asked:
//   - the declarer's tricks come from an exact alpha-beta search (one cache kept for the whole session);
//   - the split between the other two players follows the same principal line solver.js picks
//     (among equally good moves, the last one in move order).
import { get_options } from './utils.js';
import { ValueSolver } from './value.js';
import { MISERE } from '../globals.js';

export class LazyTable {
    constructor() {
        this.solver = new ValueSolver();
        this.vectors = new Map();
    }

    vector(game_str) {
        if (game_str.length <= 9) return [0, 0, 0];
        const known = this.vectors.get(game_str);
        if (known) return known;
        const { new_game_strs: kids, new_game_ress: gains } = get_options(game_str);
        const parts = game_str.split('.');
        // the declarer maximises his tricks in a normal game; in misère the defenders do
        const maximize = (parts[1] === '0') !== (parts[2] === `${MISERE}`);
        let best = -Infinity, pick = 0;
        for (let i = 0; i < kids.length; i++) {
            const v = gains[i][0] + this.solver.value(kids[i]);
            const objective = maximize ? v : -v;
            if (objective >= best) { best = objective; pick = i; } // ties: the last best move, as in solver.js
        }
        const rest = this.vector(kids[pick]);
        const vec = [0, 1, 2].map((p) => gains[pick][p] + rest[p]);
        this.vectors.set(game_str, vec);
        return vec;
    }

    /** Solve the starting position and every first move, so play can begin without waiting. */
    warm(root) {
        this.vector(root);
        get_options(root).new_game_strs.forEach((s) => this.vector(s));
        return this;
    }

    /** Everything computed so far, in a form a worker can post back (Maps survive structured cloning). */
    snapshot() { return { tt: this.solver.tt, vectors: this.vectors }; }

    static fromSnapshot({ tt, vectors }) {
        const table = new LazyTable();
        table.solver.tt = tt;
        table.vectors = vectors;
        return table;
    }

    /** An object usable exactly like solver.js's dp table: table[game_str] -> vector. */
    asTable() {
        return new Proxy({}, {
            get: (_, key) => (typeof key === 'string' && key.includes('.') ? this.vector(key) : undefined),
        });
    }

    get size() { return this.solver.tt.size; }
}

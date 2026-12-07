// node research/preferans/test_lazy_table.mjs [deals]
// The on-demand alpha-beta table (backend/lazy-table.js) must return exactly the vectors of
// PreferAnswer's exhaustive table — all three players' projected tricks — at every position a
// walkthrough can reach: along optimal and random lines, for the position and every move from it.
import { get_options } from "../../blog/preferans/js/backend/utils.js";
import { LazyTable } from "../../blog/preferans/js/backend/lazy-table.js";
import * as G from "../../blog/preferans/js/globals.js";

// exhaustive table, same recursion and tie-break as backend/solver.js
function solve(root){const dp={};const rec=(s)=>{if(s.length<=9){dp[s]=[0,0,0];return;}const{new_game_strs:ns,new_game_ress:rs}=get_options(s);const[,turn,type]=s.split(".");let best=-Infinity;for(let i=0;i<ns.length;i++){if(!(ns[i] in dp))rec(ns[i]);const r=rs[i].map((v,k)=>v+dp[ns[i]][k]);const maxi=(turn=="0"&&type==`${G.PLAY}`)||(turn!="0"&&type==`${G.MISERE}`);const obj=maxi?r[0]:-r[0];if(best<=obj){best=obj;dp[s]=r;}}};rec(root);return dp;}
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function deal(seed){const r=rng(seed);const c=[...Array(32).keys()];for(let i=31;i>0;i--){const j=Math.floor(r()*(i+1));[c[i],c[j]]=[c[j],c[i]];}const o=new Array(32).fill(null);c.slice(0,30).forEach((x,k)=>o[x]=String(Math.floor(k/10)));return [0,1,2,3].map(s=>o.slice(8*s,8*s+8).filter(v=>v!==null).join("")).join(" ");}

const N = +(process.argv[2] || 24);
let checked = 0, bad = 0;
const same = (a, b) => a.length === 3 && a.every((x, i) => x === b[i]);
for (let s = 1; s <= N; s++) {
  const type = s % 3 === 0 ? G.MISERE : G.PLAY, tr = s % 3 === 0 ? G.NO_TRUMP_ID : (s % 3 === 1 ? 0 : G.NO_TRUMP_ID);
  const root = `${deal(s)}.${s % 3}.${type}.${tr}`;
  const dp = solve(root);
  for (const policy of ["optimal", "random"]) {
    const table = new LazyTable(); // one table per walkthrough, as on the page
    const r = rng(1000 + s);
    let pos = root;
    while (pos.length > 9) {
      const { new_game_strs: ns } = get_options(pos);
      for (const p of [pos, ...ns]) {
        checked++;
        if (!same(table.vector(p), dp[p])) { bad++; if (bad <= 5) console.log("MISMATCH", p, table.vector(p), dp[p]); }
      }
      if (policy === "random") pos = ns[Math.floor(r() * ns.length)];
      else { // follow the exhaustive table's own line
        const [, turn, t] = pos.split("."); const { new_game_ress: rs } = get_options(pos);
        const maxi = (turn == "0") !== (t == `${G.MISERE}`);
        let best = -Infinity, k = 0;
        ns.forEach((c, i) => { const v = rs[i][0] + dp[c][0]; const o = maxi ? v : -v; if (o >= best) { best = o; k = i; } });
        pos = ns[k];
      }
    }
  }
}
console.log(`${N} deals, ${checked} positions checked (optimal and random walkthroughs): ${bad} mismatches`);
if (bad) process.exit(1);

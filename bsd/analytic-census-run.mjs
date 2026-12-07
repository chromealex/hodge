import {readFileSync} from "node:fs";
import {batch,selftest,overlap} from "./analytic-census.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
selftest();
const s20=read("./stage20.json"),s19=read("./stage19.json"),s5=read("./stage05.json");
const saved=read("./stage21.json");
const known=new Map(s20.rows.map(r=>[r.n,r]));
const expected=s20.rows.filter(r=>r.rank===2).length,seen=new Set(),pending=[];
for(const r of s19.rows.filter(r=>r.positive)){
 if(seen.has(r.n)||known.get(r.n)?.rank!==2)throw Error("invalid previous certificate");
 seen.add(r.n);
}
for(const block of saved.batches){
 const result=batch(s20,s19,s5,block.summary.minN,block.summary.maxN);
 if(JSON.stringify(result)!==JSON.stringify(block))throw Error("batch replay mismatch");
 for(const r of result.rows){
  const p=known.get(r.n);
  if(p?.rank!==2)throw Error("rank witness missing");
  const c=certificate(r.n,p.points);
  if(c.lower!==2||c.upper!==2)throw Error("algebraic rank mismatch");
  if(r.positive){if(seen.has(r.n))throw Error("duplicate certificate");seen.add(r.n)}
  else pending.push(r.n)
 }
}
if(seen.size!==saved.summary.certifiedEqualRanks||expected!==saved.summary.algebraicRankTwo||JSON.stringify(pending)!==JSON.stringify(saved.summary.unresolvedAnalyticIntervals))throw Error("summary mismatch");
console.log(JSON.stringify({...saved.summary,tests:"PASS"},null,2));

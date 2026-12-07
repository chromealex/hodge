import {readFileSync} from "node:fs";
import {pairing,test} from "./cassels.mjs";
import {monsky} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
test();
const s2=read("./stage02.json"),s7=read("./stage07.json"),saved=read("./stage09.json");
const ns=[...s2.selmerTwoRankZero,...s2.selmerTwoCentralZero].sort((a,b)=>a-b);
const rows=ns.map(n=>{try{return pairing(n,monsky(n).upper)}catch(e){return {n,unresolved:e.message}}});
const good=rows.filter(r=>!r.unresolved);
for(const r of good){
  const k=s7.rows.find(x=>x.n===r.n);
  if(k&&r.pairingRank!==(k.nondegenerate?2:0))throw Error("special criterion mismatch "+r.n);
  if(s2.selmerTwoCentralZero.includes(r.n)&&r.upper!==2)throw Error("rank witness conflict "+r.n);
}
if(JSON.stringify(rows)!==JSON.stringify(saved.rows))throw Error("certificate replay mismatch");
console.log(JSON.stringify({...saved.summary,tests:"PASS"},null,2));

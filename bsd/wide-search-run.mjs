import {readFileSync} from "node:fs";
import {census,rankOf,selftest} from "./wide-search.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
selftest();
const saved=read("./stage18.json");
const r=process.argv.includes("--recompute")?census(read("./stage06.json"),read("./stage03.json"),read("./stage04.json")):saved;
if(JSON.stringify(r)!==JSON.stringify(saved))throw Error("wide census replay mismatch");
if(JSON.stringify(r.rows.map(x=>x.n))!==JSON.stringify(read("./stage06.json").selmerTwoCentralZero))throw Error("candidate coverage");
for(const x of r.rows){
 const c=certificate(x.n,x.points);
 if(c.lower!==x.rank||c.upper!==2||rankOf(x.n,x.points)!==x.rank)throw Error("rank certificate mismatch "+x.n);
}
console.log(JSON.stringify({...r.summary,tests:"PASS",recomputed:process.argv.includes("--recompute")},null,2));

import {readFileSync} from "node:fs";
import {classify,selftest} from "./four-global.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s2=read("./stage02.json"),s3=read("./stage03.json"),s4=read("./stage04.json"),s10=read("./stage10.json"),saved=read("./stage13.json");
selftest();
for(const r of [...s3.witnesses,...s4.curves]){
  const c=certificate(r.n,r.points);
  if(c.lower!==2||c.upper!==2)throw Error("rank witness mismatch "+r.n);
}
const result=classify(s2,s3,s4,s10);
if(JSON.stringify(result)!==JSON.stringify(saved))throw Error("global witness replay mismatch");
if(result.summary.unresolved)throw Error("incomplete global classification");
console.log(JSON.stringify({...result.summary,tests:"PASS"},null,2));

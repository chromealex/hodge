import {readFileSync} from "node:fs";
import {run,summarize} from "./cyclotomic-wide.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s20=read("./stage20.json"),s23=read("./stage23.json"),saved=read("./stage24.json");
for(const r of s20.rows.filter(r=>r.n<=saved.batches.at(-1).range[1])){
 const c=certificate(r.n,r.points);if(c.lower!==r.rank||c.upper!==2)throw Error("invalid rank witness "+r.n);
}
const rows=[];
for(const b of saved.batches){
 const actual=run(s20,s23,...b.range);
 if(JSON.stringify(actual)!==JSON.stringify(b))throw Error("wide p-adic replay mismatch");
 rows.push(...actual.rows);
}
if(JSON.stringify(summarize(rows))!==JSON.stringify(saved.summary))throw Error("summary mismatch");
const expected=s20.rows.filter(r=>r.n>=saved.batches[0].range[0]&&r.n<=saved.batches.at(-1).range[1]).map(r=>r.n);
if(JSON.stringify(rows.map(r=>r.n))!==JSON.stringify(expected))throw Error("incomplete coverage");
console.log(JSON.stringify({...saved.summary,coveredRanges:saved.batches.map(b=>b.range),tests:"PASS"},null,2));

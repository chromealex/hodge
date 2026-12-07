import {readFileSync} from "node:fs";
import {liftAll} from "./global-lifts.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s3=read("./stage03.json"),s4=read("./stage04.json"),s9=read("./stage09.json"),s10=read("./stage10.json"),saved=read("./stage12.json");
const rows=liftAll(s3,s4,s9);
if(JSON.stringify(rows)!==JSON.stringify(saved.rows))throw Error("global lift replay mismatch");
for(const r of rows){
 const c=s10.rows.find(x=>x.n===r.n);
 for(const w of r.covers){
   const t=c.covers.find(x=>JSON.stringify(x.ds)===JSON.stringify(w.ds));
   if(!t.lifts.some(x=>String(x.a)===w.a&&String(x.b)===w.b))throw Error("global point missing from local census");
 }
}
console.log(JSON.stringify({curves:rows.length,globalFourCoverWitnesses:rows.reduce((s,r)=>s+r.covers.length,0),fullTwoPowerSelmerTowers:rows.length,tests:"PASS"},null,2));

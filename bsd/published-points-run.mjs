import {readFileSync} from "node:fs";
import {certificate} from "./bsd.mjs";
import {convert,audit} from "./published-points.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const input=read("./stage46-input.json"),saved=read("./stage46.json"),s44=read("./stage44.json");
const actual=audit(s44,input,certificate);
if(JSON.stringify(actual)!==JSON.stringify(saved))throw Error("saved report mismatch");
const s26=read("./stage26.json"),targets=new Map(s26.rows.map(r=>[r.n,r]));
if(targets.size!==440||s26.rows.length!==440||s26.rows.some(r=>r.analyticRank!==2||r.rankUpper!==2)||actual.rows.some(r=>!targets.has(r.n)))throw Error("analytic census mismatch");
let negatives=0;
for(const p of [["1","1","1"],["2","0","0"],["-0","0","1"]]){
 try{convert(3593,p)}catch{negatives++}
}
if(negatives!==3)throw Error("negative tests");
console.log(JSON.stringify({...actual.summary,negativeTests:negatives,tests:"PASS"},null,2));

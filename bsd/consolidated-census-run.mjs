import {readFileSync} from "node:fs";
import {certificate,monsky} from "./bsd.mjs";
import {audit} from "./consolidated-census.mjs";
import {prepareTable,adaptiveOdd,overlap} from "./analytic-census.mjs";
import {createWorkspace} from "./analytic-wide.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const reports={};
for(const stage of [6,19,20,21,25,26,28,30,32,34,35,36,37,38,39,43,46]){
 const s=read("./stage"+String(stage).padStart(2,"0")+".json");
 if(stage===6)reports[stage]={selmerTwoCentralZero:s.selmerTwoCentralZero,limit:s.limit};
 else if(stage===19||stage===21||stage===26)reports[stage]=s;
 else reports[stage]={rows:s.rows.map(r=>({n:r.n,rank:r.rank??r.certificate?.lower,points:r.points}))};
}
const actual=audit(reports,certificate,monsky),saved=read("./stage47.json");
if(JSON.stringify(actual)!==JSON.stringify(saved))throw Error("census replay mismatch");
const args=process.argv.slice(2);
if(!args.length)console.log(JSON.stringify({...actual.summary,tests:"PASS",analyticIntegralsRecomputed:0},null,2));
else if(args[0]==="--analytic"&&args.length===2){
 const n=Number(args[1]),r=actual.rows.find(r=>r.n===n&&r.analytic);
 if(!r)throw Error("no saved positive interval for parameter");
 const fresh=adaptiveOdd(n,prepareTable(24*n),createWorkspace());
 if(!fresh.positive||!overlap(fresh,r.analytic.interval))throw Error("analytic interval replay mismatch");
 console.log(JSON.stringify({n,previous:r.analytic,fresh,tests:"PASS"},null,2));
}else throw Error("usage: node bsd/consolidated-census-run.mjs [--analytic n]");

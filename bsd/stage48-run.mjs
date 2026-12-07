import {readFileSync} from "node:fs";
import * as T from "./triangle.mjs";
import {certificate} from "./bsd.mjs";
import {verify,search,selftest} from "./divisor-bucket-search.mjs";
import {prepareTable,adaptiveOdd} from "./analytic-census.mjs";
import {createWorkspace} from "./analytic-wide.mjs";
import {consolidate} from "./stage48-consolidate.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const prior=read("./stage47.json"),savedSearch=read("./stage48-search.json"),batches=["a","b","c","d"].map(x=>read("./stage48-analytic-"+x+".json")),saved=read("./stage48.json");
const actual=consolidate(prior,savedSearch,batches,T,certificate,verify);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!same(actual,saved)||!same(selftest(T,certificate),saved.controls))throw Error("stage 48 replay mismatch");
const args=process.argv.slice(2);
if(args.some(x=>x!=="--recompute-search"&&x!=="--recompute-analytic"))throw Error("unknown option");
if(args.includes("--recompute-search")){
 const result=search(prior,savedSearch.summary.height,T,certificate);result.controls=selftest(T,certificate);
 if(!same(result,savedSearch))throw Error("search replay mismatch");
}
if(args.includes("--recompute-analytic"))for(const b of batches){
 const table=prepareTable(24*Math.max(...b.rows.map(r=>r.n))),ws=createWorkspace();
 for(const r of b.rows)if(!same(adaptiveOdd(r.n,table,ws),r))throw Error("analytic replay mismatch "+r.n);
}
console.log(JSON.stringify({...actual.summary,controls:actual.controls,recomputedSearch:args.includes("--recompute-search"),recomputedAnalytic:args.includes("--recompute-analytic"),tests:"PASS"},null,2));

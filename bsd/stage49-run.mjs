import {readFileSync} from "node:fs";
import * as T from "./triangle.mjs";
import {certificate} from "./bsd.mjs";
import {prepare,verify,search,selftest} from "./shared-kernel-search.mjs";
import {prepareTable,adaptiveOdd} from "./analytic-census.mjs";
import {createWorkspace} from "./analytic-wide.mjs";
import {consolidate} from "./stage49-consolidate.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s47=read("./stage47.json"),s48=read("./stage48.json"),s49=read("./stage49-search.json"),batches=["a","b","c","d"].map(x=>read("./stage49-analytic-"+x+".json")),saved=read("./stage49.json");
const actual=consolidate(s47,s48,s49,batches,T,certificate,prepare,verify),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!same(actual,saved)||!same(selftest(T,certificate),saved.controls))throw Error("stage49 replay mismatch");
const args=process.argv.slice(2);
if(args.some(x=>x!=="--recompute-search"&&x!=="--recompute-analytic"))throw Error("unknown option");
if(args.includes("--recompute-search")){
 const result=search(prepare(s47,s48,certificate),s49.summary.height,T,certificate);
 result.controls=selftest(T,certificate);
 if(!same(result,s49))throw Error("search replay mismatch")
}
if(args.includes("--recompute-analytic"))for(const b of batches){
 const table=prepareTable(24*Math.max(...b.rows.map(r=>r.n))),ws=createWorkspace();
 for(const r of b.rows)if(!same(adaptiveOdd(r.n,table,ws),r))throw Error("analytic replay mismatch "+r.n)
}
console.log(JSON.stringify({...actual.summary,controls:actual.controls,recomputedSearch:args.includes("--recompute-search"),recomputedAnalytic:args.includes("--recompute-analytic"),tests:"PASS"},null,2));

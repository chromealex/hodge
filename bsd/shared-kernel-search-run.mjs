import {readFileSync} from "node:fs";
import * as T from "./triangle.mjs";
import {certificate} from "./bsd.mjs";
import {prepare,search,verify,selftest} from "./shared-kernel-search.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const targets=prepare(read("./stage47.json"),read("./stage48.json"),certificate),saved=read("./stage49-search.json");
const controls=selftest(T,certificate),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!same(controls,saved.controls))throw Error("control replay mismatch");
verify(targets,saved,T,certificate);
const args=process.argv.slice(2);
if(args.length){
 if(args.length!==1||args[0]!=="--recompute")throw Error("usage: [--recompute]");
 const actual=search(targets,saved.summary.height,T,certificate);actual.controls=controls;
 if(!same(actual,saved))throw Error("search replay mismatch")
}
console.log(JSON.stringify({...saved.summary,controls,tests:"PASS",recomputed:args.length>0},null,2));

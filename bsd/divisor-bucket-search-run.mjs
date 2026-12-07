import {readFileSync} from "node:fs";
import * as T from "./triangle.mjs";
import {certificate} from "./bsd.mjs";
import {search,verify,selftest} from "./divisor-bucket-search.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s47=read("./stage47.json"),saved=read("./stage48-search.json");
const controls=selftest(T,certificate);
if(JSON.stringify(controls)!==JSON.stringify(saved.controls))throw Error("controls mismatch");
verify(s47,saved,T,certificate);
const args=process.argv.slice(2);
if(args.length){
 if(args.length!==1||args[0]!=="--recompute")throw Error("usage: [--recompute]");
 const actual=search(s47,saved.summary.height,T,certificate);actual.controls=controls;
 if(JSON.stringify(actual)!==JSON.stringify(saved))throw Error("search replay mismatch");
}
console.log(JSON.stringify({...saved.summary,controls,recomputed:args.length>0,tests:"PASS"},null,2));

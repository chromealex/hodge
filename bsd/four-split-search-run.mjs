import {readFileSync} from "node:fs";
import {run,verifyReport,selftest} from "./four-split-search.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const control=selftest(read("./stage10.json")),s29=read("./stage29.json"),s32=read("./stage32.json"),s33=read("./stage33.json"),saved=read("./stage34.json");
verifyReport(s29,s32,s33,saved);
const recomputed=process.argv.includes("--recompute");
if(recomputed&&JSON.stringify(run(s29,s32,s33,saved.summary.height))!==JSON.stringify(saved))throw Error("bounded search replay mismatch");
console.log(JSON.stringify({...saved.summary,control,tests:"PASS",recomputed},null,2));

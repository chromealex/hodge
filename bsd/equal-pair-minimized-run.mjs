import {readFileSync} from "node:fs";
import {run,verifyReport,selftest} from "./equal-pair-minimized.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s35=read("./stage35.json"),saved=read("./stage36.json");
const control=selftest();
verifyReport(s35,saved);
const recomputed=process.argv.includes("--recompute");
if(recomputed&&JSON.stringify(run(s35,saved.summary.height,saved.summary.contactBound))!==JSON.stringify(saved))throw Error("bounded search replay mismatch");
console.log(JSON.stringify({...saved.summary,control,tests:"PASS",recomputed},null,2));

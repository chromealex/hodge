import {readFileSync} from "node:fs";
import {run,verifyReport,selftest} from "./quartic-invariant.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
selftest();
const s29=read("./stage29.json"),s30=read("./stage30.json"),s31=read("./stage31.json"),saved=read("./stage32.json");
verifyReport(s29,s30,s31,saved);
const recomputed=process.argv.includes("--recompute");
if(recomputed&&JSON.stringify(run(s29,s30,s31,saved.summary.height))!==JSON.stringify(saved))throw Error("bounded search replay mismatch");
console.log(JSON.stringify({...saved.summary,tests:"PASS",recomputed},null,2));

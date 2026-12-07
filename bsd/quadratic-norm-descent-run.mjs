import {readFileSync} from "node:fs";
import {run,verifyReport,selftest} from "./quadratic-norm-descent.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s36=read("./stage36.json"),s39=read("./stage39.json"),saved=read("./stage40.json");
const control=selftest();
verifyReport(s36,s39,saved);
const recomputed=process.argv.includes("--recompute");
if(recomputed&&JSON.stringify(run(s36,s39,saved.summary.height))!==JSON.stringify(saved))throw Error("bounded search replay mismatch");
console.log(JSON.stringify({...saved.summary,control,tests:"PASS",recomputed},null,2));

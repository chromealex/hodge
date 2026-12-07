import {readFileSync} from "node:fs";
import {run,verifyReport,selftest} from "./four-intermediate.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
selftest(read("./stage10.json"));
const s28=read("./stage28.json"),s29=read("./stage29.json"),saved=read("./stage30.json");
verifyReport(s28,s29,saved);
const recomputed=process.argv.includes("--recompute");
if(recomputed&&JSON.stringify(run(s28,s29,saved.summary.parameterHeight))!==JSON.stringify(saved))throw Error("search replay mismatch");
console.log(JSON.stringify({...saved.summary,tests:"PASS",recomputed},null,2));

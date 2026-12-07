import {readFileSync} from "node:fs";
import {run,verifyReport,selftest} from "./factor-descent-contacts.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s36=read("./stage36.json"),s38=read("./stage38.json"),saved=read("./stage39.json");
const control=selftest();
verifyReport(s36,s38,saved);
const recomputed=process.argv.includes("--recompute");
if(recomputed&&JSON.stringify(run(s36,s38,saved.summary.height,saved.summary.contactBound,saved.summary.directionBound,saved.summary.contactsPerFamily))!==JSON.stringify(saved))throw Error("bounded search replay mismatch");
console.log(JSON.stringify({...saved.summary,control,tests:"PASS",recomputed},null,2));

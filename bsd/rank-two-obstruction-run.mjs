import {readFileSync} from "node:fs";
import {mergeReport} from "./rank-two-obstruction.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const saved=read("./stage26.json");
const actual=mergeReport(read("./stage20.json"),read("./stage19.json"),read("./stage21.json"),read("./stage24.json"),read("./stage25.json"));
if(JSON.stringify(actual)!==JSON.stringify(saved))throw Error("Stage 26 replay mismatch");
console.log(JSON.stringify({...actual.summary,tests:"PASS"},null,2));

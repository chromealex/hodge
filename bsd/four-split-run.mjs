import {readFileSync} from "node:fs";
import {run} from "./four-split.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const saved=read("./stage33.json"),actual=run(read("./stage29.json"),read("./stage30.json"),read("./stage32.json"));
if(JSON.stringify(actual)!==JSON.stringify(saved))throw Error("standard quadric model replay mismatch");
console.log(JSON.stringify({...actual.summary,tests:"PASS"},null,2));

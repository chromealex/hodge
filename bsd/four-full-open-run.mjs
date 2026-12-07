import {readFileSync} from "node:fs";
import {run,recover} from "./four-full-open.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const saved=read("./stage31.json"),actual=run(read("./stage29.json"),read("./stage30.json"));
if(JSON.stringify(actual)!==JSON.stringify(saved))throw Error("model replay mismatch");
for(const r of actual.rows)for(const h of r.checks)if(JSON.stringify(recover(h.model,h.coords).map(String))!==JSON.stringify(h.projection))throw Error("projection replay");
console.log(JSON.stringify({...actual.summary,tests:"PASS"},null,2));

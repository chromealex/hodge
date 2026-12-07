import {readFileSync} from "node:fs";
import {run} from "./four-cover.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const saved=read("./stage10.json"), rows=run(read("./stage09.json"));
if(JSON.stringify(rows)!==JSON.stringify(saved.rows))throw Error("4-cover replay mismatch");
if(saved.summary.unresolved.length)console.log("Some covers remain unresolved; this is not a negative certificate.");
console.log(JSON.stringify({...saved.summary,tests:"PASS"},null,2));

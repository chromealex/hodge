import {readFileSync} from "node:fs";
import {run,selftest} from "./kato-localization.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
selftest();
const s20=read("./stage20.json"),s21=read("./stage21.json"),s19=read("./stage19.json"),saved=read("./stage22.json");
for(const r of s20.rows){const c=certificate(r.n,r.points);if(c.lower!==r.rank||c.upper!==2)throw Error("invalid rank bounds "+r.n)}
const result=run(s20,s21,s19);
if(JSON.stringify(result)!==JSON.stringify(saved))throw Error("localization replay mismatch");
console.log(JSON.stringify({...result.summary,tests:"PASS"},null,2));

import {readFileSync} from "node:fs";
import {cmTable,test,batch} from "./analytic-wide.mjs";
import {primeTable} from "./analytic.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
test();
if(JSON.stringify(cmTable(10000))!==JSON.stringify(primeTable(10000)))throw Error("independent prime table parity");
const s18=read("./stage18.json"),s5=read("./stage05.json"),saved=read("./stage19.json");
for(const r of s18.rows.filter(r=>r.rank===2)){const c=certificate(r.n,r.points);if(c.lower!==2||c.upper!==2)throw Error("algebraic certificate mismatch "+r.n)}
const result=batch(s18,s5,saved.summary.parameterLimit);
if(JSON.stringify(result)!==JSON.stringify(saved))throw Error("analytic replay mismatch");
console.log(JSON.stringify({...result.summary,tests:"PASS"},null,2));

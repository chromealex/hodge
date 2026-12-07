import {readFileSync} from "node:fs";
import {selftest,run} from "./cyclotomic-jet.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const checks=selftest(),s2=read("./stage02.json"),s20=read("./stage20.json"),s22=read("./stage22.json"),saved=read("./stage23.json");
for(const r of s20.rows.filter(r=>r.n<=saved.summary.parameterLimit)){const c=certificate(r.n,r.points);if(c.lower!==r.rank||c.upper!==2)throw Error("algebraic witness mismatch")}
const result=run(s2,s20,s22,saved.summary.parameterLimit);
if(JSON.stringify(result)!==JSON.stringify(saved))throw Error("cyclotomic jet replay mismatch");
console.log(JSON.stringify({...result.summary,...checks,tests:"PASS"},null,2));

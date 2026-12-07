import {readFileSync} from "node:fs";
import {primeTable,derivative,test,coefficients} from "./analytic.mjs";
import {certificate,coeff} from "./bsd.mjs";
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const ns=read("./stage02.json").selmerTwoCentralZero,s3=read("./stage03.json"),s4=read("./stage04.json"),saved=read("./stage05.json");
const points=new Map([...s3.witnesses,...s4.curves].map(r=>[r.n,r.points]));
const table=primeTable(32*Math.max(...ns));
test(table);
for(const n of ns){
  const c=certificate(n,points.get(n));
  if(c.lower!==2||c.upper!==2)throw Error("invalid algebraic rank certificate");
  if(JSON.stringify([...coefficients(n,100,table)])!==JSON.stringify(coeff(n,100)))throw Error("Fourier coefficient parity");
}
const rows=ns.map(n=>derivative(n,table));
if(JSON.stringify(rows)!==JSON.stringify(saved.rows))throw Error("analytic interval reproduction mismatch");
const positive=rows.filter(r=>r.positive).length;
console.log(JSON.stringify({curves:rows.length,certifiedAnalyticRankTwo:positive,certifiedEqualRanks:positive,unresolved:rows.filter(r=>!r.positive).map(r=>r.n),tests:"PASS"},null,2));

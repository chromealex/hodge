import {readFileSync} from "node:fs";
import {censusLarge,testLarge,factorSieve,factor,selmer} from "./large-census.mjs";
import {monsky} from "./bsd.mjs";
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
testLarge(read("./stage02.json"));
const limit=process.argv[2]===undefined?100000:Number(process.argv[2]),saved=read("./stage06.json");
const r=censusLarge(limit);
if(limit===saved.limit&&JSON.stringify(r)!==JSON.stringify(saved))throw Error("census mismatch");
const spf=factorSieve(limit);
for(let n=1;n<=limit;n++){
  const ps=factor(n,spf);
  if(ps&&selmer(n,ps)!==monsky(n).upper)throw Error("Monsky parity mismatch "+n);
}
console.log(JSON.stringify({...r,selmerTwoRankZero:r.selmerTwoRankZero.length,selmerTwoCentralZero:r.selmerTwoCentralZero.length,tests:"PASS"},null,2));

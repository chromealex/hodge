import {readFileSync} from "node:fs";
import {certificate, monsky} from "./bsd.mjs";
import {search, kernels} from "./triangle.mjs";
const prior=JSON.parse(readFileSync(new URL("./stage02.json",import.meta.url),"utf8"));
const saved=JSON.parse(readFileSync(new URL("./stage03.json",import.meta.url),"utf8"));
const limit=process.argv[2]===undefined?8000:Number(process.argv[2]);
const result=search(prior.selmerTwoCentralZero,limit,certificate);
for(const r of [...result.witnesses,...result.unresolved]){
  const c=certificate(r.n,r.points);
  if(c.lower!==r.rank||c.upper!==2||monsky(r.n).upper!==2)throw Error("invalid witness n="+r.n);
}
if(limit===8000&&JSON.stringify(result)!==JSON.stringify(saved))throw Error("reproduction mismatch");
const ks=kernels(400);
for(let n=1;n<=400;n++){let j=1;for(let i=1;i*i<=n;i++)if(n%(i*i)===0)j=i;if(ks[n]!==n/(j*j))throw Error("kernel oracle failed");}
console.log(JSON.stringify({limit:result.limit,visited:result.visited,certifiedRankTwo:result.certified,
  unresolved:result.unresolved.map(({n,rank})=>({n,lower:rank,upper:2})),tests:"PASS"},null,2));

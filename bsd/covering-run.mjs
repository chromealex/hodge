import {readFileSync} from "node:fs";
import {certificate} from "./bsd.mjs";
import {coveringSearch,reconstruct} from "./covering.mjs";
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const previous=read("./stage03.json"),saved=read("./stage04.json");
for(const r of saved.curves){
  if(certificate(r.n,r.points).lower!==r.rank||certificate(r.n,r.points).upper!==2)throw Error("invalid rank witness "+r.n);
  for(const x of r.found){
    if(JSON.stringify(reconstruct(r.n,x.ds,x.order,x.base,...x.parameters))!==JSON.stringify(x.point))throw Error("conic witness replay mismatch");
  }
}
if(process.argv.includes("--recompute")){
  const result=coveringSearch(previous);
  if(JSON.stringify(result)!==JSON.stringify(saved))throw Error("full conic search mismatch");
}
console.log(JSON.stringify({certifiedInStage03:previous.certified,additionalCertified:saved.certified,totalCertified:previous.certified+saved.certified,unresolved:saved.unresolved,tests:"PASS"},null,2));

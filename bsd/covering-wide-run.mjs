import {readFileSync} from "node:fs";
import {positiveClasses,span,reconstruct,run,selftest} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
selftest();
const prior=read("./stage18.json"),saved=read("./stage20.json"),cfg=saved.summary;
const result=process.argv.includes("--recompute")?run(prior,cfg.parameterLimit,cfg.parameterHeight,cfg.conicContactBound):saved;
if(JSON.stringify(result)!==JSON.stringify(saved))throw Error("replay mismatch");
if(result.rows.length!==prior.rows.length)throw Error("coverage mismatch");
let changed=0,points=0,rankTwo=0,rankOne=0,rankZero=0;
for(let i=0;i<result.rows.length;i++){
 const r=result.rows[i],old=prior.rows[i],cs=positiveClasses(r.n);
 if(r.n!==old.n||r.rank<old.rank||JSON.stringify(r.points.slice(0,old.points.length))!==JSON.stringify(old.points))throw Error("invalid prior prefix");
 if(r.points.length!==old.points.length+r.hits.length)throw Error("point accounting");
 if(r.n>cfg.parameterLimit&&r.hits.length)throw Error("out-of-scope hit");
 for(let j=0;j<r.hits.length;j++){
  const h=r.hits[j],p=reconstruct(r.n,h.ds,h.order,h.contact,...h.parameters);
  if(JSON.stringify(p)!==JSON.stringify(h.point)||JSON.stringify(p)!==JSON.stringify(r.points[old.points.length+j])||!cs.some(d=>d.join(",")===h.ds.join(",")))throw Error("cover replay "+r.n);
 }
 const c=certificate(r.n,r.points),sp=span(r.n,r.points);
 if(c.lower!==r.rank||c.upper!==2||Math.log2(sp.size)-1!==r.rank||[...sp.values()].some(x=>!cs.some(d=>d[0]===x[0]&&d[1]===x[1])))throw Error("rank or local class mismatch "+r.n);
 if(r.rank===2){rankTwo++;if(old.rank<2)changed++}else if(r.rank===1)rankOne++;else rankZero++;
 points+=r.rank-old.rank;
}
if(changed!==cfg.newRankTwo||points!==cfg.additionalIndependentPoints||rankTwo!==cfg.totalRankTwo||rankOne!==cfg.rankAtLeastOneOnly||rankZero!==cfg.noIndependentPointYet)throw Error("summary mismatch");
console.log(JSON.stringify({...cfg,localImagesVerified:result.rows.length,tests:"PASS",recomputed:process.argv.includes("--recompute")},null,2));

import {readFileSync} from "node:fs";
import {run,verifyHit,selftest} from "./quartic-reduced.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
selftest();
const s25=read("./stage25.json"),s27=read("./stage27.json"),saved=read("./stage28.json");
const targets=s25.rows.filter(r=>r.rank<2),recomputed=process.argv.includes("--recompute");
if(JSON.stringify(targets.map(r=>r.n))!==JSON.stringify(saved.rows.map(r=>r.n)))throw Error("coverage mismatch");
let hits=0,r2=0,r1=0,r0=0;
for(let i=0;i<targets.length;i++){
 const r=saved.rows[i],old=targets[i];
 if(r.previousRank!==old.rank||r.points.length!==old.points.length+r.hits.length||JSON.stringify(r.points.slice(0,old.points.length))!==JSON.stringify(old.points))throw Error("prior witness mismatch");
 for(let j=0;j<r.hits.length;j++){
  const h=r.hits[j];verifyHit(r.n,h);
  if(JSON.stringify(h.point)!==JSON.stringify(r.points[old.points.length+j]))throw Error("point mismatch");hits++
 }
 const c=certificate(r.n,r.points);if(c.lower!==r.rank||c.upper!==2)throw Error("rank mismatch");
 if(r.rank===2)r2++;else if(r.rank===1)r1++;else if(r.rank===0)r0++;else throw Error("invalid rank");
}
if(hits!==saved.summary.additionalPoints||r2!==saved.summary.newRankTwo||r1!==saved.summary.rankOneOnly||r0!==saved.summary.noPointYet)throw Error("summary mismatch");
if(recomputed&&JSON.stringify(run(s25,s27,saved.summary.height,saved.summary.contactBound))!==JSON.stringify(saved))throw Error("search replay mismatch");
console.log(JSON.stringify({...saved.summary,tests:"PASS",recomputed},null,2));

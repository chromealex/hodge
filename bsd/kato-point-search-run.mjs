import {readFileSync} from "node:fs";
import {run,bitSearch} from "./kato-point-search.mjs";
import {certificate} from "./bsd.mjs";
import {reconstruct} from "./covering-wide.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s20=read("./stage20.json"),s24=read("./stage24.json"),saved=read("./stage25.json");
const targets=s24.batches.flatMap(b=>b.rows).filter(r=>r.selected&&r.rankLower<2);
if(JSON.stringify(targets.map(x=>x.n))!==JSON.stringify(saved.rows.map(x=>x.n)))throw Error("coverage");
const ctrl=bitSearch(41,[1,2,2],[1,2,0],[1,1,0],128);
if(!ctrl.point)throw Error("control search");
let points=0,r2=0,r1=0,r0=0;
for(const r of saved.rows){
 const old=s20.rows.find(x=>x.n===r.n);
 if(r.previousRank!==old.rank||r.points.length!==old.points.length+r.hits.length||JSON.stringify(r.points.slice(0,old.points.length))!==JSON.stringify(old.points))throw Error("prior witness mismatch");
 for(let i=0;i<r.hits.length;i++){const h=r.hits[i],p=reconstruct(r.n,h.ds,h.order,h.contact,...h.parameters);if(JSON.stringify(p)!==JSON.stringify(h.point)||JSON.stringify(p)!==JSON.stringify(r.points[old.points.length+i]))throw Error("invalid cover witness");points++}
 const c=certificate(r.n,r.points);if(c.lower!==r.rank||c.upper!==2)throw Error("rank certificate "+r.n);
 if(r.rank===2)r2++;else if(r.rank===1)r1++;else if(r.rank===0)r0++;else throw Error("rank outside bounds")
}
if(r2!==saved.summary.newRankTwo||r1!==saved.summary.rankOneOnly||r0!==saved.summary.noPointYet||points!==saved.summary.additionalPoints)throw Error("summary mismatch");
const recomputed=process.argv.includes("--recompute");
if(recomputed&&JSON.stringify(run(s20,s24,saved.summary.height,saved.summary.contactBound))!==JSON.stringify(saved))throw Error("search replay mismatch");
console.log(JSON.stringify({...saved.summary,tests:"PASS",recomputed},null,2));

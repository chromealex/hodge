import {readFileSync} from "node:fs";
import {run,verifyPacked,selftest} from "./four-target.mjs";
import {span,positiveClasses} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
selftest();
const s28=read("./stage28.json"),s27=read("./stage27.json"),saved=read("./stage29.json");
const targets=s28.rows.filter(r=>r.rank<2),recomputed=process.argv.includes("--recompute");
if(JSON.stringify(targets.map(r=>r.n))!==JSON.stringify(saved.rows.map(r=>r.n)))throw Error("coverage");
let models=0,classes=0,complete=0;
for(let i=0;i<targets.length;i++){
 const r=saved.rows[i],old=targets[i],c=certificate(r.n,old.points),cs=positiveClasses(r.n);
 if(r.rankLower!==old.rank||c.lower!==old.rank||c.upper!==2||r.missingDimension!==2-old.rank)throw Error("invalid target");
 const space=span(r.n,old.points);
 for(const a of r.covers){
  if(space.has(a.ds.slice(0,2).join(","))||!cs.some(t=>t.join(",")===a.ds.join(",")))throw Error("dependent covering");
  verifyPacked(r.n,a);if(a.twists.length!==16)throw Error("fiber size");
  const prev=[...space.values()];
  for(const v of prev){
    const x=v.map((t,j)=>{let b=a.ds[j],u=t,w=b;while(w){[u,w]=[w,u%w]}return t/u*(b/u)});
    space.set(x.join(","),x);
  }
  models+=a.twists.length;classes++;
 }
 if(r.complete!==(space.size===8)||r.coveredDimension!==r.covers.length)throw Error("basis mismatch");
 if(r.complete)complete++;
}
if(models!==saved.summary.locallySolubleTwistModels||classes!==saved.summary.coveredClasses||complete!==saved.summary.completeCurves)throw Error("summary mismatch");
if(recomputed&&JSON.stringify(run(s28,s27))!==JSON.stringify(saved))throw Error("recompute mismatch");
console.log(JSON.stringify({...saved.summary,tests:"PASS",recomputed},null,2));

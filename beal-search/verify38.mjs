import {readFileSync} from "node:fs";
function audit38(data){
 const req=(x,m)=>{if(!x)throw Error(m)};
 const mod=x=>(x%3+3)%3;
 function rref(rows,w){
  const a=rows.map(r=>r.map(mod));req(a.every(r=>r.length===w),"width");let k=0,piv=[];
  for(let j=0;j<w&&k<a.length;j++){
   const i=a.findIndex((r,i)=>i>=k&&r[j]!==0);if(i<0)continue;
   [a[i],a[k]]=[a[k],a[i]];a[k]=a[k].map(x=>mod(x*a[k][j]));
   for(let l=0;l<a.length;l++)if(l!==k){const c=a[l][j];a[l]=a[l].map((x,i)=>mod(x-c*a[k][i]))}
   piv.push(j);k++;
  }return {rows:a.slice(0,k),piv};
 }
 function kernel(rows,w){
  const {rows:a,piv}=rref(rows,w);return Array.from({length:w},(_,i)=>i).filter(i=>!piv.includes(i)).map(j=>{
   const v=Array(w).fill(0);v[j]=1;piv.forEach((p,i)=>v[p]=mod(-a[i][j]));return v
  });
 }
 function combination(rows,c,w){return Array.from({length:w},(_,j)=>mod(c.reduce((s,x,i)=>s+x*rows[i][j],0)))}
 function span(rows,w){
  let a=[Array(w).fill(0)];for(const row of rows)a=a.flatMap(v=>[0,1,2].map(c=>v.map((x,j)=>mod(x+c*row[j]))));return new Set(a.map(v=>v.join(",")));
 }
 const result={};let checked=0;
 for(const [name,rec] of Object.entries(data)){
  const blocks=rec.blocks.map((r,i)=>{
   const w=rec.widths[i],v=rec.valIndices[i],d=rec.physicalDims[i],R=rref(r,w).rows,n=R.length;
   req(n===rec.ranks[i],"local rank");
   const projection=v.map(j=>R.map(x=>x[j]));const pRank=rref(projection,n).rows.length;
   const kc=kernel(projection,n);const zeroRows=kc.map(c=>combination(R,c,w));
   req(zeroRows.every(r=>v.every(j=>r[j]===0)),"zero valuation kernel");
   const full=span(R,w),zeroSet=span(zeroRows,w);
   req(full.size===3**n&&zeroSet.size===3**(n-pRank),"span ranks");
   const pset=new Set([...full].map(x=>{const z=x.split(",");return v.map(j=>z[j]).join(",")}));
   const actualZero=[...full].filter(x=>{const z=x.split(",");return v.every(j=>z[j]==="0")});
   req(pset.size===3**pRank&&actualZero.length===zeroSet.size&&actualZero.every(x=>zeroSet.has(x)),"direct enumeration");
   checked+=full.size;
   const ref=rec.reference[i];req(full.has(ref.join(",")),"reference in local image");
   return {physicalDim:d,storedWidth:w,valuationDim:v.length,imageDim:n,imageValuationRank:pRank,unitImageDim:n-pRank,unitAmbientDim:d-v.length,unitImageBasis:rref(zeroRows,w).rows,valuationProjection:[...pset].map(s=>s.split(",").map(Number)),referenceValuations:v.map(j=>ref[j])};
  });
  const sum=k=>blocks.reduce((a,b)=>a+b[k],0);
  req(sum("physicalDim")===36&&sum("imageDim")===18&&sum("valuationDim")===4,"dimensions");
  req(sum("imageValuationRank")===1,"projection rank");
  const refVal=blocks.flatMap(b=>b.referenceValuations);
  result[name]={blocks,unitAmbientDimension:sum("unitAmbientDim"),unitImageDimension:sum("unitImageDim"),unitQuotientDimension:sum("unitAmbientDim")-sum("unitImageDim"),selmerValuationUpper:1,referenceValuationSurjective:refVal.some(x=>x!==0),ordinaryNormKernelConstant:14,upperBoundConstant:15,requiredUnitObstructionRankConstant:9};
 }
 return {status:"PASS",models:result,enumeratedLocalVectors:checked,ordinaryClassRankCertified:false,globalUnitObstructionRankComputed:false};
}
const read=n=>JSON.parse(readFileSync(new URL("./results/"+n,import.meta.url),"utf8"));
const a=read("local33-summary.json"),b0=read("local28-independent.json"),b1=read("local29-summary.json"),b2=read("local30-summary.json"),c=read("local35-summary.json"),refs=read("local36-tests.json");
const data={
 "864a1":{blocks:a.places.map(p=>p.rows),widths:[6,14,28],physicalDims:[6,14,16],valIndices:[[0],[0],[0,14]],ranks:[3,7,8],reference:refs.models["864a1"].referenceBlocks},
 "864b1":{blocks:[b0.rref,b1.rows,b2.rows],widths:[8,14,14],physicalDims:[8,14,14],valIndices:[[0,4],[0],[0]],ranks:[4,7,7],reference:refs.models["864b1"].referenceBlocks},
 "864c1":{blocks:c.triadic.map(p=>p.rows),widths:[8,14,14],physicalDims:[8,14,14],valIndices:[[0,4],[0],[0]],ranks:[4,7,7],reference:refs.models["864c1"].referenceBlocks}
};
process.stdout.write(JSON.stringify(audit38(data),null,2)+"\n");

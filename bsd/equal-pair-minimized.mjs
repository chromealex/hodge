import {gcd,sqrtInt} from "./triangle.mjs";
import {certificate} from "./bsd.mjs";
import {masks,evaluate} from "./quartic-reduced.mjs";
import {improve,primesTo,checkTransform} from "./quartic-invariant.mjs";
import {build,recover} from "./equal-pair-search.mjs";

function assert(ok,msg){if(!ok)throw Error(msg)}

function abs(x){return x<0n?-x:x}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function magnitude(f){return f.reduce((s,x)=>{x=abs(x);return x>s?x:s},0n)}

function discriminant(f){const [a,b,c,d,e]=f,I=12n*a*e-3n*b*d+c*c,J=72n*a*c*e+9n*b*c*d-27n*a*d*d-27n*b*b*e-2n*c*c*c;return abs(4n*I**3n-J*J)}

function bounds(H,B){assert(Number.isInteger(H)&&H>=1&&H<=4096&&Number.isInteger(B)&&B>=128&&B<=512,"invalid search bounds")}

function prepare(row,B,ps){
 const models=row.models.map((old,index)=>{
  const M=build(row.n,old.ds,B);
  if(!M.quartic)return {index,ds:old.ds,reason:M.reason};
  const F=M.quartic.map(BigInt),R=improve(F,row.n,ps);
  checkTransform(F,R);
  return {index,ds:old.ds,base:M,reduction:{matrix:R.M.map(String),scale:String(R.scale),quartic:R.f.map(String),originalDiscriminant:String(discriminant(F)),initialDiscriminant:String(R.initialDiscriminant),finalDiscriminant:String(R.finalDiscriminant),neutral:R.neutral,steps:R.steps,shears:R.shears,primeReductions:R.primeReductions}};
 });
 models.sort((a,b)=>{if(!a.reduction)return b.reduction?1:a.index-b.index;if(!b.reduction)return -1;const x=magnitude(a.reduction.quartic.map(BigInt)),y=magnitude(b.reduction.quartic.map(BigInt));return x<y?-1:x>y?1:a.index-b.index});
 return models
}

function unpack(M){return {M:M.reduction.matrix.map(BigInt),scale:BigInt(M.reduction.scale),f:M.reduction.quartic.map(BigInt)}}

function reconstructHit(n,M,a,b){
 const R=unpack(M),F=M.base.quartic.map(BigInt);checkTransform(F,R);
 const y=evaluate(R.f,a,b);if(y<=0n)return null;
 const z=sqrtInt(y);if(z*z!==y)return null;
 const x=R.M[0]*a+R.M[1]*b,w=R.M[2]*a+R.M[3]*b;
 assert(evaluate(F,x,w)===(R.scale*z)**2n,"mapped square mismatch");
 const p=recover(n,M.base,x,w);if(!p)return null;
 return {modelIndex:M.index,parameters:[Number(a),Number(b)],reducedSquareRoot:String(z),witness:p}
}

function search(n,M,H){
 const R=unpack(M),ts=masks(R.f,H),W=ts[0].W;
 let tested=0,roots=0;
 for(let a=0;a<=H;a++){
  const off=ts.map(t=>(a%t.m)*W);
  for(let w=0;w<W;w++){
   let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];
   for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];
   while(v){const bit=31-Math.clz32(v&-v),b=32*w+bit-H;v&=v-1;
    if(b>H||gcd(a,Math.abs(b))!==1)continue;
    tested++;const A=BigInt(a),B=BigInt(b),y=evaluate(R.f,A,B);if(y<=0n)continue;const z=sqrtInt(y);if(z*z!==y)continue;
    roots++;const hit=reconstructHit(n,M,A,B);if(hit)return {tested,roots,hit}
   }
  }
 }
 return {tested,roots,hit:null}
}

function summary(rows,H,B){
 const models=rows.flatMap(r=>r.models),ready=models.filter(m=>m.reduction),trials=rows.flatMap(r=>r.trials);
 return {targets:rows.length,height:H,contactBound:B,classes:models.length,modelsWithContact:ready.length,newContacts:ready.filter(m=>m.newContact).length,coveredCurves:rows.filter(r=>r.models.some(m=>m.reduction)).length,modelsWithLowerDiscriminant:ready.filter(m=>BigInt(m.reduction.finalDiscriminant)<BigInt(m.reduction.originalDiscriminant)).length,primeReductionSteps:ready.reduce((v,m)=>v+m.reduction.steps,0),neutralChartSteps:ready.reduce((v,m)=>v+m.reduction.neutral,0),searchedModels:trials.length,exactQuarticTests:trials.reduce((v,t)=>v+t.tested,0),rationalQuarticRoots:trials.reduce((v,t)=>v+t.roots,0),newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length}
}

function prepared(row,B,ps){return prepare(row,B,ps).map(m=>m.reduction?{...m,newContact:!row.models[m.index].quartic}:m)}

function run(s35,H=3072,B=512){
 bounds(H,B);const ps=primesTo(10000),rows=[];
 for(const r of s35.rows.filter(r=>r.rank<2)){
  const c=certificate(r.n,r.points);assert(r.rank===1&&c.lower===1&&c.upper===2,"prior certificate");
  const models=prepared(r,B,ps),trials=[],points=r.points.slice();let rank=r.rank,hit=null;
  for(const M of models){if(!M.reduction)continue;const h=search(r.n,M,H);trials.push({modelIndex:M.index,tested:h.tested,roots:h.roots});
   if(h.hit){hit=h.hit;points.push(hit.witness.point);const cert=certificate(r.n,points);assert(cert.lower===2&&cert.upper===2,"new rank certificate");rank=2;break}
  }
  rows.push({n:r.n,previousRank:r.rank,rank,points,models,trials,hit})
 }
 return {summary:summary(rows,H,B),rows}
}

function verifyReport(s35,report){
 const old=s35.rows.filter(r=>r.rank<2),{height:H,contactBound:B}=report.summary;bounds(H,B);const ps=primesTo(10000);
 assert(same(old.map(r=>r.n),report.rows.map(r=>r.n)),"coverage");
 for(let i=0;i<old.length;i++){
  const o=old[i],r=report.rows[i],pre=certificate(o.n,o.points);
  assert(pre.lower===1&&pre.upper===2&&r.previousRank===o.rank&&same(r.points.slice(0,o.points.length),o.points),"prior certificate/prefix");
  assert(same(r.models,prepared(o,B,ps)),"model reconstruction");
  const ready=r.models.filter(m=>m.reduction);assert(r.trials.length<=ready.length&&r.trials.every((t,j)=>t.modelIndex===ready[j].index&&Number.isSafeInteger(t.tested)&&Number.isSafeInteger(t.roots)&&t.roots>=0&&t.tested>=t.roots),"trial accounting");
  const c=certificate(r.n,r.points);assert(c.lower===r.rank&&c.upper===2,"rank certificate");
  if(r.hit){const h=r.hit,[a,b]=h.parameters;assert(Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<=H&&Math.abs(b)<=H&&gcd(a,Math.abs(b))===1&&r.trials.at(-1)?.modelIndex===h.modelIndex&&r.trials.at(-1).roots>=1,"hit bounds");
   const M=ready.find(m=>m.index===h.modelIndex);assert(Boolean(M),"missing hit model");
   assert(same(reconstructHit(r.n,M,BigInt(a),BigInt(b)),h)&&same(r.points.at(-1),h.witness.point)&&r.points.length===o.points.length+1&&r.rank===2,"witness replay");
  }else assert(r.rank===o.rank&&r.points.length===o.points.length&&r.trials.length===ready.length,"unsubstantiated rank/truncated trials");
 }
 assert(same(summary(report.rows,H,B),report.summary),"summary mismatch");return true
}

function selftest(){
 const row={n:41,models:[build(41,[1,2,2],128)]},M=prepared(row,128,primesTo(10000))[0];const h=search(41,M,128).hit;assert(h&&same(reconstructHit(41,M,...h.parameters.map(BigInt)),h)&&certificate(41,[h.witness.point]).lower===1,"E41 control");
 const F=M.base.quartic.map(BigInt),R=unpack(M);let rejected=false;try{checkTransform(F,{...R,scale:R.scale+1n})}catch{rejected=true}assert(rejected,"corrupted scale accepted");return h.witness.point
}

export {run,verifyReport,selftest};

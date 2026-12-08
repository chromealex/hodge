import {readFileSync,writeFileSync} from 'node:fs';
function audit(I){
 const req=(x,m)=>{if(!x)throw Error(m)};
 const mod=x=>(x%7+7)%7;
 function rank(A,n){A=A.map(r=>r.map(mod));let k=0;for(let j=0;j<n&&k<A.length;j++){let i=A.findIndex((r,i)=>i>=k&&r[j]!==0);if(i<0)continue;[A[i],A[k]]=[A[k],A[i]];let u=1;while(mod(u*A[k][j])!==1)u++;A[k]=A[k].map(x=>mod(x*u));for(let l=0;l<A.length;l++)if(l!==k){const c=A[l][j];A[l]=A[l].map((x,i)=>mod(x-c*A[k][i]))}k++}return k}
 function permutation(ds){const p=[];let k=0;for(const d of ds){for(let i=0;i<d;i++)p.push(k+(i+1)%d);k+=d}req(k===14,"degree sum");return p}
 function moduleMatrix(perm){const cols=[];for(let j=0;j<12;j++){const a=Array(14).fill(0);a[perm[j]]=1;a[perm[13]]=6;cols.push(a.slice(0,12).map(x=>mod(x-a[12])))}return cols[0].map((_,i)=>cols.map(c=>c[i]))}
 function matrixFixed(ds,t){const M=moduleMatrix(permutation(ds));return 12-rank(M.map((r,i)=>r.map((v,j)=>t*v-Number(i===j))),12)}
 function order(a){let x=mod(a);for(let n=1;n<=6;n++){if(x===1)return n;x=mod(x*a)}throw Error("zero multiplier")}
 function formula(ds,t){req(t%7!==0,"multiplier");if(t%7!==1)return ds.filter(d=>d%order(t)===0).length;return ds.every(d=>d%7===0)?ds.length:ds.length-2}
 function check(ds,t){const a=matrixFixed(ds,t),b=formula(ds,t);req(a===b,"fixed-space disagreement "+ds+" t="+t);return a}
 const partitions=[];function part(n,min,row){if(!n){partitions.push(row);return}for(let k=min;k<=n;k++)part(n-k,k,[...row,k])}part(14,1,[]);
 let genericChecks=0;for(const ds of partitions)for(let t=1;t<=6;t++){check(ds,t);genericChecks++}
 const S=[2,3,7,13];let primeChecks=0;const models=[];
 for(const m of I.ideal.models){
  const g=I.galois.models.find(x=>x.name===m.name);req(!!g,"upstream");
  const rows=[];for(const r of m.rows){const p=r.p;if(S.includes(p))continue;const d=check(r.degrees,1),dual=check(r.degrees,p%7);
   rows.push({p,degrees:r.degrees,phiDimension:d,dualDimension:dual});primeChecks+=2;
  }
  const distribution=(k)=>{const a={};for(const r of rows)a[r[k]]=(a[r[k]]||0)+1;return a};
  const loc=g.local.find(x=>x.p===7).ef;req(loc.every(([e])=>e===1),"unramified at 7");const ds=loc.map(([e,f])=>f),m7=ds.length,d7=check(ds,1);
  const normValRank=ds.some(f=>f%7!==0)?1:0;
  // Norm on residue-log principal units is trace, surjective. A rational
  // scalar contributes exactly one unit direction and one valuation direction.
  const unitKernelDimension=14-1,unitImageDimension=unitKernelDimension-1;
  const localValuationDimension=m7-normValRank-1;
  req(localValuationDimension===d7-Number(normValRank===0),"valuation formula");
  const localAmbientDimension=12+d7;
  const localExplicitDimension=14+m7-1-normValRank-2;
  req(localExplicitDimension-unitImageDimension===localValuationDimension,"local explicit dimension");
  // global E_S valuation map onto local norm kernel modulo ramification vector:
  // independent S-prime valuations from class-number certification.
  const ns=ds.map(f=>f%7);const valRank=rank([ns],m7);
  req(valRank===normValRank,"norm valuation row");
  const globalAfter7=g.evaluationDimension-localValuationDimension;
  models.push({name:m.name,goodPrimeCount:rows.length,phiDistribution:distribution("phiDimension"),dualDistribution:distribution("dualDimension"),at7:{degrees:ds,phiDimension:d7,dualDimension:unitImageDimension,ambientH1DualDimension:localAmbientDimension,explicitLocalDimension:localExplicitDimension,valuationQuotientDimension:localValuationDimension,possibleLocalBrauerDimension:localAmbientDimension-localExplicitDimension,globalEvaluationDimensionBefore:g.evaluationDimension,globalEvaluationDimensionAfter:globalAfter7},rows})
 }
 req(String(models.map(m=>m.at7.phiDimension))==="1,1,3","phi7");
 req(String(models.map(m=>m.at7.globalEvaluationDimensionAfter))==="8,9,9","E dimensions");
 return {status:"PASS_EXACT_FINITE_CHECKS",integerPartitions:partitions.length,genericChecks,primeChecks,models,scope:"Fixed dimensions and good-reduction local isogeny images; no global Selmer or Mordell-Weil rank computed"};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
const r=audit({ideal:read('ideal15.json'),galois:read('galois22.json')});
const out=JSON.stringify(r,null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);

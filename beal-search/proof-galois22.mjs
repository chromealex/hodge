import {readFileSync,writeFileSync} from 'node:fs';
function audit(I){
 const req=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const inv=(a,p)=>{for(let x=1;x<p;x++)if(mod(a*x,p)===1)return x;throw Error("zero inverse")};
 const mul=(a,b,p)=>a.map(r=>b[0].map((_,j)=>mod(r.reduce((s,x,k)=>s+x*b[k][j],0),p)));
 function rank(M,p,n){M=M.map(r=>r.map(x=>mod(x,p)));let k=0;for(let j=0;j<n&&k<M.length;j++){let i=M.findIndex((r,i)=>i>=k&&r[j]!==0);if(i<0)continue;[M[k],M[i]]=[M[i],M[k]];let u=inv(M[k][j],p);M[k]=M[k].map(x=>mod(x*u,p));for(let i=0;i<M.length;i++)if(i!==k){let c=M[i][j];M[i]=M[i].map((x,t)=>mod(x-c*M[k][t],p))}k++}return k}
 const id=Array.from({length:14},(_,i)=>i),lines=id.map(i=>i===13?[1,0]:[i,1]);
 const act=(m,[a,b])=>{const x=mod(m[0]*a+m[1]*b,13),y=mod(m[2]*a+m[3]*b,13);return y===0?13:mod(x*inv(y,13),13)};
 const perms=new Map(),sq=new Set(Array.from({length:12},(_,i)=>mod((i+1)**2,13)));
 for(let a=0;a<13;a++)for(let b=0;b<13;b++)for(let c=0;c<13;c++)for(let d=0;d<13;d++){const det=mod(a*d-b*c,13);if(!det)continue;const perm=lines.map(v=>act([a,b,c,d],v)),key=perm.join(",");if(perms.has(key))req(perms.get(key).square===sq.has(det),"square class");perms.set(key,{perm,square:sq.has(det)})}
 req(perms.size===2184,"PGL");
 const gens=[[1,1,0,1],[1,0,1,1],[2,0,0,1]].map(m=>lines.map(v=>act(m,v)));
 function generated(gs){const found=new Map([[id.join(","),id]]),queue=[id];for(let i=0;i<queue.length;i++)for(const g of gs){const h=queue[i].map(x=>g[x]),k=h.join(",");if(!found.has(k)){found.set(k,h);queue.push(h)}}return found}
 const psl=generated(gens.slice(0,2)),pgl=generated(gens);
 req(psl.size===1092&&pgl.size===2184&&[...psl.keys()].every(k=>perms.get(k)?.square)&&[...pgl.keys()].every(k=>perms.has(k)),"group generation");
 const stabilizer=[...perms.values()].filter(g=>g.perm[13]===13).length;req(stabilizer===156,"stabilizer");
 const d=12,gram=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>1+Number(i===j)));req(rank(gram,7,d)===d,"pairing");
 const transpose=M=>M[0].map((_,j)=>M.map(r=>r[j]));
 function moduleMatrix(perm){const columns=[];for(let j=0;j<12;j++){const a=Array(14).fill(0);a[perm[j]]=1;a[perm[13]]=6;req(a.reduce((s,x)=>s+x,0)%7===0,"augmentation");columns.push(a.slice(0,12).map(x=>mod(x-a[12],7)))}return transpose(columns)}
 let pairingChecks=0;for(const {perm} of perms.values()){const M=moduleMatrix(perm);req(JSON.stringify(mul(mul(transpose(M),gram,7),M,7))===JSON.stringify(gram),"pairing equivariance");pairingChecks++}
 const U=moduleMatrix(gens[0]),unit=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>Number(i===j))),Uminus=U.map((r,i)=>r.map((v,j)=>mod(v-unit[i][j],7)));req(rank(Uminus,7,d)===12,"13-cycle invariants");
 let power=unit,sum=unit.map(r=>r.map(()=>0));for(let k=0;k<13;k++){sum=sum.map((r,i)=>r.map((v,j)=>mod(v+power[i][j],7)));power=mul(power,U,7)}req(JSON.stringify(power)===JSON.stringify(unit)&&sum.every(r=>r.every(v=>v===0)),"cyclotomic polynomial");
 let o=1,k=7;while(k!==1){k=mod(k*7,13);o++}req(o===12,"order 7");
 const equations=[];for(const M of gens.map(moduleMatrix))for(let i=0;i<d;i++)for(let j=0;j<d;j++){const row=Array(d*d).fill(0);for(let k=0;k<d;k++){row[i*d+k]+=M[k][j];row[k*d+j]-=M[i][k]}equations.push(row)}
 const endomorphismDimension=d*d-rank(equations,7,d*d);req(endomorphismDimension===1,"centralizer");
 const S=[2,3,7,13],models=[];
 for(const [i,b] of I.orders.models.entries()){
  const name=b.name,c=I.class20.models[i],t=I.projective.models[i];
  req(c.name===name&&c.cl7Trivial&&c.quotientCertificateReported&&BigInt(c.classNumberDivides)%7n!==0n&&t.name===name&&t.cycle13.quotientAscending.length===14,"upstream");
  const loc={};for(const p of [2,3,13])loc[p]=b.bad_places.find(x=>x.p===p).places_ef;
  if(i<2){const m=I.local17.models.find(x=>x.name===name);req(m.prime===7&&m.residue_degree===14&&m.orbit.length===14,"inert data");loc[7]=[[1,14]]}else{req(I.local18.name===name&&I.local18.status==="PASS","split data");loc[7]=I.local18.local_degrees.map(f=>[1,f])}
  const primes=S.flatMap(p=>loc[p].map(([e,f])=>({p,e,f})));req(S.every(p=>loc[p].reduce((z,[e,f])=>z+e*f,0)===14),"local degree");
  const normRows=S.map(p=>primes.map(v=>v.p===p?v.f%7:0)),normRank=rank(normRows,7,primes.length),normMissing=S.filter(p=>loc[p].every(([e,f])=>f%7===0));req(normRank===S.length-normMissing.length,"norm rank");
  const brauerRows=[[1,1,1,1],...primes.map(v=>S.map(p=>p===v.p?v.e*v.f%7:0))],brauerKernel=S.length-rank(brauerRows,7,S.length),brauerSupport=S.filter(p=>loc[p].every(([e,f])=>e*f%7===0));req(brauerKernel===Math.max(0,brauerSupport.length-1),"Brauer kernel");
  const unitRank=b.unit_rank,sUnits=unitRank+primes.length;req(unitRank===7,"unit rank");const augmentationH1=sUnits-normRank,evaluationDimension=augmentationH1-S.length;
  models.push({name,local:S.map(p=>({p,ef:loc[p]})),sPrimeCount:primes.length,sUnitDimension:sUnits,normRank,normMissing,augmentationH1,evaluationDimension,evaluationCardinality:String(7n**BigInt(evaluationDimension)),brauerSupport,brauerKernel,H1DimensionRange:[evaluationDimension,evaluationDimension+brauerKernel]})
 }
 req(String(models.map(m=>m.evaluationDimension))==="8,9,12","dimensions");
 return {status:"PASS_EXACT_FINITE_CHECKS",pglOrder:pgl.size,pslOrder:psl.size,lineStabilizer:stabilizer,dimension:d,pairingChecks,order13FixedDimension:d-rank(Uminus,7,d),order7Modulo13:o,endomorphismDimension,models,scope:"Exact finite module and rank audit using certified upstream class-group bounds; not Selmer or rational point classification"}
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
const inputs={orders:read('order16-tests.json'),local17:read('local7-17.json'),local18:read('local7-18-tests.json'),class20:read('class20-tests.json'),projective:read('projective20.json')};
const out=JSON.stringify(audit(inputs),null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);

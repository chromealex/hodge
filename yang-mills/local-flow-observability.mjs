import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {lattice,shift,plaquetteEdges} from "./lattice.mjs";
import {entropy,weightedTail,probability} from "./flow-probability.mjs";
import {weightSum,window} from "./multiscale-flow.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive rational required");return x}

export function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt count");return n}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function expUpperSigned(x){x=rat(x);if(x[0]<=0n)return probability(neg(x)).probabilityUpper;const k=ceilQ(mul(Q(2n),x));return k<=4096n?Q(1n<<k):null}

export function buffer(time,cost,target){
 time=nn(time);cost=nn(cost);count(target);
 if(cmp(cost,Q(1n,16n))>0)throw Error("buffer certificate needs C <=1/16");
 const R=ceilQ(mul(Q(24n),time))+target+5n,logFactor=add(cost,sub(mul(Q(22n),time),Q(R))),raw=mul(mul(Q(22n),time),expUpperSigned(logFactor)),upper=time[0]===0n?Q(0n):min(raw,probability(Q(target)).probabilityUpper);
 return {time,cost,target,R,rawLeakageUpper:raw,leakageUpper:upper,analyticLeakageLogFactor:logFactor,symbolicLeakageExponent:target,scope:"full minus zero-extended principal-block backward propagator on output X; actual local form bounds required, outside arbitrary"};
}

export function momentBudget(time,cost,distance,leakage,rate,p=2){
 time=nn(time);cost=nn(cost);leakage=nn(leakage);rate=nn(rate);if(cmp(cost,Q(1n))>=0||!Number.isSafeInteger(p)||p<1||p>64)throw Error("C<1 and p in 1..64 required");
 if(distance!==null)count(distance);
 const exponent=distance===null?Q(0n):time[0]?min(div(Q(distance*distance),mul(Q(88n),time)),Q(distance,2n)):null;
 const growth=div(Q(1n),sub(Q(1n),cost)),near=exponent===null?Q(0n):mul(growth,probability(exponent).probabilityUpper),good=pow(add(near,leakage),p),badLog=sub(mul(Q(16n*BigInt(p)),time),rate),bad=expUpperSigned(badLog);
 return {time,cost,distance,p,leakage,rate,localDistanceExponent:exponent,goodMomentUpper:good,badMomentLogUpper:badLog,badMomentUpper:bad,totalMomentUpper:bad===null?null:add(good,bad),rareContributionDecays:badLog[0]<0n,scope:"expected pth power of derivative operator bound per specified local output; multiply by uniform output gradient norm^p for a scalar invariant observable"};
}

export function localPlan(N,M=1n,distance=N,target=N,p=2,K=24){
 count(N,4n);count(M);count(distance);count(target);
 if((N&(N-1n))!==0n||N.toString(2).length>128)throw Error("dyadic N, at most 128 scales");
 if(!Number.isSafeInteger(p)||p<1||p>64)throw Error("moment order 1..64");
 const beta=Q(10n**18n*N**4n),e=entropy(beta,[N,N,N],K),levels=N.toString(2).length,rows=[];let T=Q(0n),C=Q(0n);
 for(let j=0;j<levels;j++){const ell=1n<<BigInt(j),eta=Q(ell,2n*N),w=window(ell,eta,Q(0n)),energy=w.initialWeightedEnergyUpperRequired,tail=weightedTail(beta,e.entropyUpper,weightSum(ell).weightSumUpper,energy);T=add(T,w.duration);C=add(C,w.growthCostUpper);rows.push({ell,eta,energy,rawRate:sub(tail.charge,tail.cost),cumulativeTime:T})}
 const b=buffer(T,C,target),bases=M*(2n*b.R+1n)**3n,checks=BigInt(levels)*bases,unionLog=Q(ceilLog2(checks)),minRate=rows.map(r=>r.rawRate).reduce(min),rate=max(Q(0n),sub(minRate,unionLog)),failure=probability(rate),moment=momentBudget(T,C,distance,b.leakageUpper,rate,p),globalDerivative=momentBudget(T,C,null,b.leakageUpper,rate,p);
 if(cmp(e.entropyUpper,Q(22n))>0||cmp(minRate,Q(100000000n*N*N))<0||cmp(T,Q(4n*N*N-1n,48n))!==0||cmp(C,Q(2n*N-1n,32n*N))!==0)throw Error("explicit mesoscopic constants failed");
 return {N,M,distance,target,p,K,beta,entropyUpper:e.entropyUpper,minimumSpatialExtent:N,levels,rows,time:T,cost:C,buffer:b,localBaseCountUpper:bases,localChecksUpper:checks,unionLogUpper:unionLog,minimumRateLower:minRate,failure,moment,globalDerivative,highProbabilityNontrivial:rate[0]>0n,volumeFactorAbsent:true,physicalTimeRegularityCertified:false,physicalGapCertified:false,continuumCertified:false,scope:"actual stationary Wilson slice, extents divisible by four and >=N; fixed or specified local observation support; no union over whole torus"};
}

export function verifyLocalPlan(N,M,d,target,p,c){try{return serialize(c)===serialize(localPlan(N,M,d,target,p,c.K))}catch{return false}}

export function solve(A,b){
 const n=b.length,W=A.map((r,i)=>[...r,b[i]]);
 for(let k=0;k<n;k++){let j=k;while(j<n&&!W[j][k][0])j++;if(j===n)throw Error("singular");[W[k],W[j]]=[W[j],W[k]];const pivot=W[k][k];W[k]=W[k].map(x=>div(x,pivot));for(let i=0;i<n;i++)if(i!==k){const a=W[i][k];W[i]=W[i].map((x,j)=>sub(x,mul(a,W[k][j])))}}
 return W.map(r=>r[n])
}

export function ringAudit(n,mu,potential,inside){
 if(!Number.isSafeInteger(n)||n<4||n>32||!Array.isArray(potential)||potential.length!==n||!Array.isArray(inside)||inside.length!==n||inside.some(x=>typeof x!=="boolean")||!inside.some(Boolean))throw Error("finite scalar ring budget");
 mu=pos(mu);potential=potential.map(nn);
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?add(mu,Q(2n)):j===(i+1)%n||j===(i+n-1)%n?Q(-1n):Q(0n))),V=potential.map((v,i)=>inside[i]?v:Q(0n)),full=solve(A,potential),local=solve(A,V),eta=full.filter((_,i)=>inside[i]).reduce(max),localMax=local.reduce(max),supportMax=local.filter((_,i)=>inside[i]).reduce(max),v=inside.map((x,i)=>x?Q(BigInt(i%5-2),3n):Q(0n)),form=sum(v.map((x,i)=>mul(x,sum(A[i].map((a,j)=>mul(a,v[j])))))),pot=sum(v.map((x,i)=>mul(V[i],pow(x,2))));
 if(local.some((x,i)=>x[0]<0n||cmp(x,full[i])>0)||cmp(localMax,supportMax)!==0||cmp(localMax,eta)>0||cmp(pot,mul(eta,form))>0)throw Error("localized resolvent maximum principle/form failed");
 return {n,mu,potential,inside,fullResolvent:full,restrictedResolvent:local,localWitnessUpper:eta,restrictedMaximum:localMax,trialEnergy:form,trialPotential:pot,verified:true,scope:"exact rational scalar-ring diagnostic; not actual SU(2) ensemble"}
}

export function geometryAudit(shape,targets,R){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<4)||shape.reduce((a,b)=>a*b,1)>512||!Number.isSafeInteger(R)||R<0||R>64)throw Error("finite geometry budget");
 const L=lattice(shape);if(!Array.isArray(targets)||!targets.length||targets.some(e=>!Number.isSafeInteger(e)||e<0||e>=L.edges)||new Set(targets).size!==targets.length)throw Error("distinct target links");
 const adj=Array.from({length:L.edges},()=>new Set()),vertices=Array.from({length:L.sites},()=>[]);
 function join(ids){for(const i of ids)for(const j of ids)if(i!==j)adj[i].add(j)}
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++){const e=3*x+mu;vertices[x].push(e);vertices[shift(L,x,mu)].push(e)}
 for(const ids of vertices)join(ids);
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++)join(plaquetteEdges(L,x,mu,nu));
 const dist=Array(L.edges).fill(-1),queue=[...targets];targets.forEach(e=>dist[e]=0);
 for(let k=0;k<queue.length;k++)for(const j of adj[queue[k]])if(dist[j]<0){dist[j]=dist[queue[k]]+1;queue.push(j)}
 const region=dist.flatMap((d,i)=>d<=R?[i]:[]),boundary=region.filter(i=>[...adj[i]].some(j=>dist[j]>R)),bases=new Set(region.map(i=>Math.floor(i/3))),bound=targets.length*(2*R+1)**3;
 if(dist.some(d=>d<0)||adj.some(a=>a.size>22)||boundary.some(i=>dist[i]<R)||bases.size>bound)throw Error("local graph invariant");
 return {shape,targets,R,regionLinks:region.length,boundaryLinks:boundary.length,boundaryDistanceLower:boundary.length?Math.min(...boundary.map(i=>dist[i])):null,localBases:bases.size,baseCountUpper:bound,maximumGraphDegree:Math.max(...adj.map(a=>a.size)),verified:true};
}

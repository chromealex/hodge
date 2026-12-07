import { Q,add,sub,mul,div,cmp,pow,serialize } from "./two-plaquettes.mjs";
import {face,edges,clusterCertificate} from "./clusters.mjs";

export function ceilPositive(x){if(x[0]<0n)throw Error("nonnegative rational required");return (x[0]+x[1]-1n)/x[1]}

export function markedCertificate(p,q,K=24,weightP=5n,weightQ=4n,sourceLinksA=4,sourceLinksB=4){
 if(![sourceLinksA,sourceLinksB].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000000))throw Error("source support counts in [0,10^9] required");
 const ordinary=clusterCertificate(p,q,K,weightP,weightQ),base={beta:ordinary.beta,K,weight:ordinary.weight,sourceLinksA,sourceLinksB,ordinary,minimumSpatialExtent:16,minimumTimeExtent:16,continuumCertified:false};
 if(!ordinary.certified||cmp(ordinary.weight,Q(1n))<=0)return {...base,certified:false,physicalGapCertified:false,reason:"strict weighted ordinary KP criterion with w>1 required"};
 const {a,t,animalRatio,rootedActivityUpper:B,kpUpperPerFace}=ordinary,slack=sub(a,kpUpperPerFace),eta=div(slack,Q(2n)),sourceNeighbors=[6n*BigInt(sourceLinksA),6n*BigInt(sourceLinksB)],L=sourceNeighbors[0]+sourceNeighbors[1],Dmax=sourceNeighbors[0]>=sourceNeighbors[1]?sourceNeighbors[0]:sourceNeighbors[1],animalSum=div(t,sub(Q(1n),animalRatio)),A=1n+ceilPositive(mul(Q(Dmax),B)),k=2n*A+ceilPositive(mul(Q(2n*L),animalSum)),deltaMantissa=div(eta,Q(4n)),markedSumUpper=mul(Q(3n,4n),eta),faceBudget=add(kpUpperPerFace,markedSumUpper),sourceBudget=add(mul(Q(Dmax),B),markedSumUpper);
 if(cmp(faceBudget,a)>=0||cmp(sourceBudget,Q(A))>=0)throw Error("marked KP budget not strict");
 const inverseW=div(Q(1n),ordinary.weight),ratio=pow(inverseW,4),gap=mul(Q(4n),sub(Q(1n),inverseW)),prefactor=div(Q(16n*A),mul(eta,eta));
 return {...base,certified:true,physicalGapCertified:true,slack,eta,sourceNeighbors,allNeighborSlotsUpper:L,rootedAnimalSumUpper:animalSum,sourceBudgetA:A,sourceAmplitude:{mantissa:deltaMantissa,dyadicDenominatorExponent:k},markedSumUpper,faceKPUpper:faceBudget,sourceKPUpper:sourceBudget,minimumFacesPerTimeStep:4,correlationPrefactor:{mantissa:prefactor,dyadicNumeratorExponent:2n*k},transferRatioUpper:ratio,dimensionlessGapLower:gap,analyticGap:"4 log(w)",reason:"marked weighted KP comparison and temporal-cycle bound"};
}

export function verify(p,q,c){try{return serialize(c)===serialize(markedCertificate(p,q,c.K,c.weight[0],c.weight[1],c.sourceLinksA,c.sourceLinksB))}catch{return false}}

export function correlationTail(c,n){if(!c.certified||!Number.isSafeInteger(n)||n<1||n>4096)throw Error("certified marked bound and distance in [1,4096] required");return {distance:n,minimumFaceCount:4*n,mantissa:mul(c.correlationPrefactor.mantissa,pow(c.transferRatioUpper,n)),dyadicNumeratorExponent:c.correlationPrefactor.dyadicNumeratorExponent,normalizedObservables:true}}

export function mod(a,n){return ((a%n)+n)%n}

export function validTorus(shape,N){if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<4)||!Number.isSafeInteger(N)||N<3||N>1000000)throw Error("spatial extents >=4 and time extent in [3,10^6] required")}

export function canonicalFace(f,shape,N){validTorus(shape,N);const a=face(f.x,f.a,f.b);return {...a,x:a.x.map((v,i)=>mod(v,i===3?N:shape[i]))}}

export function slabAudit(faces,shape,N){validTorus(shape,N);if(!Array.isArray(faces)||faces.length>100000)throw Error("face budget");const seen=new Set(),slabs=new Map();for(const raw of faces){const f=canonicalFace(raw,shape,N),id=f.x.join(",")+":"+f.a+","+f.b;if(seen.has(id))throw Error("duplicate periodic face");seen.add(id);if(f.b!==3)continue;const t=f.x[3],u=f.x.slice(0,3),v=[...u];v[f.a]=mod(v[f.a]+1,shape[f.a]);if(!slabs.has(t))slabs.set(t,{count:0,degree:new Map()});const s=slabs.get(t);s.count++;for(const x of [u,v]){const k=x.join(",");s.degree.set(k,(s.degree.get(k)||0)+1)}}const summary=[...slabs].sort(([a],[b])=>a-b).map(([time,s])=>({time,faces:s.count,singletonTemporalLinks:[...s.degree.values()].filter(n=>n===1).length}));return {slabs:summary,temporalFaces:summary.reduce((a,s)=>a+s.faces,0),noSingletonTemporalLinks:summary.every(s=>s.singletonTemporalLinks===0),cycleLengthBound:summary.every(s=>s.singletonTemporalLinks>0||s.faces>=4)}}

export function temporalCutAudit(polymers,shape,N,timeA,timeB){validTorus(shape,N);if(!Array.isArray(polymers)||polymers.length>10000||![timeA,timeB].every(t=>Number.isSafeInteger(t)&&t>=0&&t<N)||timeA===timeB)throw Error("distinct source times and polymer array required");const audit=polymers.map(F=>slabAudit(F,shape,N)),active=new Set(audit.flatMap(a=>a.slabs.map(s=>s.time))),seen=new Set(),stack=[timeA];while(stack.length){const t=stack.pop();if(seen.has(t))continue;seen.add(t);const prev=mod(t-1,N);if(active.has(t))stack.push(mod(t+1,N));if(active.has(prev))stack.push(prev)}const d=Math.min(mod(timeA-timeB,N),mod(timeB-timeA,N)),connected=seen.has(timeB),nonzeroCandidate=audit.every(a=>a.noSingletonTemporalLinks&&a.cycleLengthBound),total=audit.reduce((s,a)=>s+a.temporalFaces,0);if(connected&&nonzeroCandidate&&total<4*d)throw Error("temporal lower bound violated");return {distance:d,connectedTimeProjection:connected,necessaryTemporalCondition:nonzeroCandidate,activeSlabs:[...active].sort((a,b)=>a-b),totalTemporalFaces:total,minimumTemporalFaces:connected&&nonzeroCandidate?4*d:null,polymerAudits:audit}}

export function tubeFaces(base,mu,nu,n){if(!Number.isSafeInteger(n)||n<1||n>4096||![mu,nu].every(a=>Number.isInteger(a)&&a>=0&&a<3)||mu===nu)throw Error("invalid tube");const f=face(base,mu,nu),out=[];for(let t=0;t<n;t++)for(const e of edges(f)){const [v,a]=e.split(":"),x=v.split(",").map(Number);x[3]+=t;out.push(face(x,Number(a),3))}return out}

import {Q,add,sub,mul,div,cmp,pow,neg,min,max,isqrt,serialize} from "./two-plaquettes.mjs";
import {logBounds,uvCertificate} from "./uv-bridge.mjs";
import {lattice,plaquetteEdges} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive rational required");return x}

export function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt count");return n}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilSqrt(x){x=nn(x);const r=isqrt(x[0]/x[1]);return r*r*x[1]===x[0]?r:r+1n}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function shapeCheck(shape,dim){if(!Array.isArray(shape)||shape.length!==dim||shape.some(n=>typeof n!=="bigint"||n<4n||n%4n))throw Error("periodic extents must be BigInts divisible by four");return [...shape]}

export function betaCheck(b){b=pos(b);if(cmp(b,Q(8n))<0)throw Error("beta >=8 required");return b}

export function outwardUp(x,bits=64){x=nn(x);const D=1n<<BigInt(bits);return Q(ceilQ(mul(x,Q(D))),D)}

export function probability(rate){rate=max(Q(0n),rat(rate));const k=rate[0]/rate[1],dyadic=Q(1n,1n<<(k>256n?256n:k));return {rateLower:rate,dyadicExponent:k,probabilityUpper:min(dyadic,div(Q(1n),add(Q(1n),rate)))}}

export function entropy(beta,shape,K=24){
 beta=betaCheck(beta);if(![3,4].includes(shape?.length))throw Error("three spatial or four spacetime extents required");shape=shapeCheck(shape,shape.length);
 if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");
 const V=shape.reduce((x,y)=>x*y,1n),stationary=shape.length===3,l2=logBounds(Q(2n),K)[1],lb=logBounds(div(beta,Q(8n)),K)[1],inverseSum=sum(shape.map(n=>Q(1n,n))),B=outwardUp(add(add(Q(1n),mul(add(Q(6n),stationary?Q(0n):Q(2n,V)),l2)),mul(Q(1n,4n),mul(inverseSum,lb))));
 return {beta,shape,K,V,stationary,entropyUpper:B,...momentParameters(beta,B),physicalGapCertified:false,continuumCertified:false,scope:stationary?"zero-temperature physical spatial slice, fixed spatial torus time limit":"full unfixed periodic four-dimensional Wilson measure"};
}

export function momentParameters(beta,B){beta=betaCheck(beta);B=nn(B);return {chernoffSlope:mul(Q(7n,8n),beta),defectThreshold:div(mul(Q(768n,7n),B),beta),jointRateCoefficient:mul(Q(7n,32n),beta),mgfParameter:mul(Q(7n,64n),beta),mgfCostPerUnitWeight:add(mul(Q(12n),B),Q(1n))}}

export function mixedTail(beta,B,thresholds){
 if(!Array.isArray(thresholds)||thresholds.length>100000)throw Error("threshold list budget");
 const p=momentParameters(beta,B),d=thresholds.map(nn);if(d.some(x=>cmp(x,Q(2n))>0))throw Error("defect thresholds <=2 required");
 const excess=sum(d.map(x=>max(Q(0n),sub(x,p.defectThreshold)))),rate=mul(p.jointRateCoefficient,excess);
 return {beta,B,thresholds:d,parameters:p,totalExcess:excess,...probability(rate),scope:"actual simultaneous upper-tail bound, not independence or arbitrary conditional stochastic domination"};
}

export function weightedTail(beta,B,W,x){
 W=nn(W);x=nn(x);const p=momentParameters(beta,B),charge=mul(p.mgfParameter,x),cost=mul(p.mgfCostPerUnitWeight,W);
 return {beta,B,W,x,parameters:p,charge,cost,...probability(sub(charge,cost)),scope:"actual initial weighted sum of defects with each weight in [0,1] and sum <=W"};
}

export function heatWeight(s,faceCount=null){
 s=nn(s);if(faceCount!==null)count(faceCount);
 if(!s[0])return {s,L:1n,theta:Q(1n,8n),weightSumUpper:Q(1n),infiniteWeightSumUpper:Q(1n),growthUpper:Q(1n),growthExponentUpper:Q(0n)};
 const L=ceilSqrt(s),theta=Q(1n,8n*L),shell=mul(Q(24n),div(mul(add(Q(1n),theta),add(Q(2n),theta)),pow(theta,3))),W=mul(Q(3n),add(add(Q(1n),shell),div(Q(2n),theta)));
 return {s,L,theta,weightSumUpper:faceCount===null?W:min(W,Q(faceCount)),infiniteWeightSumUpper:W,growthUpper:Q(3n),growthExponentUpper:mul(Q(64n),mul(pow(theta,2),s))};
}

export function historyFromB(beta,B,s,delta,faceCount=null){
 beta=betaCheck(beta);B=nn(B);s=nn(s);delta=pos(delta);if(cmp(delta,Q(2n))>0)throw Error("chord threshold <=2 required");
 const p=momentParameters(beta,B),w=heatWeight(s,faceCount),d=div(pow(delta,2),Q(2n)),x=div(d,w.growthUpper),charge=mul(p.mgfParameter,x),cost=mul(p.mgfCostPerUnitWeight,w.weightSumUpper),raw=sub(charge,cost),rate=max(Q(0n),div(raw,w.weightSumUpper));
 return {beta,B,s,delta,faceCount,parameters:p,weights:w,defectThreshold:d,initialWeightedEnergyNecessary:x,charge,cost,rawSingleFaceRate:raw,singleFace:probability(raw),jointRatePerFace:rate,localIntegratedChordUpperOnGoodEvent:mul(s,delta),actualProbabilityBound:true,globalPhysicalFlowCertified:false,physicalGapCertified:false,continuumCertified:false,scope:"bad face means its chord reaches delta at ANY time in [0,s] along actual nonlinear spatial flow"};
}

export function history(beta,shape,s,delta,K=24){const e=entropy(beta,shapeCheck(shape,3),K);return {entropy:e,...historyFromB(e.beta,e.entropyUpper,s,delta,3n*e.V)}}

export function verifyHistory(beta,shape,s,delta,c){try{return serialize(c)===serialize(history(beta,shape,s,delta,c.entropy.K))}catch{return false}}

export function historySet(c,m,K=24){
 count(m);if(c.faceCount!==null&&m>c.faceCount)throw Error("set exceeds number of spatial faces");
 const W=c.weights.weightSumUpper,overlap=min(Q(m),W),joint=probability(div(mul(Q(m),c.rawSingleFaceRate),overlap)),union=probability(sub(c.singleFace.rateLower,logBounds(Q(m),K)[1]));
 return {m,overlapUpper:overlap,joint,anyBad:union,allGoodIntegratedMaximumUpper:c.localIntegratedChordUpperOnGoodEvent,scope:"joint means all specified distinct faces are bad histories; anyBad controls maximum over that set"};
}

export function clusterFromRate(rate,j,logCountUpper=Q(0n),K=24){
 rate=nn(rate);count(j);logCountUpper=nn(logCountUpper);const animalLog=logBounds(Q(48n),K)[1],raw=sub(sub(mul(Q(j),rate),mul(Q(j-1n),animalLog)),logCountUpper);
 return {j,animalBase:48,animalLogUpper:animalLog,logCountUpper,netRateLower:raw,...probability(raw),exponentialInSize:cmp(rate,animalLog)>0,scope:"connected cluster in the spatial face graph of bad histories; volume factor included if requested"};
}

export function cluster(c,j,anywhere=false,K=24){
 count(j);if(typeof anywhere!=="boolean"||c.faceCount===null||j>c.faceCount)throw Error("compatible finite spatial count required");
 const b=clusterFromRate(c.jointRatePerFace,j,anywhere?logBounds(Q(c.faceCount),K)[1]:Q(0n),K);return {anywhere,...b};
}

export function exceptionalFraction(c,fraction){
 fraction=pos(fraction);if(cmp(fraction,Q(1n))>0)throw Error("fraction <=1 required");
 return {fraction,expectedFractionUpper:c.singleFace.probabilityUpper,probabilityFractionAtLeastUpper:min(Q(1n),div(c.singleFace.probabilityUpper,fraction)),scope:"linearity and Markov; no independence or global absence of bad histories"};
}

export function smallBall(beta,delta){
 beta=betaCheck(beta);delta=nn(delta);if(cmp(delta,Q(1n))>0)throw Error("chord radius <=1 required");
 const density=mul(Q(16n),pow(add(Q(1n),mul(Q(6n),beta)),2)),upper=min(Q(1n),mul(density,pow(delta,3)));
 return {beta,delta,conditionalDensityUpper:density,probabilityUpper:upper,scope:"actual single raw plaquette small-ball upper, all raw exterior of one constituent link fixed; also stationary physical marginal"};
}

export function smoothStart(beta,a,K){
 a=pos(a);K=pos(K);const delta=mul(K,pow(a,2));if(cmp(delta,Q(1n))>0)throw Error("K*a^2 <=1 required");
 return {a,K,...smallBall(beta,delta),scope:"probability upper for initial maximum chord <=K*a^2, by one face; not an obstruction to bounded integrated curvature after an initial transient"};
}

export function mesoscopicUV(N,K=24){
 count(N,2n);const beta=Q(N**12n),s=Q(N*N),delta=Q(1n,N**3n),j=N**11n,u=uvCertificate(Q(8n),beta,Q(1n),K);
 if(!u.certified)return {N,beta,certified:false,reason:"conditional UV enclosure failed"};
 const entropyUpper=entropy(beta,[4n,4n,4n],K).entropyUpper,c=historyFromB(beta,entropyUpper,s,delta),l2=logBounds(Q(2n),K)[1],logCount=add(logBounds(Q(3n),K)[1],mul(Q(3n*(u.dyadicLevelInterval[1]>2n?u.dyadicLevelInterval[1]:2n)),l2)),cl=clusterFromRate(c.jointRatePerFace,j,logCount,K),logA=neg(u.logInverseSpacingRatio[0]),diam=add(logA,logBounds(Q(j),K)[1]),time=add(mul(Q(2n),logA),logBounds(s,K)[1]);
 return {N,beta,K,s,delta,j,certified:true,conditionalOnUV:true,actualTrajectoryCertified:false,entropyUpper,history:c,anywhereCluster:cl,logClusterDiameterRelativeToA0Upper:diam,logPhysicalFlowTimeRelativeToA0SquaredUpper:time,localIntegratedMaximumUpper:c.localIntegratedChordUpperOnGoodEvent,fixedPhysicalFlowTimeCertified:false,continuumCertified:false,scope:"conditional fixed physical coarse box, mesoscopic window shrinking in physical units; not a physical-time smoothing theorem"};
}

export function verifyUV(N,c){try{return serialize(c)===serialize(mesoscopicUV(N,c.K))}catch{return false}}

export function mod(a,n){return ((a%n)+n)%n}

export function mixedAudit(beta,shape,records,K=24){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<4||n%4)||!Array.isArray(records)||!records.length||records.length>10000)throw Error("finite mixed threshold audit budget");
 const e=entropy(beta,shape.map(BigInt),K),rows=records.map(r=>{const f=r.face;if(!Array.isArray(f)||f.length!==6||f.some(x=>!Number.isSafeInteger(x))||f[4]<0||f[5]>3||f[4]>=f[5])throw Error("invalid face");const d=nn(r.defect);if(cmp(d,Q(2n))>0)throw Error("defect <=2");return {f:[...f.slice(0,4).map((x,i)=>mod(x,shape[i])),f[4],f[5]],d,charge:max(Q(0n),sub(mul(e.chernoffSlope,d),mul(Q(96n),e.entropyUpper)))}});
 if(new Set(rows.map(r=>r.f.join(","))).size!==rows.length)throw Error("duplicate face");
 const total=sum(rows.map(r=>r.charge)),origins=[];
 for(let mask=0;mask<16;mask++){
  const o=Array.from({length:4},(_,i)=>(mask>>i)&1),tiles=new Map();let w=Q(0n),eligible=0;
  for(const r of rows){const a=r.f.slice(0,4).map((x,i)=>mod(x-o[i],shape[i]));if(a.some((x,i)=>i!==r.f[4]&&i!==r.f[5]&&x%2!==1))continue;eligible++;w=add(w,r.charge);const id=a.map(x=>Math.floor(x/2)).join(",");tiles.set(id,add(tiles.get(id)||Q(0n),r.d))}
  const tileRate=sum([...tiles.values()].map(d=>max(Q(0n),sub(mul(e.chernoffSlope,d),mul(Q(96n),e.entropyUpper)))));if(cmp(tileRate,w)<0)throw Error("tile grouping lower failed");
  origins.push({origin:o,eligible,charge:w,tileRate});
 }
 const best=origins.reduce((a,b)=>cmp(a.charge,b.charge)>=0?a:b);
 if(cmp(sum(origins.map(o=>o.charge)),mul(Q(4n),total))!==0||cmp(best.charge,div(total,Q(4n)))<0)throw Error("weighted origin average failed");
 return {entropy:e,origins,best,total,analyticRateLower:div(total,Q(4n)),verified:true};
}

export function geometryAudit(shape,theta=Q(1n,8n)){
 theta=pos(theta);if(cmp(theta,Q(1n))>0||!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<4||n%4)||shape.reduce((a,b)=>a*b,1)>512)throw Error("finite spatial face audit budget");
 const L=lattice(shape),faces=[],incident=Array.from({length:L.edges},()=>[]);
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){const ids=plaquetteEdges(L,x,mu,nu),idx=faces.length;faces.push({x,ids});for(const e of ids)incident[e].push(idx)}
 const adj=faces.map((f,i)=>[...new Set(f.ids.flatMap(e=>incident[e]).filter(j=>j!==i))]),dist=Array(faces.length).fill(-1),queue=[0];dist[0]=0;
 for(let i=0;i<queue.length;i++)for(const j of adj[queue[i]])if(dist[j]<0){dist[j]=dist[queue[i]]+1;queue.push(j)}
 const coords=x=>shape.map((n,j)=>Math.floor(x/L.strides[j])%n),r=div(Q(1n),add(Q(1n),theta)),W=sum(dist.map(d=>pow(r,d))),upper=mul(Q(3n),add(add(Q(1n),div(mul(Q(24n),mul(add(Q(1n),theta),add(Q(2n),theta))),pow(theta,3))),div(Q(2n),theta)));
 if(dist.some(d=>d<0)||adj.some(x=>x.length>12)||faces.some((f,i)=>Math.max(...coords(f.x).map((x,j)=>Math.min(x,shape[j]-x)))>dist[i])||cmp(W,upper)>0)throw Error("spatial weight envelope failed");
 return {shape,faceCount:faces.length,degreeUpper:12,rationalWeightSum:W,shellUpper:upper,verified:true};
}

export function orthantAudit(table,reference,coefficients){
 if(!Array.isArray(reference)||reference.length<1||reference.length>6||!Array.isArray(table)||table.length!==2**reference.length||!Array.isArray(coefficients)||coefficients.length!==reference.length)throw Error("finite orthant audit budget");
 const p=reference.map(nn),w=table.map(nn),c=coefficients.map(nn),n=p.length;if(p.some(x=>cmp(x,Q(1n))>0)||cmp(sum(w),Q(1n)))throw Error("probabilities required");
 let actual=Q(0n),bound=Q(1n);for(let i=0;i<n;i++)bound=mul(bound,add(Q(1n),mul(p[i],c[i])));
 for(let mask=0;mask<w.length;mask++){let upper=Q(1n),moment=Q(0n),value=Q(1n);for(let i=0;i<n;i++)if(mask&(1<<i)){upper=mul(upper,p[i]);value=mul(value,add(Q(1n),c[i]))}for(let j=0;j<w.length;j++)if((j&mask)===mask)moment=add(moment,w[j]);if(cmp(moment,upper)>0)throw Error("upper orthant hypothesis false");actual=add(actual,mul(w[mask],value))}
 if(cmp(actual,bound)>0)throw Error("product inequality failed");return {actual,bound,verified:true,scope:"finite binary upper orthant diagnostic; not a Wilson integration"};
}

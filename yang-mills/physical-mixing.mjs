import { Q, add, sub, mul, div, cmp, pow, min, max, isqrt, serialize } from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {improvedIncidence} from "./overlap.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair with positive denominator required");return Q(x[0],x[1])}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function ratio(x){const r=nonnegative(x);if(cmp(r,Q(1n))>=0)throw Error("ratio in [0,1) required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(bits){if(!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("sqrt precision 16..256 required")}

export function sqrtLower(x,bits=64){
 x=nonnegative(x);precision(bits);
 const a=isqrt(x[0]),b=isqrt(x[1]);
 if(a*a===x[0]&&b*b===x[1])return Q(a,b);
 const D=1n<<BigInt(bits);return Q(isqrt(x[0]*D*D/x[1]),D);
}

export function ratioBudget(r){
 r=ratio(r);const d=sub(Q(1n),r),r2=pow(r,2);
 return {r,requiredSliceConstantUpper:div(add(Q(1n),r2),pow(d,2)),maximumInfluenceEquivalent:div(mul(Q(2n),r),add(Q(1n),r2)),conditional:true,scope:"sufficient upper budget for a proven physical stationary-path slice variance factorization constant"};
}

export function sliceCertificate(C,L=Q(1n),bits=64){
 C=positive(C);L=positive(L);precision(bits);if(cmp(C,Q(1n))<0)throw Error("slice factorization constant must be >=1");
 const q=sub(Q(1n),div(Q(1n),C)),s=sqrtLower(sub(Q(1n),pow(q,2)),bits),r=div(q,add(Q(1n),s)),gap=div(sub(Q(1n),r),L);
 return {C,L,bits,equivalentInfluence:q,sqrtLower:s,excitedRatioUpper:r,physicalGapRationalLower:gap,physicalGapLogLower:r[0]===0n?null:div(logBounds(div(Q(1n),r),20)[0],L),conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"requires actual physical stationary-path slice variance factorization for additive centered observables, at time step <= L"};
}

export function verifySlice(C,L,c){try{return serialize(c)===serialize(sliceCertificate(C,L,c.bits))}catch{return false}}

export function decimatedCertificate(C,B,a,bits=64){
 integer(B,1n);a=positive(a);
 const L=mul(Q(B),a),c=sliceCertificate(C,L,bits);
 return {B,a,physicalTimeStep:L,certificate:c,conditional:true,continuumCertified:false,scope:"exact time power on the entire physical orbit space; no spatial compression"};
}

export function massBudget(L,m){
 L=positive(L);m=positive(m);
 const t=mul(L,m),r=sub(Q(1n),t),ok=r[0]>=0n;
 return {L,m,targetDimensionlessLower:t,certifiedPossibleByRationalCriterion:ok,maximumSliceConstant:ok?ratioBudget(r).requiredSliceConstantUpper:null,conditional:true,scope:"sufficient budget using -log r >= 1-r, not a necessary mass-gap condition"};
}

export function susceptibility(r,M){
 r=ratio(r);if(!Number.isSafeInteger(M)||M<1||M>4096)throw Error("finite window length in [1,4096] required");
 let sum=Q(BigInt(M)),p=Q(1n);for(let j=1;j<M;j++){p=mul(p,r);sum=add(sum,mul(Q(BigInt(2*(M-j))),p))}
 const residual=div(sub(Q(1n),pow(r,2)),add(Q(1n),pow(r,2))),normalized=div(sum,Q(BigInt(M)));
 return {r,M,variance:sum,variancePerSlice:normalized,twoNeighborResidualUpper:residual,necessarySliceConstantLower:div(normalized,residual),infiniteWindowNecessaryLower:ratioBudget(r).requiredSliceConstantUpper};
}

export function transition(r,x,y){return div(add(Q(1n),mul(r,Q(x*y))),Q(2n))}

export function binaryBridge(r){
 r=ratio(r);const values=[-1n,1n];let expectedVariance=Q(0n),secondMoment=Q(0n),meanError=Q(0n),mass=Q(0n);
 for(const x of values)for(const z of values){
  const wm=mul(Q(1n,2n),mul(transition(r,x,-1n),transition(r,-1n,z))),wp=mul(Q(1n,2n),mul(transition(r,x,1n),transition(r,1n,z))),w=add(wm,wp),mean=div(sub(wp,wm),w),prediction=div(mul(r,Q(x+z)),add(Q(1n),pow(r,2)));
  mass=add(mass,w);meanError=max(meanError,max(sub(mean,prediction),sub(prediction,mean)));secondMoment=add(secondMoment,mul(w,pow(mean,2)));expectedVariance=add(expectedVariance,mul(w,sub(Q(1n),pow(mean,2))));
 }
 return {r,mass,conditionalMeanError:meanError,conditionalMeanSquared:secondMoment,expectedConditionalVariance:expectedVariance,analyticResidual:div(sub(Q(1n),pow(r,2)),add(Q(1n),pow(r,2))),sharpAdditiveSliceConstant:ratioBudget(r).requiredSliceConstantUpper,scope:"stationary binary reversible Markov chain; exact triple law, not Yang-Mills"};
}

export function orbitKernelAudit(P,labels){
 if(!Array.isArray(P)||P.length<1||P.length>64||P.some(row=>!Array.isArray(row)||row.length!==P.length)||!Array.isArray(labels)||labels.length!==P.length||labels.some(x=>typeof x!=="string"||!x.length))throw Error("finite rational stochastic matrix and orbit labels required");
 const A=P.map(row=>row.map(nonnegative)),n=A.length,eq=(a,b)=>cmp(a,b)===0,groups=[...new Set(labels)].map(label=>({label,ids:labels.flatMap((x,i)=>x===label?[i]:[])}));
 if(A.some((row,i)=>!eq(row.reduce(add,Q(0n)),Q(1n))||row.some((v,j)=>!eq(v,A[j][i]))))throw Error("need symmetric stochastic kernel on uniform finite states");
 const sums=A.map(row=>groups.map(g=>g.ids.reduce((s,j)=>add(s,row[j]),Q(0n))));
 const lumpable=groups.every(g=>g.ids.every(i=>sums[i].every((v,k)=>eq(v,sums[g.ids[0]][k]))));
 const quotient=groups.map(g=>sums[g.ids[0]]);
 const averaged=A.map((row,i)=>row.map((v,j)=>{const k=groups.findIndex(g=>g.label===labels[j]);return div(sums[i][k],Q(BigInt(groups[k].ids.length)))}));
 const separatelyInvariant=groups.every(g=>g.ids.every(i=>averaged[i].every((v,j)=>eq(v,averaged[g.ids[0]][j]))))&&groups.every(g=>g.ids.every(j=>averaged.every(row=>eq(row[j],row[g.ids[0]]))));
 if(lumpable&&!separatelyInvariant)throw Error("quotient invariant mismatch");
 return {labels:[...labels],orbitSizes:groups.map(g=>g.ids.length),lumpable,separatelyInvariant,quotient:lumpable?quotient:null,averagedKernel:averaged,scope:"finite symmetric stochastic example of orbit averaging; not an SU(2) quadrature"};
}

export function gaugeToy(r,s){
 r=ratio(r);s=ratio(s);const xs=[-1n,1n].flatMap(x=>[-1n,1n].map(g=>({x,g}))),P=xs.map(a=>xs.map(b=>mul(transition(r,a.x,b.x),transition(s,a.g,b.g))));
 const audit=orbitKernelAudit(P,xs.map(a=>String(a.x)));
 return {physicalRatio:r,nuisanceRatio:s,fullExcitedRatio:max(r,s),physicalKernel:audit,physicalSliceBudget:ratioBudget(r).requiredSliceConstantUpper,fullNecessarySliceBudget:ratioBudget(max(r,s)).requiredSliceConstantUpper,scope:"two independent binary degrees of freedom; the second is removed by a finite symmetry projection"};
}

export function layerInfluence(x){
 x=nonnegative(x);const spatial=mul(Q(12n),x),temporal=mul(Q(2n),x),base={x,spatialRowUpper:spatial,temporalRowUpper:temporal};
 if(cmp(spatial,Q(1n))>=0)return {...base,certified:false,reason:"spatial block comparison unavailable"};
 const alpha=div(temporal,sub(Q(1n),spatial));
 if(cmp(alpha,Q(1n))>=0)return {...base,alpha,certified:false,reason:"whole-slice response not contractive"};
 return {...base,alpha,certified:true,sliceConstantUpper:div(Q(1n),sub(Q(1n),alpha))};
}

export function randomScan(N,alpha){
 integer(N,3n);alpha=ratio(alpha);const gap=div(sub(Q(1n),alpha),Q(N));
 return {N,alpha,randomScanRatioUpper:sub(Q(1n),gap),randomScanGapLower:gap,sliceConstantUpper:div(Q(1n),sub(Q(1n),alpha)),scope:"actual conditional coupling row bound must be justified separately"};
}

export function strongCertificate(beta,a=Q(1n),K=24,bits=48,rootBits=64){
 beta=positive(beta);a=positive(a);precision(rootBits);
 const inc=improvedIncidence(beta[0],beta[1],K,bits),row=layerInfluence(inc.incidenceUpper),base={beta,a,K,bits,rootBits,incidence:inc,layer:row,continuumCertified:false};
 if(!row.certified)return {...base,certified:false,volumeUniformLatticeGapCertified:false,reason:row.reason};
 const c=sliceCertificate(row.sliceConstantUpper,a,rootBits);
 return {...base,certified:true,volumeUniformLatticeGapCertified:true,physicalGapRationalLower:c.physicalGapRationalLower,physicalGapLogLower:c.physicalGapLogLower,excitedRatioUpper:c.excitedRatioUpper,physicalPathSliceConstantUpper:row.sliceConstantUpper,certificate:{...c,conditional:false,volumeUniformLatticeGapCertified:true,scope:"infinite stationary physical quotient path; proved using auxiliary cyclic slice coupling and passage to the quotient"},scope:"unconditional strong coupling, spatial extents >=4; recovers the Stage 09 rate without a global trace bound or score covariance"};
}

export function verifyStrong(beta,a,c){try{return serialize(c)===serialize(strongCertificate(beta,a,c.K,c.bits,c.rootBits))}catch{return false}}

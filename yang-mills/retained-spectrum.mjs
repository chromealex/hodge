import { Q, add, sub, mul, div, cmp, pow, neg, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import {uvCertificate,logBounds,piBounds} from "./uv-bridge.mjs";
import {windowFromLogCount} from "./collective-projection.mjs";
import {cutoffCertificate} from "./induced-interactions.mjs";
import {psd} from "./physical-spectrum.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function unit(x,zero=false){const r=zero?nonnegative(x):positive(x);if(cmp(r,Q(1n))>0)throw Error("unit interval required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer")}

export function precision(K,bits=64){if(!Number.isSafeInteger(K)||K<4||K>64||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("K 4..64, bits 16..256 required")}

export function floorQ(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

export function round(x,bits,up=false){const D=1n<<BigInt(bits),v=mul(x,Q(D));return Q(up?-floorQ(neg(v)):floorQ(v),D)}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function dyadic(k){integer(k);return k<=4096n?Q(1n,1n<<k):null}

export function sqrtBound(x,bits=64){precision(16,bits);x=nonnegative(x);const a=isqrt(x[0]),b=isqrt(x[1]);return a*a===x[0]&&b*b===x[1]?Q(a,b):sqrtUpper(x,bits)}

export function observedBridge(q,n,c,B,a=Q(1n)){
 q=unit(q,true);integer(n,1n);c=unit(c);integer(B,1n);a=positive(a);
 const budget=add(Q(B+4n*n),div(Q(3n),c)),d=div(sub(Q(1n),q),budget);
 return {q,n,c,B,a,physicalTime:mul(Q(B),a),dimensionlessDenominator:budget,physicalDenominator:mul(a,budget),dimensionlessGapLower:d,physicalGapLower:div(d,a),conditional:true,certified:d[0]>0n,fullPhysicalGapCertified:false,continuumCertified:false,scope:"requires actual maximal correlation bound between reflected and shifted retained windows and actual relative path approximation coefficient"};
}

export function verifyBridge(q,n,c,B,a,w){try{return serialize(w)===serialize(observedBridge(q,n,c,B,a))}catch{return false}}

export function energyTarget(q,n,c,B,a,E,K=24,bits=64){
 q=unit(q,true);integer(n,1n);c=unit(c);integer(B,1n);a=positive(a);E=positive(E);precision(K,bits);
 const d=mul(a,E),penalty=mul(d,add(Q(2n*n),div(Q(3n,2n),c))),overlap=max(Q(0n),sub(Q(1n),penalty)),time=mul(Q(B),d);
 // e^(-t)>=1-t and >=2^-ceil(t/log2_lower)
 const ln2=logBounds(Q(2n),K)[0],k=-floorQ(neg(div(time,ln2))),p=dyadic(k),expLower=p===null?max(Q(0n),sub(Q(1n),time)):max(p,max(Q(0n),sub(Q(1n),time))),required=mul(expLower,pow(overlap,2));
 return {q,n,c,B,a,E,K,bits,overlapLower:overlap,expTimeDyadicExponent:k,expTimeLower:expLower,requiredCorrelationStrictUpper:required,excludesEnergyAtMostTarget:cmp(q,required)<0,conditional:true,fullPhysicalGapCertified:false,scope:"sufficient exclusion of physical excited energies <=E from actual window covariance; not a measured correlation"};
}

export function densityComparison(q,tau,bits=64){
 q=unit(q,true);tau=nonnegative(tau);precision(16,bits);
 const factor=max(Q(0n),sub(Q(1n),mul(Q(2n),tau))),variance=mul(factor,sub(Q(1n),pow(q,2))),ratio=min(Q(1n),sqrtBound(sub(Q(1n),variance),bits)),margin=max(div(variance,Q(2n)),sub(Q(1n),ratio));
 return {q,tau,bits,relativeVarianceFactorLower:factor,conditionalVarianceLower:variance,trueCorrelationUpper:sub(Q(1n),margin),correlationDeficitLower:margin,certified:margin[0]>0n,conditional:true,scope:"joint marginal of two windows under exact law versus a reference with log density oscillation <=2*tau; reference maximal correlation must be independently justified"};
}

export function verifyDensity(q,tau,w){try{return serialize(w)===serialize(densityComparison(q,tau,w.bits))}catch{return false}}

export function symbolicBridge(beta,size,countLog2,q,B,a=Q(1n),b=Q(1n,2n),K=24,bits=64){
 beta=positive(beta);integer(size,1n);integer(countLog2);q=unit(q,true);integer(B,1n);a=positive(a);b=unit(b);if(cmp(b,Q(1n))===0)throw Error("b <1 required");precision(K,bits);
 const window=windowFromLogCount(mul(beta,Q(size)),countLog2,b,K,bits),k=window.dampingDyadicExponent,h=window.requiredDampingBits,v=window.conditionalVarianceRetentionLower,p=dyadic(k),
 // B+4+ (4h+3/v)*2^k. Bound via a common symbolic coefficient without materializing 2^k.
 A=add(Q(4n*h+4n),div(Q(3n),v)),time=mul(Q(B),a),exact=p===null||window.halfWindow===null?null:observedBridge(q,window.halfWindow,mul(v,p),B,a),low=div(sub(Q(1n),q),add(Q(B+4n),A)),hLog=logBounds(A,K)[1];
 return {beta,size,countLog2,q,B,a,b,K,bits,window,physicalSeparation:time,overheadCoefficient:A,overheadDyadicExponent:k,overheadLogUpper:round(add(hLog,mul(Q(k),window.singleLinkFiber.log2[1])),bits,true),exact,conservativePhysicalGapCoefficient:div(low,a),conservativePhysicalGapDyadicExponent:k,conditional:true,fullPhysicalGapCertified:false,continuumCertified:false,scope:"actual collective window inequality under bounded-component geometry; requires uniform actual retained-window maximal correlation q"};
}

export function uvBridge(beta0,beta,D,size,q,L=Q(1n),target=40n,b=Q(1n,2n),a0=Q(1n),K=24,bits=64){
 beta0=positive(beta0);beta=positive(beta);D=nonnegative(D);integer(size,1n);q=unit(q,true);L=positive(L);integer(target,1n);b=unit(b);if(cmp(b,Q(1n))===0)throw Error("b <1 required");a0=positive(a0);precision(K,bits);
 const u=uvCertificate(beta0,beta,D,K),base={beta0,beta,D,size,q,L,target,b,a0,K,bits,conditionalOnUV:true,conditionalOnCorrelation:true,actualTrajectoryCertified:false,fullPhysicalGapCertified:false,continuumCertified:false};
 if(!u.certified)return {...base,certified:false,reason:u.reason};
 const levels=u.dyadicLevelInterval.map(k=>k<2n?2n:k),mLog2=3n*levels[1]+2n,w=windowFromLogCount(mul(beta,Q(size)),mLog2,b,K,bits),k=w.dampingDyadicExponent,h=w.requiredDampingBits,v=w.conditionalVarianceRetentionLower,
 A=add(Q(4n*h+4n),div(Q(3n),v)),t=u.logInverseSpacingRatio.map((x,i)=>round(x,bits,i===1)),log2=w.singleLinkFiber.log2,
 logOverhead=round(sub(add(add(logBounds(a0,K)[1],logBounds(A,K)[1]),mul(Q(k),log2[1])),t[0]),bits,true),s=mul(Q(3n,11n),pow(piBounds(K)[0],2)),slope=round(sub(s,div(mul(Q(2n*size),log2[1]),log2[0])),bits),
 exponent=logOverhead[0]<0n?floorQ(neg(logOverhead)):0n,overhead=logOverhead[0]<=0n?Q(1n,1n<<(exponent>BigInt(bits)?BigInt(bits):exponent)):null,
 gap=overhead===null?null:div(sub(Q(1n),q),add(L,overhead)),
 // For any B*a<=L, log2 B <= k_UV_upper + ceil log2 max(1,L/a0).
 timeLog2=levels[1]+ceilLog2((-floorQ(neg(max(Q(1n),div(L,a0)))))),
 slabLog2=3n*levels[1]+2n+2n+maxBig(timeLog2,w.temporalIntervalsLog2Upper+1n),
 cutoff=cutoffCertificate(mul(beta,Q(size)),target,slabLog2,K,bits);
 return {...base,certified:true,levels,mLog2,window:w,logInverseSpacing:t,overheadCoefficient:A,logPhysicalOverheadUpper:logOverhead,overheadDyadicExponent:exponent,physicalOverheadUpper:overhead,physicalGapLower:gap,asymptoticDecaySlopeLower:slope,vanishingOverheadAsymptotically:slope[0]>0n,conditionalAsymptoticGapLower:slope[0]>0n?div(sub(Q(1n),q),L):null,slabLinkCountLog2Upper:slabLog2,finiteSlabCutoff:cutoff,scope:"conditional Stage 17 UV and actual reference or retained-window correlation bound at exact separation B*a<=L; exact vacuum boundary factor must be retained for truncation"};
}

export function maxBig(a,b){return a>b?a:b}

export function verifyUV(beta0,beta,D,size,q,L,target,b,a0,w){try{return serialize(w)===serialize(uvBridge(beta0,beta,D,size,q,L,target,b,a0,w.K,w.bits))}catch{return false}}

export function jointAudit(table,q){
 q=unit(q,true);if(!Array.isArray(table)||!table.length||table.length>32||!Array.isArray(table[0])||!table[0].length||table[0].length>32||table.some(r=>!Array.isArray(r)||r.length!==table[0].length))throw Error("joint table <=32x32 required");
 const T=table.map(r=>r.map(nonnegative)),R=T.map(r=>r.reduce(add,Q(0n))),C=T[0].map((_,j)=>T.reduce((s,r)=>add(s,r[j]),Q(0n))),Z=R.reduce(add,Q(0n));
 if(R.some(x=>!x[0])||C.some(x=>!x[0]))throw Error("positive marginals required");
 const n=C.length,mu=C.map(x=>div(x,Z)),G=C.map((v,i)=>C.map((w,j)=>sub(i===j?mu[i]:Q(0n),mul(mu[i],mu[j])))),
 H=C.map((v,i)=>C.map((w,j)=>sub(div(T.reduce((s,row,k)=>add(s,div(mul(row[i],row[j]),R[k])),Q(0n)),Z),mul(mu[i],mu[j])))),
 verified=psd(H)&&psd(G.map((r,i)=>r.map((v,j)=>sub(mul(pow(q,2),v),H[i][j]))));
 return {q,rows:R.length,cols:n,meanCovariance:G,conditionalMeanCovariance:H,verified,scope:"exact rational finite complete joint-law maximal correlation test; not a finite list of selected observables"};
}

export function densityAudit(table,reference,q,tau,bits=64){
 const ref=jointAudit(reference,q);if(!ref.verified||table.length!==reference.length||table.some((r,i)=>r.length!==reference[i].length))throw Error("valid reference bound and matching tables required");
 const ratios=table.flatMap((r,i)=>r.map((v,j)=>div(positive(v),positive(reference[i][j])))),R=div(ratios.reduce(max),ratios.reduce(min)),l=logBounds(R,24)[1],c=densityComparison(q,tau,bits);
 if(cmp(l,mul(Q(2n),c.tau))>0)throw Error("log density oscillation hypothesis failed");
 const actual=jointAudit(table,c.trueCorrelationUpper);if(!actual.verified)throw Error("density transfer test failed");
 return {reference:ref,crossDensityRatio:R,logDensityOscillationUpper:l,comparison:c,actual,verified:true};
}

export function matrixPower(P,B){integer(B);let A=P.map((r,i)=>r.map((_,j)=>Q(i===j?1n:0n))),M=P;const mm=(X,Y)=>X.map(r=>Y[0].map((_,j)=>r.reduce((s,v,i)=>add(s,mul(v,Y[i][j])),Q(0n))));while(B){if(B&1n)A=mm(A,M);B>>=1n;if(B)M=mm(M,M)}return A}

export function observedBinary(r,B){
 r=unit(r,true);integer(B,1n);if(B>128n)throw Error("toy power <=128");const P=[[div(add(Q(1n),r),Q(2n)),div(sub(Q(1n),r),Q(2n))],[div(sub(Q(1n),r),Q(2n)),div(add(Q(1n),r),Q(2n))]],M=matrixPower(P,B),expected=pow(r,B),c=jointAudit(M,expected);
 if(!c.verified)throw Error("binary spectral check failed");return {r,B,exactCorrelation:expected,audit:c};
}

export function weakObservation(p,r){
 p=unit(p);if(cmp(p,Q(1n,2n))>0)throw Error("noise flip probability <=1/2 required");r=unit(r,true);
 const h=sub(Q(1n),mul(Q(2n),p)),v=mul(r,pow(h,2)),T=[[add(Q(1n),v),sub(Q(1n),v)],[sub(Q(1n),v),add(Q(1n),v)]];
 return {p,r,observedCorrelation:v,audit:jointAudit(T,v),scope:"one noisy observation of each of two binary hidden states; small measured correlation does not imply full gap without reconstruction bound"};
}

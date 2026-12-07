import { Q, add, sub, mul, div, cmp, pow, neg, min, max, expUpper, serialize } from "./two-plaquettes.mjs";

export function rational(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(x[0],x[1])}

export function positive(x){const y=rational(x);if(y[0]<=0n)throw Error("positive rational required");return y}

export function nonnegative(x){const y=rational(x);if(y[0]<0n)throw Error("nonnegative rational required");return y}

export function ceilQ(x){if(x[0]<0n)throw Error("nonnegative ceiling required");return (x[0]+x[1]-1n)/x[1]}

export function atanBounds(n,K=16){if(typeof n!=="bigint"||n<=1n||!Number.isSafeInteger(K)||K<1||K>128)throw Error("atan reciprocal and term budget");let s=Q(0n);for(let k=0;k<K;k++){const a=Q(1n,BigInt(2*k+1)*n**BigInt(2*k+1));s=k%2?sub(s,a):add(s,a)}const t=Q(1n,BigInt(2*K+1)*n**BigInt(2*K+1)),v=K%2?sub(s,t):add(s,t);return [min(s,v),max(s,v)]}

export function piBounds(K=16){const a=atanBounds(5n,K),b=atanBounds(239n,K);return [sub(mul(Q(16n),a[0]),mul(Q(4n),b[1])),sub(mul(Q(16n),a[1]),mul(Q(4n),b[0]))]}

export function coefficients(K=16){const p=piBounds(K),p2=p.map(x=>pow(x,2)),p4=p2.map(x=>pow(x,2));return {pi:p,b0:[div(Q(11n),mul(Q(24n),p2[1])),div(Q(11n),mul(Q(24n),p2[0]))],b1:[div(Q(17n),mul(Q(96n),p4[1])),div(Q(17n),mul(Q(96n),p4[0]))],c0:[div(Q(11n),mul(Q(3n),p2[1])),div(Q(11n),mul(Q(3n),p2[0]))],c1:[div(Q(17n),mul(Q(3n),p4[1])),div(Q(17n),mul(Q(3n),p4[0]))],scalingPower:Q(51n,121n)}}

export function logUnit(x,K){if(cmp(x,Q(1n))<0||cmp(x,Q(2n))>0||!Number.isSafeInteger(K)||K<1||K>128)throw Error("log argument in [1,2], terms in [1,128]");const z=div(sub(x,Q(1n)),add(x,Q(1n))),z2=pow(z,2);let p=z,s=Q(0n);for(let k=0;k<K;k++){s=add(s,div(p,Q(BigInt(2*k+1))));p=mul(p,z2)}const lo=mul(Q(2n),s),tail=div(mul(Q(2n),p),mul(Q(BigInt(2*K+1)),sub(Q(1n),z2)));return [lo,add(lo,tail)]}

export function logBounds(x,K=24){x=positive(x);if(cmp(x,Q(1n))<0){const y=logBounds(div(Q(1n),x),K);return [neg(y[1]),neg(y[0])]}let n=0n,y=x;while(cmp(y,Q(2n))>0){if(++n>4096n)throw Error("log reduction budget");y=div(y,Q(2n))}const a=logUnit(y,K),b=logUnit(Q(2n),K);return [add(a[0],mul(Q(n),b[0])),add(a[1],mul(Q(n),b[1]))]}

export function uvCertificate(beta0,beta,D,K=24){
 beta0=positive(beta0);beta=positive(beta);D=nonnegative(D);
 if(cmp(beta,beta0)<0||!Number.isSafeInteger(K)||K<1||K>128)throw Error("beta >= beta0 and precision in [1,128]");
 const c=coefficients(K),[Alo,Ahi]=c.c0,[Blo,Bhi]=c.c1,base={beta0,beta,D,K,coefficients:c,conditional:true,remainderHypothesis:"|d beta/d log(mu) - c0 - c1/beta| <= D/beta^2 along a differentiable monotone physical scaling trajectory",trajectoryCertified:false,physicalGapCertified:false,continuumCertified:false};
 if(cmp(div(D,pow(beta0,2)),div(Alo,Q(2n)))>0)return {...base,certified:false,reason:"cannot certify derivative >= c0/2"};
 const diff=sub(beta,beta0),inverseDiff=sub(div(Q(1n),beta0),div(Q(1n),beta)),l=logBounds(div(beta,beta0),K),q=c.scalingPower;
 const errorConstant=add(div(D,pow(Alo,2)),div(mul(Q(2n),pow(add(Bhi,div(D,beta0)),2)),pow(Alo,3))),error=mul(errorConstant,inverseDiff);
 const leading=[sub(div(diff,Ahi),mul(q,l[1])),sub(div(diff,Alo),mul(q,l[0]))];
 const time=[max(Q(0n),sub(leading[0],error)),add(leading[1],error)];
 const log2=logBounds(Q(2n),K),level=[ceilQ(div(time[0],log2[1])),ceilQ(div(time[1],log2[0]))];
 return {...base,certified:true,errorConstant,error,logBetaRatio:l,twoLoopLogScale:leading,logInverseSpacingRatio:time,dyadicLevelInterval:level,coarsePhysicalStepRelativeToReference:[Q(1n),Q(2n)],reason:"conditional integral enclosure only; remainder is not proved for Yang-Mills"};
}

export function verifyUV(beta0,beta,D,c){try{return serialize(c)===serialize(uvCertificate(beta0,beta,D,c.K))}catch{return false}}

export function finiteSpectrumBridge(r,epsilon,L){
 r=nonnegative(r);epsilon=nonnegative(epsilon);L=positive(L);if(cmp(r,Q(1n))>0)throw Error("normalized reference ratio <=1 required");
 const R=add(r,epsilon),base={r,epsilon,physicalStepUpper:L,ratioUpper:R,conditional:true,requiresFullSpaceOperatorBound:true,physicalGapCertified:false,continuumCertified:false};
 if(cmp(R,Q(1n))>=0)return {...base,certified:false,reason:"no positive bound from operator error"};
 return {...base,certified:true,physicalGapLower:div(sub(Q(1n),R),L),analyticLower:"-log(r+epsilon)/L when r+epsilon>0",reason:"conditional physical lower bound via exact time power and full-space min-max"};
}

export function compressionBridge(r,tail,L){const c=finiteSpectrumBridge(r,tail,L);return {...c,method:"positive block min-max",requiresFullSpaceOperatorBound:false,requiresComplementCompressionBound:true,requiresPositiveExactOperator:true}}

export function powerError(e,b){e=nonnegative(e);if(typeof b!=="bigint"||b<1n)throw Error("positive integer block length required");return min(Q(2n),mul(Q(b),e))}

export function requiredOneStepError(b,budget){if(typeof b!=="bigint"||b<1n)throw Error("positive block length required");return div(nonnegative(budget),Q(b))}

export function hiddenModeExample(N){
 if(typeof N!=="bigint"||N<2n||N>4096n)throw Error("integer N in [2,4096]");const a=Q(1n,N),slow=sub(Q(1n),pow(a,2)),fast=Q(1n,2n),retained=pow(fast,Number(N)),hidden=pow(slow,Number(N)),gapUpper=div(a,sub(Q(1n),pow(a,2)));
 return {a,timeBlock:N,physicalTime:Q(1n),fineEigenvalues:[Q(1n),slow,fast],compressedExcitedRatio:retained,fullExcitedRatio:hidden,omittedNorm:hidden,physicalGapUpper:gapUpper,scope:"three-state diagonal positive-transfer counterexample; not a gauge-theory construction"};
}

import { Q, add, sub, mul, div, cmp, pow, neg, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import {uvCertificate,logBounds,piBounds} from "./uv-bridge.mjs";
import {fiberCertificate} from "./relative-spectrum.mjs";
import {densityComparison,observedBridge} from "./retained-spectrum.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function unit(x){const r=nonnegative(x);if(cmp(r,Q(1n))>0)throw Error("unit interval required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(K,bits=64){if(!Number.isSafeInteger(K)||K<4||K>64||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("K 4..64, bits 16..256 required")}

export function floorQ(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

export function ceilQ(x){return -floorQ(neg(x))}

export function round(x,bits,up=false){const D=1n<<BigInt(bits),v=mul(x,Q(D));return Q(up?ceilQ(v):floorQ(v),D)}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function dyadic(k){integer(k);return k<=4096n?Q(1n,1n<<k):null}

export function sqrtBound(x,bits=64){x=nonnegative(x);precision(16,bits);const a=isqrt(x[0]),b=isqrt(x[1]);return a*a===x[0]&&b*b===x[1]?Q(a,b):sqrtUpper(x,bits)}

export function floorShift(n,k){integer(n);integer(k);return n===0n||k>=BigInt(n.toString(2).length)?0n:n>>k}

export function separatorAt(beta,size,countLog2,d,K=24,bits=64){
 beta=positive(beta);integer(size,1n);integer(countLog2);integer(d,1n);precision(K,bits);
 const t=mul(beta,Q(size)),f=fiberCertificate(t,1n,K,bits),h=floorShift(d-1n,f.localCoefficientDyadicExponent),exponent=ceilLog2(ceilQ(max(Q(1n),mul(Q(4n),t))))+countLog2-h,upper=exponent<=0n?dyadic(-exponent):exponent<=4096n?Q(1n<<exponent):null;
 return {beta,size,countLog2,d,K,bits,effectiveBeta:t,dampingExponent:f.localCoefficientDyadicExponent,dampingFloor:h,logOddsDyadicExponent:exponent,logOddsUpper:upper,conditionalCorrelationUpper:exponent<=0n?Q(1n,1n<<((-exponent+2n)>BigInt(bits)?BigInt(bits):-exponent+2n)):Q(1n),scope:"actual conditional past/future dependence given the entire retained separator; not unconditional mixing"};
}

export function separatorPlan(beta,size,countLog2,stepsLog2=0n,target=40n,K=24,bits=64){
 beta=positive(beta);integer(size,1n);integer(countLog2);integer(stepsLog2);integer(target,1n);precision(K,bits);
 const t=mul(beta,Q(size)),f=fiberCertificate(t,1n,K,bits),k=f.localCoefficientDyadicExponent,h0=ceilLog2(ceilQ(max(Q(1n),mul(Q(4n),t)))),h=countLog2+stepsLog2+target+h0,d=k+BigInt(h.toString(2).length)+1n<=4096n?1n+(h<<k):null,logD=round(add(mul(Q(k),f.log2[1]),logBounds(Q(h+1n),K)[1]),bits,true);
 if(d!==null&&separatorAt(beta,size,countLog2,d,K,bits).logOddsDyadicExponent> -target-stepsLog2)throw Error("separator replay failed");
 return {beta,size,countLog2,stepsLog2,target,K,bits,k,h,separatorBonds:d,separatorSymbolic:{additiveOne:true,coefficient:h,dyadicExponent:k},logSeparatorUpper:logD,perSeparatorLogOddsDyadicExponent:target+stepsLog2,perSeparatorLogOddsUpper:dyadic(target+stepsLog2),conditionalCorrelationDyadicExponent:target+stepsLog2+2n,aggregateLogDensityAbsoluteDyadicExponent:target,aggregateLogDensityAbsoluteUpper:dyadic(target),actualConditionalMemoryCertified:true,actualUnconditionalMixingCertified:false,physicalGapCertified:false,continuumCertified:false,scope:"geometry hypothesis: all cumulative plaquette-conflict components of size <=size, number <=2^countLog2; at most 2^stepsLog2 Markovization factors"};
}

export function verifyPlan(beta,size,countLog2,stepsLog2,target,c){try{return serialize(c)===serialize(separatorPlan(beta,size,countLog2,stepsLog2,target,c.K,c.bits))}catch{return false}}

export function separatorVariance(b,u,v=Q(1n),bits=64){
 b=unit(b);u=unit(u);v=unit(v);precision(16,bits);
 const b2=pow(b,2),u2=pow(u,2),v2=pow(v,2),one=Q(1n),mean=add(b,mul(sub(one,b),div(add(u2,v2),Q(2n)))),left=sqrtBound(add(u2,mul(b2,sub(one,u2))),bits),right=sqrtBound(add(v2,mul(b2,sub(one,v2))),bits),upper=min(one,min(mean,min(left,right)));
 return {b,u,v,bits,bothSideUpper:mean,oneSideUpper:min(left,right),unconditionalCorrelationUpper:upper,deficitLower:sub(one,upper),conditionalOnExplainedVariance:true,scope:"b bounds conditional maximal correlation; u,v bound the ACTUAL window-to-separator maximal correlations, not pointwise exterior odds"};
}

export function verifyVariance(b,u,v,c){try{return serialize(c)===serialize(separatorVariance(b,u,v,c.bits))}catch{return false}}

export function referenceBridge(q,target,n,c,B,a=Q(1n),bits=64){
 q=unit(q);integer(target,1n);precision(16,bits);
 const p=dyadic(target),tau=p===null?Q(1n,1n<<BigInt(bits)):p,comparison=densityComparison(q,tau,bits),bridge=observedBridge(comparison.trueCorrelationUpper,n,c,B,a);
 return {q,target,bits,tau,comparison,bridge,conditionalOnReferenceCorrelation:true,physicalGapCertified:false,scope:"reference is the actual adjacent-block-pair Markovization of the retained path, not an independently chosen Gibbs law"};
}

export function uvPlan(beta0,beta,D,size,L=Q(1n),target=40n,a0=Q(1n),K=24,bits=64){
 beta0=positive(beta0);beta=positive(beta);D=nonnegative(D);integer(size,1n);L=positive(L);integer(target,1n);a0=positive(a0);precision(K,bits);
 const u=uvCertificate(beta0,beta,D,K),base={beta0,beta,D,size,L,target,a0,K,bits,conditionalOnUV:true,actualTrajectoryCertified:false,physicalGapCertified:false,continuumCertified:false};
 if(!u.certified)return {...base,certified:false,reason:u.reason};
 const levels=u.dyadicLevelInterval.map(k=>k<2n?2n:k),mLog2=3n*levels[1]+2n,stepsLog2=levels[1]+ceilLog2(ceilQ(max(Q(1n),div(L,a0))))+1n,plan=separatorPlan(beta,size,mLog2,stepsLog2,target,K,bits),t=u.logInverseSpacingRatio.map((x,i)=>round(x,bits,i===1)),logPhysical=round(sub(add(logBounds(a0,K)[1],plan.logSeparatorUpper),t[0]),bits,true),s=mul(Q(3n,11n),pow(piBounds(K)[0],2)),log2=logBounds(Q(2n),K),slope=round(sub(s,div(mul(Q(2n*size),log2[1]),log2[0])),bits);
 return {...base,certified:true,levels,mLog2,stepsLog2,plan,logInverseSpacing:t,logPhysicalSeparatorUpper:logPhysical,asymptoticDecaySlopeLower:slope,vanishingPhysicalSeparatorAsymptotically:slope[0]>0n,scope:"conditional fixed physical spatial box, sequence of complete retained separator blocks in time span <=L; relative Markovization error <=2^-target, not a spectral estimate for the reference"};
}

export function verifyUV(beta0,beta,D,size,L,target,a0,c){try{return serialize(c)===serialize(uvPlan(beta0,beta,D,size,L,target,a0,c.K,c.bits))}catch{return false}}

export function sum(v){return v.reduce(add,Q(0n))}

export function matrix(A,B){return A.map(row=>B[0].map((_,j)=>sum(row.map((v,i)=>mul(v,B[i][j])))))}

export function binaryKernel(w){w=positive(w);if(cmp(w,Q(1n))<0)throw Error("weight >=1 required");const s=add(w,div(Q(1n),w));return [0,1].map(i=>[0,1].map(j=>div(i===j?w:div(Q(1n),w),s)))}

export function odds(A){let R=Q(1n);for(const x of A)for(const y of A)for(let i=0;i<x.length;i++)for(let j=0;j<x.length;j++)R=max(R,div(mul(x[i],y[j]),mul(x[j],y[i])));return R}

export function bridgeTable(w,site,left=[Q(1n),Q(1n)],right=[Q(1n),Q(1n)]){
 w=positive(w);if(!Array.isArray(site)||site.length>32||site.some(r=>!Array.isArray(r)||r.length!==2)||left.length!==2||right.length!==2)throw Error("binary bridge diagnostic budget");
 const K=binaryKernel(w),s=site.map(r=>r.map(positive));let A=K;for(const row of s)A=matrix(A.map(r=>r.map((v,j)=>mul(v,row[j]))),K);
 const T=A.map((row,i)=>row.map((v,j)=>mul(mul(v,positive(left[i])),positive(right[j])))),R=odds(T),theta=div(sub(pow(w,2),Q(1n)),add(pow(w,2),Q(1n))),logR=logBounds(R,24)[1],budget=mul(mul(Q(4n),logBounds(w,24)[0]),pow(theta,s.length)),verified=cmp(logR,budget)<=0;
 if(!verified)throw Error("projective separator estimate failed");
 const total=sum(T.flat()),rows=T.map(sum),cols=T[0].map((_,j)=>sum(T.map(row=>row[j]))),ratios=T.flatMap((row,i)=>row.map((v,j)=>div(mul(v,total),mul(rows[i],cols[j]))));
 if(ratios.some(v=>cmp(v,R)>0||cmp(v,div(Q(1n),R))<0))throw Error("conditional product comparison failed");
 return {d:s.length+1,w,theta,table:T,crossOdds:R,logOddsUpper:logR,analyticBudgetLower:budget,productDensityRatioInterval:[ratios.reduce(min),ratios.reduce(max)],verified:true};
}

export function wordKey(a){return a.join(",")}

export function finiteLaw(rows){
 if(!Array.isArray(rows)||!rows.length||rows.length>4096||!Array.isArray(rows[0].word)||rows[0].word.length<2||rows[0].word.length>12)throw Error("finite word budget");
 const n=rows[0].word.length,seen=new Set(),a=rows.map(({word,p})=>{if(!Array.isArray(word)||word.length!==n||word.some(v=>!Number.isSafeInteger(v)||v<0)||seen.has(wordKey(word)))throw Error("invalid or duplicate word");seen.add(wordKey(word));return {word:[...word],p:positive(p)}});
 const Z=sum(a.map(r=>r.p));return {n,rows:a.map(r=>({...r,p:div(r.p,Z)}))};
}

export function marginal(law,indices){
 const M=new Map();for(const r of law.rows){const key=wordKey(indices.map(i=>r.word[i]));M.set(key,add(M.get(key)||Q(0n),r.p))}return M;
}

export function markovAudit(rows){
 const law=finiteLaw(rows),n=law.n,one=Array.from({length:n},(_,i)=>marginal(law,[i])),pairs=Array.from({length:n-1},(_,i)=>marginal(law,[i,i+1])),ref=[];
 // Enumerate the Markov reference support, not just words present in the input.
 const alphabets=one.map(m=>[...m.keys()].map(Number));
 function rec(word,p){if(ref.length>4096)throw Error("Markov support budget");const i=word.length;if(i===n){ref.push({word,p});return}for(const x of alphabets[i]){const v=i===0?one[0].get(String(x)):pairs[i-1].get(wordKey([word[i-1],x]));if(v&&v[0]>0n)rec([...word,x],i===0?v:mul(p,div(v,one[i-1].get(String(word[i-1])))))}}
 rec([],Q(1n));if(cmp(sum(ref.map(r=>r.p)),Q(1n))!==0)throw Error("reference normalization failed");
 const rm=new Map(ref.map(r=>[wordKey(r.word),r.p])),tm=new Map(law.rows.map(r=>[wordKey(r.word),r.p])),common=ref.every(r=>tm.has(wordKey(r.word)))&&law.rows.every(r=>rm.has(wordKey(r.word))),refLaw={n,rows:ref};
 const sameAdjacent=pairs.every((m,i)=>{const a=marginal(refLaw,[i,i+1]);return a.size===m.size&&[...m].every(([k,v])=>a.has(k)&&cmp(v,a.get(k))===0)});
 let localProduct=Q(1n),localFactors=[];
 for(let i=2;i<n;i++){
  const pre=marginal(law,Array.from({length:i},(_,j)=>j)),joint=marginal(law,Array.from({length:i+1},(_,j)=>j));let lo=Q(1n),hi=Q(1n);
  for(const [key,p] of joint){const word=key.split(",").map(Number),x=word[i-1],y=word[i],ratio=div(mul(p,one[i-1].get(String(x))),mul(pre.get(wordKey(word.slice(0,i))),pairs[i-1].get(wordKey([x,y]))));lo=min(lo,ratio);hi=max(hi,ratio)}
  const factor=max(hi,div(Q(1n),lo));localFactors.push(factor);localProduct=mul(localProduct,factor);
 }
 const ratios=law.rows.map(r=>div(r.p,rm.get(wordKey(r.word)))),interval=common?[ratios.reduce(min),ratios.reduce(max)]:null,verified=common&&sameAdjacent&&cmp(interval[0],div(Q(1n),localProduct))>=0&&cmp(interval[1],localProduct)<=0;
 return {n,law:law.rows,reference:ref,commonSupport:common,sameAdjacent,localFactors,localProduct,densityRatioInterval:interval,verified,scope:"exact finite path Markovization diagnostic"};
}

export function noisyLaw(w,noise,n){
 noise=positive(noise);if(cmp(noise,Q(1n,2n))>0||!Number.isSafeInteger(n)||n<2||n>8)throw Error("binary observation budget");
 const K=binaryKernel(w),rows=[];for(let mask=0;mask<(1<<n);mask++){const word=Array.from({length:n},(_,i)=>(mask>>i)&1),em=(i,x)=>word[i]===x?sub(Q(1n),noise):noise;let v=[mul(Q(1n,2n),em(0,0)),mul(Q(1n,2n),em(0,1))];for(let i=1;i<n;i++)v=[0,1].map(y=>mul(em(i,y),add(mul(v[0],K[0][y]),mul(v[1],K[1][y]))));rows.push({word,p:sum(v)})}return rows;
}

export function boundaryObstruction(r){
 r=unit(r);return {conditionalCorrelation:Q(0n),windowToSeparatorCorrelation:r,unconditionalCorrelation:pow(r,2),scope:"stationary symmetric binary Markov chain at times -1,0,1; exact conditional independence can coexist with arbitrarily slow mixing"};
}

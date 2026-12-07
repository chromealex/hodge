import { Q, add, sub, mul, div, cmp, pow, neg, min, max, serialize } from "./two-plaquettes.mjs";
import {uvCertificate,logBounds,piBounds} from "./uv-bridge.mjs";
import {separatorPlan} from "./separator-mixing.mjs";
import {jointAudit} from "./retained-spectrum.mjs";
import {psd} from "./physical-spectrum.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function unit(x){const r=nonnegative(x);if(cmp(r,Q(1n))>0)throw Error("unit interval required");return r}

export function strictUnit(x){const r=unit(x);if(cmp(r,Q(1n))===0)throw Error("upper must be strictly below one");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(K,bits=64){if(!Number.isSafeInteger(K)||K<4||K>64||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("precision K 4..64, bits 16..256 required")}

export function floorQ(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

export function ceilQ(x){return -floorQ(neg(x))}

export function round(x,bits,up=false){const D=1n<<BigInt(bits),v=mul(x,Q(D));return Q(up?ceilQ(v):floorQ(v),D)}

export function dyadic(k,bits=64){integer(k);return Q(1n,1n<<(k>BigInt(bits)?BigInt(bits):k))}

export function powerUpper(r,j,bits=64){
 r=unit(r);integer(j);precision(16,bits);
 if(j===0n||cmp(r,Q(1n))===0)return {r,j,upper:Q(1n),exact:true,decayExponent:0n};
 if(!r[0])return {r,j,upper:Q(0n),exact:true,decayExponent:null};
 const e=floorQ(mul(Q(j),sub(Q(1n),r))),exact=j<=256n&&BigInt(r[1].toString(2).length)*j<=65536n,upper=exact?pow(r,j):min(r,dyadic(e,bits));
 return {r,j,upper,exact,decayExponent:e};
}

export function relativeDeficits(b,delta){
 b=strictUnit(b);delta=unit(delta);const one=Q(1n),referenceGap=div(delta,add(one,b)),referenceNorm=max(b,sub(one,referenceGap));
 return {b,exactCoarseGapLower:delta,referenceUpperGapLower:referenceGap,referenceNegativeSpectrumMagnitudeUpper:b,referenceCenteredNormUpper:referenceNorm,conditionalOnExactGap:true,scope:"given actual deficit 1-P^d >=delta on centered space; endpoint operator T selfadjoint but not necessarily positive semidefinite"};
}

export function blockBridge(b,q,ell,d,a=Q(1n)){
 b=strictUnit(b);q=unit(q);integer(ell,1n);integer(d,1n);a=positive(a);
 const gapT=div(sub(Q(1n),q),Q(ell+1n)),gap=mul(sub(Q(1n),b),gapT),L=mul(Q((ell+1n)*d),a);
 return {b,q,ell,d,a,referenceGapLower:gapT,exactCoarseGapLower:gap,physicalSpanUpper:L,physicalGapLower:div(gap,mul(Q(d),a)),certified:gap[0]>0n,conditionalOnReferenceCorrelation:true,actualWeakCouplingGapCertified:false,continuumCertified:false,scope:"q bounds the actual adjacent-pair Markov reference's entire centered block operator K^ell; no accumulated density or one-step norm error"};
}

export function verifyBridge(b,q,ell,d,a,c){try{return serialize(c)===serialize(blockBridge(b,q,ell,d,a))}catch{return false}}

export function blockPlan(beta,size,countLog2,target=40n,K=24,bits=64){
 const s=separatorPlan(beta,size,countLog2,0n,target,K,bits),b=dyadic(s.conditionalCorrelationDyadicExponent,bits);
 return {separator:s,b,exactCorrelationDyadicExponent:s.conditionalCorrelationDyadicExponent,physicalDeficitRelativeLower:sub(Q(1n),b),physicalDeficitRelativeUpper:add(Q(1n),b),referenceNegativeSpectrumMagnitudeUpper:b,conditionalOnGeometry:true,actualWeakCouplingGapCertified:false,continuumCertified:false,scope:"relative form comparison for exact endpoint operator T built from a complete retained block of the certified width; no Markovization accumulation needed"};
}

export function verifyPlan(beta,size,countLog2,target,c){try{return serialize(c)===serialize(blockPlan(beta,size,countLog2,target,c.separator.K,c.separator.bits))}catch{return false}}

export function knownGapBlock(r,b,ell,d,bits=64){
 r=unit(r);b=strictUnit(b);integer(ell,1n);integer(d,1n);precision(16,bits);
 const p=powerUpper(r,d,bits),cmp0=relativeDeficits(b,sub(Q(1n),p.upper)),upper=powerUpper(cmp0.referenceCenteredNormUpper,ell-1n,bits);
 return {r,b,ell,d,bits,exactCoarseRatioUpper:p,comparison:cmp0,blockCorrelationUpper:upper.upper,power:upper,conditionalOnFineRatio:true,scope:"actual reference K^ell from a supplied fine physical ratio bound; not a new independent physical gap proof"};
}

export function strongBlock(beta,b,ell,d,bits=64){
 beta=positive(beta);b=strictUnit(b);integer(ell,1n);integer(d,1n);
 // Stage 03: alpha=beta/(1-6 beta), physical ratio <=alpha when beta<1/7.
 if(cmp(beta,Q(1n,7n))>=0)return {beta,certified:false,reason:"outside the sufficient Stage 03 strong-coupling region",actualWeakCouplingGapCertified:false};
 const r=div(beta,sub(Q(1n),mul(Q(6n),beta))),c=knownGapBlock(r,b,ell,d,bits);
 return {...c,beta,certified:true,conditionalOnFineRatio:false,conditionalOnSeparatorBudget:true,actualWeakCouplingGapCertified:false,scope:"actual strong-coupling fine ratio from Stage 03 (spatial extents >=4), plus the supplied justified separator coefficient b; no enlarged beta range"};
}

export function uvBlock(beta0,beta,D,size,q,L=Q(1n),target=40n,a0=Q(1n),K=24,bits=64){
 beta0=positive(beta0);beta=positive(beta);D=nonnegative(D);integer(size,1n);q=unit(q);L=positive(L);integer(target,1n);a0=positive(a0);precision(K,bits);
 const u=uvCertificate(beta0,beta,D,K),base={beta0,beta,D,size,q,L,target,a0,K,bits,conditionalOnUV:true,conditionalOnReferenceCorrelation:true,actualTrajectoryCertified:false,actualWeakCouplingGapCertified:false,continuumCertified:false};
 if(!u.certified)return {...base,certified:false,reason:u.reason};
 const levels=u.dyadicLevelInterval.map(k=>k<2n?2n:k),mLog2=3n*levels[1]+2n,plan=blockPlan(beta,size,mLog2,target,K,bits),t=u.logInverseSpacingRatio.map((x,i)=>round(x,bits,i===1)),logWidth=round(sub(add(logBounds(a0,K)[1],plan.separator.logSeparatorUpper),t[0]),bits,true),logHalfL=round(logBounds(div(L,Q(2n)),K)[0],bits),canFit=cmp(logWidth,logHalfL)<=0,log2=logBounds(Q(2n),K),s=mul(Q(3n,11n),pow(piBounds(K)[0],2)),slope=round(sub(s,div(mul(Q(2n*size),log2[1]),log2[0])),bits);
 return {...base,certified:true,levels,mLog2,plan,logInverseSpacing:t,logPhysicalBlockWidthUpper:logWidth,twoBlocksFitCertified:canFit,asymptoticWidthDecaySlopeLower:slope,vanishingWidthAsymptotically:slope[0]>0n,conditionalGapLower:canFit?div(mul(sub(Q(1n),plan.b),sub(Q(1n),q)),L):null,scope:"given actual full block-reference correlation <=q at some ell>=1 with (ell+1)*d*a<=L. Fitting is not a proof of that correlation. Fixed physical spatial boxes only"};
}

export function verifyUV(beta0,beta,D,size,q,L,target,a0,c){try{return serialize(c)===serialize(uvBlock(beta0,beta,D,size,q,L,target,a0,c.K,c.bits))}catch{return false}}

export function sum(v){return v.reduce(add,Q(0n))}

export function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1n:0n)))}

export function transpose(A){return A[0].map((_,j)=>A.map(r=>r[j]))}

export function mm(A,B){return A.map(row=>B[0].map((_,j)=>sum(row.map((v,i)=>mul(v,B[i][j])))))}

export function plus(A,B){return A.map((r,i)=>r.map((v,j)=>add(v,B[i][j])))}

export function minus(A,B){return A.map((r,i)=>r.map((v,j)=>sub(v,B[i][j])))}

export function times(A,s){return A.map(r=>r.map(v=>mul(v,s)))}

export function equalMatrix(A,B){return A.length===B.length&&A.every((r,i)=>r.length===B[i].length&&r.every((v,j)=>cmp(v,B[i][j])===0))}

export function weighted(A,mu){return A.map((r,i)=>r.map(v=>mul(mu[i],v)))}

export function centeredGram(mu){return mu.map((v,i)=>mu.map((w,j)=>sub(i===j?v:Q(0n),mul(v,w))))}

export function matrixPower(A,j){integer(j);let B=eye(A.length);while(j){if(j&1n)B=mm(B,A);j>>=1n;if(j)A=mm(A,A)}return B}

export function normAudit(A,mu,q){
 q=unit(q);const n=mu.length,G=centeredGram(mu),cov=minus(mm(transpose(A),weighted(A,mu)),mu.map(v=>mu.map(w=>mul(v,w))));
 return psd(minus(times(G,pow(q,2)),cov));
}

export function endpointAudit(tables,reflect,b,steps=4){
 b=strictUnit(b);
 if(!Array.isArray(tables)||!tables.length||tables.length>32||!Array.isArray(tables[0])||!tables[0].length||tables[0].length>8||!Array.isArray(reflect)||reflect.length!==tables.length||!Number.isSafeInteger(steps)||steps<1||steps>16)throw Error("endpoint diagnostic budget");
 const N=tables[0].length,M=tables.length,eq=(a,b)=>cmp(a,b)===0;
 if(tables.some(A=>!Array.isArray(A)||A.length!==N||A.some(r=>!Array.isArray(r)||r.length!==N))||reflect.some((j,i)=>!Number.isSafeInteger(j)||j<0||j>=M||reflect[j]!==i))throw Error("square tables and reflection involution required");
 const A=tables.map(t=>t.map(r=>r.map(nonnegative)));
 if(A.some((t,i)=>!equalMatrix(t,transpose(A[reflect[i]]))))throw Error("reflection symmetry required");
 const Z=sum(A.flat(2)),p=A.map(t=>sum(t.flat())),mu=Array.from({length:N},(_,x)=>sum(A.map(t=>sum(t[x]))));
 if(!Z[0]||p.some(x=>!x[0])||mu.some(x=>!x[0]))throw Error("strictly positive block and endpoint marginals required");
 const m=p.map(v=>div(v,Z)),u=mu.map(v=>div(v,Z)),C=Array.from({length:N},(_,x)=>Array.from({length:N},(_,y)=>div(sum(A.map(t=>t[x][y])),mu[x])));
 if(!psd(weighted(C,u)))throw Error("exact endpoint channel must be positive selfadjoint");
 const conditional=A.map(t=>{const I=t.flatMap((r,i)=>sum(r)[0]?[i]:[]),J=t[0].flatMap((_,j)=>sum(t.map(r=>r[j]))[0]?[j]:[]);return jointAudit(I.map(i=>J.map(j=>t[i][j])),b)});
 if(conditional.some(c=>!c.verified))throw Error("conditional maximal correlation bound failed");
 const J0=Array.from({length:N},(_,x)=>A.map(t=>div(sum(t[x]),mu[x]))),J1=Array.from({length:N},(_,y)=>A.map(t=>div(sum(t.map(r=>r[y])),mu[y]))),
 B0=A.map((t,z)=>t.map(r=>div(sum(r),p[z]))),B1=A.map((t,z)=>t[0].map((_,y)=>div(sum(t.map(r=>r[y])),p[z]))),
 T=mm(J0,B1),K=mm(B1,J0),D=minus(eye(N),mm(J0,B0)),E=minus(eye(N),T),E0=minus(eye(N),C),V=minus(C,T),wD=weighted(D,u),wE=weighted(E,u),wE0=weighted(E0,u),wV=weighted(V,u);
 const reflected=J0.every((row,i)=>row.every((v,j)=>eq(v,J1[i][reflect[j]]))),adjoints=equalMatrix(weighted(J0,u),transpose(weighted(B0,m)))&&equalMatrix(weighted(J1,u),transpose(weighted(B1,m)));
 const formVerified=psd(wD)&&psd(minus(wE,wD))&&psd(plus(times(wD,b),wV))&&psd(minus(times(wD,b),wV))&&psd(minus(wE0,times(wE,sub(Q(1n),b))))&&psd(minus(times(wE,add(Q(1n),b)),wE0))&&psd(weighted(plus(T,times(eye(N),b)),u));
 const powersVerified=Array.from({length:steps},(_,i)=>BigInt(i+1)).every(j=>equalMatrix(matrixPower(K,j),mm(B1,mm(matrixPower(T,j-1n),J0)))&&equalMatrix(matrixPower(T,j),mm(J0,mm(matrixPower(K,j-1n),B1))));
 if(!reflected||!adjoints||!formVerified||!powersVerified||!T.every(r=>eq(sum(r),Q(1n)))||!K.every(r=>eq(sum(r),Q(1n)))||!equalMatrix(weighted(T,u),transpose(weighted(T,u))))throw Error("endpoint/block spectral identity failed");
 return {b,endpointMarginal:u,blockMarginal:m,exact:C,endpointOperator:T,blockOperator:K,J0,J1,B0,B1,posteriorDeficit:D,endpointDeficit:E,exactDeficit:E0,conditionalVerified:true,formVerified,powersVerified,reflected,adjoints,scope:"exact rational finite endpoint/block triple law diagnostic; not Wilson spectrum data"};
}

export function binaryExact(r){
 r=strictUnit(r);const s=[-1n,1n],A=[],reflect=[];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){A.push(s.map((x,k)=>s.map((y,l)=>i===k&&j===l?div(add(Q(1n),mul(Q(x*y),r)),Q(4n)):Q(0n))));reflect.push(2*j+i)}
 return endpointAudit(A,reflect,Q(0n));
}

export function binaryNoisy(r,p){
 r=strictUnit(r);p=positive(p);if(cmp(p,Q(1n,2n))>0)throw Error("noise <=1/2");
 const s=[-1n,1n],A=[],reflect=[],em=(i,j)=>i===j?sub(Q(1n),p):p;
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){A.push(s.map((x,k)=>s.map((y,l)=>mul(div(add(Q(1n),mul(Q(x*y),r)),Q(4n)),mul(em(i,k),em(j,l))))));reflect.push(2*j+i)}
 return endpointAudit(A,reflect,r);
}

export function negativeToy(){
 // z=0 posterior means (+1/4,-1/4); z=1 is its reflection.
 const s=[-1n,1n],u=Q(1n,4n),r=Q(1n,8n),A=s.map(x=>s.map(y=>div(add(add(Q(1n),mul(Q(x-y),u)),mul(Q(x*y),r)),Q(8n))));
 return endpointAudit([A,transpose(A)],[1,0],Q(1n,5n));
}

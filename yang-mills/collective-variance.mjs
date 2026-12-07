import { Q, add, sub, mul, div, cmp, pow, min, max, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {improvedIncidence} from "./overlap.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(x[0],x[1])}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function int(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function ceilQ(x){x=nonnegative(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){int(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function log2Majorant(x){x=nonnegative(x);return ceilLog2(ceilQ(max(Q(1n),x)))}

export function dyadic(k){if(typeof k!=="bigint")throw Error("BigInt exponent required");if(k>4096n||k< -4096n)return null;return k>=0n?Q(1n<<k):Q(1n,1n<<(-k))}

export function temporalCriterion(beta,C,K,a=Q(1n),bits=64){
 beta=positive(beta);C=positive(C);K=positive(K);a=positive(a);
 if(!Number.isSafeInteger(bits)||bits<16||bits>128)throw Error("sqrt precision 16..128 required");
 const z=mul(pow(beta,2),mul(C,K)),s=sqrtUpper(z,bits),r=div(s,add(Q(1n),s)),gap=div(Q(1n),mul(a,add(Q(1n),s)));
 return {beta,C,K,a,bits,z,scoreRootUpper:s,excitedRatioUpper:r,physicalGapRationalLower:gap,physicalGapLogLower:div(logBounds(div(Q(1n),r),20)[0],a),conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"requires uniform spacetime gradient Poincare C on actual auxiliary cyclic measures and uniform conditional tangent score covariance K"};
}

export function verifyTemporal(beta,C,K,a,c){try{return serialize(c)===serialize(temporalCriterion(beta,C,K,a,c.bits))}catch{return false}}

export function scalingBudget(beta,a,m){
 beta=positive(beta);a=positive(a);m=positive(m);
 const s=sub(div(Q(1n),mul(a,m)),Q(1n)),ok=s[0]>0n;
 return {beta,a,target:m,positiveBudget:ok,requiredCKUpper:ok?pow(div(s,beta),2):null,conditional:true,continuumCertified:false,scope:"sufficient exact-analytic criterion; outward sqrt rounding can require extra numerical margin"};
}

export function curvatureWindow(beta,a=Q(1n),bits=64){
 beta=positive(beta);a=positive(a);const rho=sub(Q(2n),mul(Q(20n),beta));
 if(rho[0]<=0n)return {beta,a,rho,bits,certified:false,volumeUniformLatticeGapCertified:false,continuumCertified:false,reason:"Stage 25 curvature bound not positive"};
 const C=div(Q(1n),rho),s=mul(beta,C),r=div(s,add(Q(1n),s));
 return {beta,a,rho,bits,C,K:C,excitedRatioUpper:r,physicalGapRationalLower:div(Q(1n),mul(a,add(Q(1n),s))),physicalGapLogLower:div(logBounds(div(Q(1n),r),20)[0],a),certified:true,volumeUniformLatticeGapCertified:true,continuumCertified:false,scope:"uses Stage 25 auxiliary cylinder curvature bound; not a new maximal beta range"};
}

export function twoProjection(rho){
 rho=nonnegative(rho);if(cmp(rho,Q(1n))>=0)throw Error("maximal correlation must be below one");
 return {rho,varianceInflation:div(Q(1n),sub(Q(1n),rho)),scope:"two complementary conditional expectations onto exclusive regions, in their centered L2 spaces"};
}

export function crossOdds(matrix){
 if(!Array.isArray(matrix)||matrix.length<1||matrix.length>16||!Array.isArray(matrix[0])||matrix[0].length<1||matrix[0].length>16||matrix.some(row=>!Array.isArray(row)||row.length!==matrix[0].length))throw Error("positive rectangular rational matrix <=16x16 required");
 const a=matrix.map(r=>r.map(positive)),nr=a.length,nc=a[0].length;let U=Q(1n);
 for(let i=0;i<nr;i++)for(let j=0;j<nr;j++)for(let k=0;k<nc;k++)for(let l=0;l<nc;l++)U=max(U,div(mul(a[i][k],a[j][l]),mul(a[i][l],a[j][k])));
 const total=a.flat().reduce(add,Q(0n)),rows=a.map(row=>row.reduce(add,Q(0n))),cols=a[0].map((_,j)=>a.reduce((s,row)=>add(s,row[j]),Q(0n)));let minRatio=null;
 for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){const v=div(mul(total,a[i][j]),mul(rows[i],cols[j]));minRatio=minRatio===null?v:min(minRatio,v)}
 const epsilon=div(Q(1n),U);if(cmp(minRatio,epsilon)<0)throw Error("cross-odds invariant");
 return {crossOddsUpper:U,marginalMinorization:epsilon,actualMinimumDensityRatio:minRatio,maximalCorrelationUpper:sub(Q(1n),epsilon),scope:"finite positive joint table; exact rational cross-odds and product minorization"};
}

export function binaryExample(rho){
 rho=nonnegative(rho);if(cmp(rho,Q(1n))>=0)throw Error("rho in [0,1)");
 const total=mul(Q(2n),add(Q(1n),rho)),conditional=mul(Q(2n),sub(Q(1n),pow(rho,2)));
 return {rho,variance:total,sumConditionalVariances:conditional,sharpInflation:div(total,conditional),scope:"symmetric two-spin example f=x+y"};
}

export function scale(w0,k,j){
 int(w0,4n);if(!Number.isSafeInteger(k)||k<0||k>1024||!Number.isSafeInteger(j)||j<0||j>3)throw Error("scale group 0..1024 and transition 0..3");
 const m0=16n*w0,base=m0*(1n<<BigInt(2*k)),w=w0*(1n<<BigInt(k)),f=[2n,3n,4n,6n,8n],m=base*f[j]/2n,nMax=base*f[j+1]/2n,J=m/(4n*w);
 return {w0,k,j,m,nMax,width:w,splitCount:J,minimumSplitCount:4n*(1n<<BigInt(k)),maxAxisSplits:4};
}

export function splitSpec(n,m,w,j,periodic=false){
 int(n,1n);int(m,64n);int(w,1n);int(j);if(typeof periodic!=="boolean"||n<=m||2n*n>3n*m||w>m/16n)throw Error("n in (m,3m/2], w<=m/16 required");
 const J=m/(4n*w);if(j>=J)throw Error("split index exceeds disjoint overlap family");
 if(!periodic){const s=n-m+j*w;return {n,m,w,j,periodic,splitCount:J,A:{start:0n,length:s+w},B:{start:s,length:n-s},overlap:[{start:s,length:w}]}}
 const s=n/2n,t=j*w;
 return {n,m,w,j,periodic,splitCount:J,A:{start:t,length:s+w},B:{start:(t+s)%n,length:n-s+w},overlap:[{start:t,length:w},{start:(t+s)%n,length:w}]};
}

export function splitAudit(n,m,w,periodic){
 if(!Number.isSafeInteger(n)||n>4096||!Number.isSafeInteger(m)||!Number.isSafeInteger(w))throw Error("numeric geometry audit budget");
 const J=Number(BigInt(m)/(4n*BigInt(w))),counts=Array(n).fill(0);let minimumSeparation=Infinity,maxChild=0;
 const set=(a)=>new Set(Array.from({length:Number(a.length)},(_,i)=>(Number(a.start)+i)%n));
 for(let j=0;j<J;j++){
  const z=splitSpec(BigInt(n),BigInt(m),BigInt(w),BigInt(j),periodic),A=set(z.A),B=set(z.B),O=new Set(z.overlap.flatMap(a=>[...set(a)]));
  maxChild=Math.max(maxChild,A.size,B.size);
  if(new Set([...A,...B]).size!==n||O.size!==w*(periodic?2:1)||[...A].some(x=>B.has(x)!==O.has(x))||maxChild>m)throw Error("split geometry failed");
  for(const x of O)counts[x]++;
  const R=[...A].filter(x=>!B.has(x)),S=[...B].filter(x=>!A.has(x));
  for(const x of R)for(const y of S){const d=Math.abs(x-y);minimumSeparation=Math.min(minimumSeparation,periodic?Math.min(d,n-d):d)}
 }
 const multiplicity=Math.max(...counts);return {n,m,w,periodic,splitCount:J,maxChild,maximumOverlapMultiplicity:multiplicity,minimumExclusiveSeparation:minimumSeparation,valid:multiplicity===1&&minimumSeparation>=w+1};
}

export function hierarchy(beta,w0,rho0=Q(1n,8n)){
 beta=positive(beta);int(w0,4n);rho0=nonnegative(rho0);if(cmp(rho0,Q(1n,8n))>0)throw Error("rho0 <=1/8 required");
 const m0=16n*w0,baseLog=mul(Q(36n*m0**4n),beta),baseExponent=ceilQ(mul(Q(2n),baseLog))-1n,logInflation=add(Q(8n),mul(Q(64n),rho0)),inflationExponent=ceilQ(mul(Q(2n),logInflation)),Cexp=baseExponent+inflationExponent,GapExp=Cexp+log2Majorant(beta)+1n;
 return {beta,w0,m0,rho0,baseLogOscillationUpper:baseLog,basePoincareDyadicExponent:baseExponent,logInflationUpper:logInflation,inflationDyadicExponent:inflationExponent,poincareDyadicExponent:Cexp,poincareUpper:dyadic(Cexp),dimensionlessGapDyadicExponent:GapExp,dimensionlessGapLower:dyadic(-GapExp),conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"assume for every rectangle, exterior and listed split in group k maximal correlation of exclusive regions <=rho0*2^-k; actual temporal-gauge cylinder/chain"};
}

export function verifyHierarchy(beta,w0,rho0,c){try{return serialize(c)===serialize(hierarchy(beta,w0,rho0))}catch{return false}}

export function mixingBudget(beta,q,w0){
 beta=positive(beta);q=nonnegative(q);if(cmp(q,Q(1n))>=0)throw Error("Dobrushin row must be <1");
 int(w0,4n);const m0=16n*w0,slack=sub(Q(1n),q),s=mul(slack,Q(w0)),s0=s[0]/s[1],prefactor=div(mul(Q(72n*(4n*m0)**4n),beta),slack),h=log2Majorant(prefactor),ok=s0>=9n&&s0>=h+3n;
 return {w0,m0,q,slack,crossOddsLogPrefactor:prefactor,prefactorDyadicExponent:h,initialDampingExponent:s0,certified:ok,scope:"log cross-odds <= prefactor*2^(8k-s0*2^k) for overlaps in group k"};
}

export function strongCertificate(beta,w0=null,K=24,bits=48){
 beta=positive(beta);const inc=improvedIncidence(beta[0],beta[1],K,bits),q=mul(Q(14n),inc.incidenceUpper),base={beta,K,bits,incidence:inc,q,continuumCertified:false};
 if(cmp(q,Q(1n))>=0)return {...base,certified:false,volumeUniformLatticeGapCertified:false,reason:"Stage 09 Dobrushin condition fails"};
 const automatic=w0===null;let steps=0;
 if(automatic){w0=4n;while(!mixingBudget(beta,q,w0).certified){w0*=2n;if(++steps>4096)throw Error("overlap search budget")}}
 const mix=mixingBudget(beta,q,w0);
 if(!mix.certified)return {...base,mix,automatic,steps,certified:false,volumeUniformLatticeGapCertified:false,reason:"specified overlap insufficient for uniform geometric envelope"};
 const h=hierarchy(beta,w0);
 return {...base,mix,automatic,steps,hierarchy:h,certified:true,volumeUniformLatticeGapCertified:true,dimensionlessGapDyadicExponent:h.dimensionlessGapDyadicExponent,dimensionlessGapLower:h.dimensionlessGapLower,scope:"unconditional volume-uniform spatial and temporal auxiliary Poincare bound under known Stage 09 strong-coupling influence condition; spatial extents >=4, time circumference >=3"};
}

export function verifyStrong(beta,w0,c){try{return serialize(c)===serialize(strongCertificate(beta,w0,c.K,c.bits))}catch{return false}}

export function groupEnvelope(c,k){
 if(!c.certified||!Number.isSafeInteger(k)||k<0||k>1024)throw Error("certified strong-coupling witness and group in 0..1024 required");
 const m=c.mix,n=BigInt(k),e=m.prefactorDyadicExponent+8n*n-m.initialDampingExponent*(1n<<n);
 return {k,logCrossOddsDyadicExponent:e,envelopeDyadicExponent: -3n-n,maximalCorrelationUpper:dyadic(e),envelopeUpper:dyadic(-3n-n),certified:e<= -3n-n};
}

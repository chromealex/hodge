import { Q, add, sub, mul, div, cmp, pow, neg, min, max, expUpper, serialize } from "./two-plaquettes.mjs";
import {uvCertificate,logBounds,piBounds} from "./uv-bridge.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(K,bits=64){if(!Number.isSafeInteger(K)||K<4||K>64||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("precision K 4..64, bits 16..256 required")}

export function floorQ(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

export function ceilQ(x){return -floorQ(neg(x))}

export function round(x,bits,up=false){const D=1n<<BigInt(bits),v=mul(x,Q(D));return Q(up?ceilQ(v):floorQ(v),D)}

export function feasibleSlope(H,c){
 H=nonnegative(H);c=nonnegative(c);if(cmp(c,Q(1n,5n))>0)return false;const t=sub(Q(1n,5n),c);
 return cmp(mul(H,mul(t,sub(Q(1n),t))),mul(Q(6n),c))>=0
}

export function tiltGap(H,bits=64){
 H=nonnegative(H);precision(16,bits);const fifth=Q(1n,5n);let lo=Q(0n),hi=fifth;
 for(let i=0;i<bits;i++){const m=div(add(lo,hi),Q(2n));if(feasibleSlope(H,m))lo=m;else hi=m}
 const explicit=H[0]===0n?Q(0n):max(Q(0n),sub(fifth,div(Q(6n,5n),H))),better=max(Q(0n),sub(fifth,div(Q(6n),add(mul(Q(5n),H),Q(24n))))),quarter=cmp(H,Q(3n))>=0?Q(1n,20n):Q(0n);
 const c=max(lo,max(explicit,max(better,quarter))),t=sub(fifth,c),lambda=add(Q(3n),mul(Q(5n),mul(H,c)));
 if(!feasibleSlope(H,c))throw Error("supersolution certificate failed");
 return {H,bits,c,angularAlphaMinimum:t,angularAlphaMaximum:add(fifth,c),radialAlphaMinimum:sub(Q(2n,5n),c),radialAlphaMaximum:add(Q(2n,5n),c),endpointPotentialLower:lambda,interiorPotentialLower:add(Q(3n),sub(mul(pow(H,2),mul(t,sub(Q(1n),t))),mul(H,c))),gapLower:lambda,poincareUpper:div(Q(1n),lambda),simpleGapLower:max(Q(3n),sub(H,Q(3n))),scope:"weighted round S^3 diffusion with density proportional to exp(h dot q), H=|h|; not physical transfer spectrum"}
}

export function verifyTilt(H,c){try{return serialize(c)===serialize(tiltGap(H,c.bits))}catch{return false}}

export function potentialAt(H,c,x,mode){
 H=nonnegative(H);c=nonnegative(c);x=rat(x);if(cmp(x,Q(-1n))<0||cmp(x,Q(1n))>0||!feasibleSlope(H,c)||!["radial-derivative","angular-l1"].includes(mode))throw Error("invalid supersolution point or mode");
 const a=sub(Q(1n),pow(x,2)),k=mode==="radial-derivative"?Q(2n):Q(1n),alpha=sub(div(k,Q(5n)),mul(c,x));
 return add(Q(3n),add(mul(mul(sub(k,mul(Q(5n),alpha)),H),x),mul(a,sub(mul(pow(H,2),mul(alpha,sub(Q(1n),alpha))),mul(H,c)))))
}

export function mixtureCertificate(H0,R,m=1n,K=24,bits=64){
 H0=nonnegative(H0);R=nonnegative(R);integer(m,1n);precision(K,bits);
 const Hmin=max(Q(0n),sub(H0,R)),tilt=tiltGap(Hmin,bits),lambda=tilt.gapLower,s=min(Q(1n,4n),tilt.poincareUpper),expArg=mul(Q(m),R),log2=logBounds(Q(2n),K),k=ceilQ(div(expArg,log2[0])),v=mul(Q(2n*m),mul(pow(R,2),s)),coeff=div(add(Q(1n),v),lambda);
 let expBound=k<=4096n?Q(1n<<k):null;
 if(cmp(expArg,Q(16n))<=0){const t=expUpper(expArg,64);expBound=expBound===null?t:min(expBound,t)}
 const materialized=expBound===null?null:div(add(Q(1n),mul(v,expBound)),lambda),logUpper=round(add(logBounds(coeff,K)[1],mul(Q(k),log2[1])),bits,true);
 return {H0,R,m,K,bits,Hmin,tilt,linearScoreVarianceCoefficientUpper:s,pairFieldDistanceSquaredUpper:mul(Q(4n*m),pow(R,2)),interpolationLogDensityCostUpper:expArg,exponentialDyadicExponent:k,exponentialUpper:expBound,materializedPoincareUpper:materialized,symbolicPoincareCoefficient:coeff,symbolicPoincareDyadicExponent:k,logPoincareUpper:logUpper,localGapLower:materialized===null?null:div(Q(1n),materialized),scope:"arbitrary correlated mixture of m product tilted Haar variables with each field in a radius-R ball around its fixed baseline of norm >=H0; no factorization of mixing law assumed"}
}

export function verifyMixture(H0,R,m,c){try{return serialize(c)===serialize(mixtureCertificate(H0,R,m,c.K,c.bits))}catch{return false}}

export function wilsonLocal(beta,kind="stationary",H0=Q(0n),m=1n,K=24,bits=64){
 beta=positive(beta);H0=nonnegative(H0);integer(m,1n);if(!["stationary","transition"].includes(kind))throw Error("stationary or transition required");
 const radius=mul(Q(kind==="stationary"?2n:1n),beta),baseBound=mul(Q(kind==="stationary"?4n:5n),beta);if(cmp(H0,baseBound)>0)throw Error("baseline lower exceeds Wilson maximum");
 return {beta,kind,H0,m,baselineMagnitudeUpper:baseBound,mixture:mixtureCertificate(H0,radius,m,K,bits),actualConditionalLocalBound:true,requiresPlaquetteIndependentGroup:m>1n,volumeUniformFullGapCertified:false,continuumCertified:false,scope:"actual stationary h^2 or ground-state transition conditional on all other slice links; m>1 requires a specified plaquette-independent group; only the conditional diffusion inequality"}
}

export function latentBudget(Hmin,Cfield,bits=64){
 Hmin=nonnegative(Hmin);Cfield=nonnegative(Cfield);const t=tiltGap(Hmin,bits),s=min(Q(1n,4n),t.poincareUpper),C=div(add(Q(1n),mul(s,Cfield)),t.gapLower);
 return {Hmin,Cfield,bits,tilt:t,scoreCoefficient:s,conditionalMixturePoincareUpper:C,conditionalOnLatentPoincare:true,scope:"requires actual Poincare inequality for the normalized field-mixing law with ambient Euclidean gradient; not a consequence of local conditional field bounds"}
}

export function collectiveBudget(beta,a,Astationary,Atransition,K=24,bits=64){
 beta=positive(beta);a=positive(a);Astationary=positive(Astationary);Atransition=positive(Atransition);precision(K,bits);
 if(cmp(Astationary,Q(1n))<0||cmp(Atransition,Q(1n))<0)throw Error("approximate tensorization constants >=1 required");
 const c=wilsonLocal(beta,"stationary",Q(0n),1n,K,bits).mixture,coeff=mul(pow(beta,2),mul(Astationary,Atransition)),z=c.materializedPoincareUpper===null?null:mul(coeff,c.materializedPoincareUpper),
 logZ=round(add(logBounds(coeff,K)[1],c.logPoincareUpper),bits,true),logGap=round(neg(add(logBounds(mul(Q(4n),a),K)[1],max(Q(0n),logZ))),bits),
 gap=z===null?null:div(Q(1n),mul(mul(Q(2n),a),add(Q(1n),z)));
 return {beta,a,Astationary,Atransition,K,bits,stationaryLocal:c,transitionScoreCovarianceUpper:Atransition,conditionalZUpper:z,logZUpper:logZ,physicalGapRationalLower:gap,logPhysicalGapLower:logGap,conditionalOnActualApproximateTensorization:true,physicalGapCertified:false,continuumCertified:false,scope:"Stage 25 with actual stationary and uniform transition approximate tensorization; the two collective constants are unproved in weak coupling"}
}

export function uvAudit(beta0,beta,D,E=Q(1n),a0=Q(1n),K=24,bits=64){
 beta0=positive(beta0);beta=positive(beta);D=nonnegative(D);E=positive(E);a0=positive(a0);precision(K,bits);
 const u=uvCertificate(beta0,beta,D,K),base={beta0,beta,D,E,a0,K,bits,conditionalOnUV:true,actualTrajectoryCertified:false,fullPhysicalGapCertified:false,continuumCertified:false};
 if(!u.certified)return {...base,certified:false,reason:u.reason};
 const a=round(sub(logBounds(a0,K)[1],u.logInverseSpacingRatio[0]),bits,true),mu=wilsonLocal(beta,"stationary",Q(0n),1n,K,bits).mixture,nu=wilsonLocal(beta,"transition",Q(0n),1n,K,bits).mixture,logAMu=round(add(a,mu.logPoincareUpper),bits,true),logANu=round(add(a,nu.logPoincareUpper),bits,true),
 logAllow=round(neg(add(logBounds(mul(Q(4n),mul(E,pow(beta,2))),K)[1],logAMu)),bits),log2=logBounds(Q(2n),K),s=mul(Q(3n,11n),pow(piBounds(K)[0],2)),rate=div(log2[1],log2[0]),muSlope=round(sub(s,mul(Q(2n),rate)),bits),nuSlope=round(sub(s,rate),bits);
 return {...base,certified:true,stationaryLocal:mu,transitionLocal:nu,logSpacingUpper:a,logSpacingTimesStationaryLocalPoincareUpper:logAMu,logSpacingTimesTransitionLocalPoincareUpper:logANu,asymptoticStationaryLocalDecaySlopeLower:muSlope,asymptoticTransitionLocalDecaySlopeLower:nuSlope,localBoundsScaleCompatible:muSlope[0]>0n&&nuSlope[0]>0n,logSufficientCollectiveProductAllowanceLower:logAllow,spacingBudgetCertified:cmp(add(a,logBounds(mul(Q(4n),E),K)[1]),Q(0n))<=0,scope:"conditional UV audit and sufficient upper budget on A_mu*A_nu; local bounds do not prove collective approximate tensorization or physical mass"}
}

export function verifyUV(beta0,beta,D,E,a0,c){try{return serialize(c)===serialize(uvAudit(beta0,beta,D,E,a0,c.K,c.bits))}catch{return false}}

export function antipodalCertificate(R,K=24,bits=64){
 R=positive(R);precision(K,bits);if(cmp(R,Q(16n))<0)throw Error("R >=16 required");
 const logP=round(sub(add(logBounds(Q(96n),K)[1],logBounds(R,K)[1]),R),bits,true),logC=round(sub(R,add(logBounds(Q(192n),K)[1],mul(Q(3n),logBounds(R,K)[1]))),bits);
 return {R,K,bits,logEquatorProbabilityUpper:logP,logPoincareLower:logC,exponentialRate:Q(1n),scope:"equal mixture of opposite tilted Haar laws; arbitrary mixture class obstruction, not a Wilson lower bound"}
}

export function tiltDiagnostic(H,points=8192){
 if(!Number.isFinite(H)||H<0||H>100000||!Number.isSafeInteger(points)||points<128||points>32768)throw Error("quadrature budget H in [0,1e5]");
 let Z=0,ms=Array(7).fill(0),rad=Array(3).fill(0),angV=Array(3).fill(0),angE=Array(3).fill(0);
 for(let i=0;i<points;i++){
  const theta=Math.PI*(i+.5)/points,x=Math.cos(theta),s=Math.sin(theta),t=2*Math.sin(theta/2)**2,w=Math.exp(-H*t)*s*s;Z+=w;for(let k=0;k<=6;k++)ms[k]+=w*t**k;
  for(let k=1;k<=3;k++)rad[k-1]+=w*k*k*t**(2*k-2)*s*s;
  for(let k=0;k<=2;k++){const a=t**k*s,d=(k?k*t**(k-1)*s*s:0)+t**k*x;angV[k]+=w*a*a/3;angE[k]+=w*(d*d+2*t**(2*k))/3}
 }
 const radialRatios=rad.map((v,i)=>{const k=i+1;return v/Z/(ms[2*k]/Z-(ms[k]/Z)**2)}),angularRatios=angE.map((v,i)=>v/angV[i]);
 return {H,points,radialRayleigh:radialRatios,angularRayleigh:angularRatios,minimumTrialRayleigh:Math.min(...radialRatios,...angularRatios),scope:"floating point quadrature of trial Rayleigh quotients; not a spectral lower-bound computation"}
}

export function antipodalDiagnostic(R,points=16384){
 if(!Number.isFinite(R)||R<1||R>256||!Number.isSafeInteger(points)||points<1024||points>65536)throw Error("mixture quadrature budget R in [1,256]");
 let Z=0,V=0,E=0,p=0;
 for(let i=0;i<points;i++){const t=Math.PI*(i+.5)/points,x=Math.cos(t),s=Math.sin(t),w=.5*(Math.exp(R*(x-1))+Math.exp(R*(-x-1)))*s*s,f=Math.max(-1,Math.min(1,R*x));Z+=w;V+=w*f*f;if(Math.abs(x)<1/R){E+=w*R*R*s*s;p+=w}}
 return {R,points,equatorProbability:p/Z,trialPoincareLower:V/E,logTrialPoincareLower:Math.log(V/E),scope:"numerical quadrature of a trial function for the symmetric two-tilt mixture"}
}

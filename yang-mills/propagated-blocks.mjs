import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function ceilQ(x){x=nonnegative(x);return (x[0]+x[1]-1n)/x[1]}

export function strictUnit(x){x=positive(x);if(cmp(x,Q(1n))>=0)throw Error("ratio in (0,1) required");return x}

export function expTaylorLower(x,K=12){x=nonnegative(x);if(!Number.isSafeInteger(K)||K<0||K>256)throw Error("Taylor order 0..256");let term=Q(1n),sum=term;for(let j=1;j<=K;j++){term=div(mul(term,x),Q(BigInt(j)));sum=add(sum,term)}return sum}

export function geometricTail(p){p=strictUnit(p);return sub(div(add(Q(1n),p),pow(sub(Q(1n),p),3)),Q(1n))}

export function kineticPlan(bt,kind="auto"){
 bt=positive(bt);if(!["auto","all-beta","fast"].includes(kind)||cmp(bt,Q(1n))<0)throw Error("temporal beta >=1 and valid mode required");
 if(kind==="auto")kind=cmp(bt,Q(100n))>=0?"fast":"all-beta";
 if(kind==="fast"&&cmp(bt,Q(100n))<0)throw Error("fast bound requires beta_t >=100");
 const scale=kind==="fast"?2n:6n,ell=ceilQ(mul(Q(scale),bt)),slope=kind==="fast"?Q(59n,20n):Q(3n),den=kind==="fast"?19n:20n,expLower=expTaylorLower(slope,12),p=Q(1n,den),tail=geometricTail(p),delta=kind==="fast"?Q(1n,4n):tail;
 if(cmp(expLower,Q(den))<=0||cmp(tail,delta)>0)throw Error("kinetic bound failed");
 return {bt,kind,scale,ell,perLabelExponentLower:slope,expLower,geometricRatioUpper:p,characterTailUpper:tail,kernelDeviationUpper:delta,kernelLower:sub(Q(1n),delta),kernelUpper:add(Q(1n),delta),scope:"actual ell-step one-link normalized SU(2) kinetic density bound, all fields"};
}

export function verifyKinetic(bt,c){try{return serialize(c)===serialize(kineticPlan(bt,c.kind))}catch{return false}}

export function damping(beta,n){beta=positive(beta);integer(n,1n);return Q(n*(n+2n)*beta[1],2n*beta[0]+(2n*n+1n)*beta[1])}

export function weightedBudget(bs,ell,delta,p,m){
 bs=nonnegative(bs);integer(ell,1n);delta=strictUnit(delta);p=strictUnit(p);integer(m,1n);
 const q=add(delta,mul(Q(4n*(ell-1n)),bs)),qMajor=add(delta,mul(Q(4n*ell),bs)),s=add(delta,mul(Q(28n*ell),bs));
 const base={bs,ell,delta,p,m,q,qMajor,combinedBudget:s,certified:false};
 if(cmp(p,qMajor)<=0)return {...base,reason:"weighted propagation denominator not positive"};
 const den=sub(p,qMajor),space=div(mul(Q(24n*ell),bs),den),time=div(Q(2n*ell,m),den),row=add(space,time);
 return {...base,spatialRowUpper:space,temporalRowUpper:time,weightedRowUpper:row,certified:cmp(row,Q(1n))<0,scope:"averaged temporal-column cover; local spatial perturbation propagated from its single changed time"};
}

export function anisotropic(bs,bt,a=Q(1n),kind="auto",K=24){
 bs=nonnegative(bs);bt=positive(bt);a=positive(a);
 if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision K in 4..64");
 const kinetic=kineticPlan(bt,kind),ell=kinetic.ell,delta=kinetic.kernelDeviationUpper,s=add(delta,mul(Q(28n*ell),bs)),product=mul(bs,bt),
 base={bs,bt,a,K,kinetic,ell,product,combinedBudget:s,strictCondition:cmp(s,Q(1n))<0,continuumCertified:false,weakSpatialCouplingGapCertified:false};
 if(cmp(s,Q(1n))>=0)return {...base,certified:false,reason:"sufficient propagated-influence condition not strictly satisfied"};
 const p=div(add(Q(1n),s),Q(2n)),m=1n+ceilQ(div(Q(4n*ell),sub(Q(1n),s))),w=weightedBudget(bs,ell,delta,p,m),linear=div(sub(Q(1n),s),Q(ell)),logGap=div(neg(logBounds(s,K)[1]),Q(ell));
 if(!w.certified)throw Error("explicit weighted cover failed");
 return {...base,certified:true,volumeUniformLatticeGapCertified:true,exampleCover:w,ratioExpression:"s^(1/ell)",dimensionlessGapLinearLower:linear,dimensionlessGapLogLower:max(linear,logGap),physicalGapLower:div(max(linear,logGap),a),scope:"all-beta_t>=1 anisotropic Wilson transfer, stronger for beta_t>=100; bound uses limit over strict weighted rates, fixed-volume trace limit first"};
}

export function verifyAnisotropic(bs,bt,a,c){try{return serialize(c)===serialize(anisotropic(bs,bt,a,c.kinetic.kind,c.K))}catch{return false}}

export function hamiltonian(kappa,lambda,K=24){
 kappa=positive(kappa);lambda=nonnegative(lambda);if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision K in 4..64");
 const product=mul(kappa,lambda),s=add(Q(1n,4n),mul(Q(56n),product)),base={kappa,lambda,K,product,strictProductThreshold:Q(3n,224n),limitingBudget:s,certified:false,fullSpacetimeContinuumCertified:false};
 if(cmp(s,Q(1n))>=0)return {...base,reason:"sufficient strong spatial coupling criterion failed"};
 const denom=mul(Q(2n),kappa),linear=div(sub(Q(1n),s),denom),logGap=div(neg(logBounds(s,K)[1]),denom);
 return {...base,certified:true,spatialVolumeUniformGapLower:max(linear,logGap),linearGapLower:linear,analyticFormula:"-log(1/4+56*kappa*lambda)/(2*kappa)",timeContinuumAtFixedSpatialVolume:true,scope:"Stage 43 fixed-spatial-volume norm-resolvent limit of anisotropic transfer; no spatial continuum or thermodynamic-limit construction"};
}

export function verifyHamiltonian(kappa,lambda,c){try{return serialize(c)===serialize(hamiltonian(kappa,lambda,c.K))}catch{return false}}

export function sum(v){return v.reduce(add,Q(0n))}

export function mm(A,B){return A.map(row=>B[0].map((_,j)=>sum(row.map((v,i)=>mul(v,B[i][j])))))}

export function binaryKernel(r){r=nonnegative(r);if(cmp(r,Q(1n))>=0)throw Error("r <1");return [0,1].map(i=>[0,1].map(j=>div(i===j?add(Q(1n),r):sub(Q(1n),r),Q(2n))))}

export function binaryLocal(r,weights,ell,j,tilt,left=0,right=1){
 const K=binaryKernel(r);if(!Array.isArray(weights)||weights.length<4||weights.length>65||weights.some(w=>!Array.isArray(w)||w.length!==2)||!Number.isSafeInteger(ell)||ell<1||ell>=weights.length||!Number.isSafeInteger(j)||j<1||j>=weights.length-1||![0,1].includes(left)||![0,1].includes(right))throw Error("binary bridge diagnostic budget");
 const W=weights.map(w=>w.map(positive)),N=W.length-1;tilt=positive(tilt);
 function segment(i,k,w){let A=K;for(let t=i+1;t<k;t++)A=mm(A.map(row=>row.map((v,h)=>mul(v,w[t][h]))),K);return A}
 function marginals(w){const z=segment(0,N,w)[left][right];return Array.from({length:N-1},(_,i)=>{const t=i+1;return div(mul(mul(segment(0,t,w)[left][0],w[t][0]),segment(t,N,w)[0][right]),z)})}
 let theta=Q(0n);for(let t=0;t+ell<=N;t++){const A=segment(t,t+ell,W).flat(),hi=A.reduce(max),lo=A.reduce(min);theta=max(theta,div(sub(hi,lo),add(hi,lo)))}
 const V=W.map(w=>[...w]);V[j][0]=mul(V[j][0],tilt);
 const u=marginals(W),v=marginals(V),tv0=abs(sub(u[j-1],v[j-1])),results=u.map((p,i)=>{const t=i+1,k=Math.floor(Math.abs(t-j)/ell),tv=abs(sub(p,v[i])),upper=mul(tv0,pow(theta,k));return {t,k,tv,upper,verified:cmp(tv,upper)<=0}});
 if(results.some(x=>!x.verified))throw Error("local bridge propagation failed");
 return {r,ell,j,tilt,theta,localMarginalTV:tv0,results,verified:true,scope:"exact rational two-state bridge with arbitrary positive site weights; not Wilson spectrum"};
}

export function coverFn(ell,m,q,p){
 if(!Number.isSafeInteger(ell)||ell<1||ell>16||!Number.isSafeInteger(m)||m<1||m>1024)throw Error("finite cover budget");q=nonnegative(q);p=strictUnit(p);if(cmp(q,p)>=0)throw Error("q<p required");
 const term=k=>div(pow(q,Math.floor(k/ell)),pow(p,Math.floor(k/ell)+1));
 const t=mul(Q(2n,BigInt(m)),sum(Array.from({length:m},(_,i)=>term(i+1)))),sp=Array.from({length:m},(_,i)=>sum(Array.from({length:m},(_,j)=>term(Math.abs(i-j))))).reduce(max),temporalUpper=div(Q(BigInt(2*ell),BigInt(m)),sub(p,q)),spatialUpper=div(Q(BigInt(2*ell)),sub(p,q));
 if(cmp(t,temporalUpper)>0||cmp(sp,spatialUpper)>0)throw Error("weighted sums failed");
 return {ell,m,q,p,temporalSumUpper:t,spatialSumUpper:sp,temporalUpper,spatialUpper,verified:true};
}

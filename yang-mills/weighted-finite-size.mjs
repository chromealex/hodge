import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {eye,zeros,plus,minus,scale,mm,tr,eqM,psd} from "./accelerated-schur.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function ceilSqrt(x){count(x);let lo=0n,hi=1n;while(hi*hi<x)hi*=2n;while(hi-lo>1n){const m=(lo+hi)/2n;if(m*m>=x)hi=m;else lo=m}return hi}

export function weights(l,h=ceilSqrt(l)){
 count(l,2n);count(h);if(l>100000n)throw Error("materialized shell budget <=100000");
 let S1=0n,S2=0n,D1=0n,D2=0n;for(let r=0n;2n*r<l;r++){const n=l-2n*r,next=n>2n?n-2n:0n,shell=n**4n-next**4n,w=h+r,a=r===0n?h:1n;S1+=shell*w;S2+=shell*w*w;D1+=a*a*n**3n;D2+=a*a*(2n*n**3n-n*n)}
 return {l,h,S1,S2,D1,D2,transferFactor:Q(h*S1,S2),pairPenalty:Q(12n*D1+3n*D2,S2),localThresholdAtUnitAngle:Q(12n*D1+3n*D2,h*S1)};
}

export function flatWeights(l){count(l,2n);return {l,transferFactor:Q(1n),pairPenalty:Q(18n*l-3n,l*l),localThresholdAtUnitAngle:Q(18n*l-3n,l*l)}}

export function finiteSize(l,gamma,rho,h=ceilSqrt(l)){
 gamma=nn(gamma);rho=unit(rho);const w=weights(l,h),raw=sub(mul(gamma,w.transferFactor),mul(rho,w.pairPenalty)),f=flatWeights(l),flatRaw=sub(gamma,mul(rho,f.pairPenalty));
 return {...w,gamma,rho,weightedRawLower:raw,flatRawLower:flatRaw,weightedGapLower:max(Q(0n),raw),flatGapLower:max(Q(0n),flatRaw),globalGapLower:max(Q(0n),max(raw,flatRaw)),sufficientLocalGapThreshold:mul(rho,w.localThresholdAtUnitAngle),conditionalOnUniformExteriorLocalGap:true,fullYangMillsGapCertified:false,scope:"full 4D Wilson single-link heatbath sum, every extent >= l+1; local gap input is an actual all-exterior bound or invariant-space form bound, not a sampled boundary"};
}

export function wilson(l,beta,h=ceilSqrt(l)){
 beta=nn(beta);const rho=min(Q(1n),div(beta,Q(3n))),g=max(Q(0n),sub(Q(1n),mul(Q(18n),rho))),k=mul(Q(192n*l**4n),beta),K=(k[0]+k[1]-1n)/k[1],cap=K>4096n?4096n:K;
 // retain symbolic exponent if too large; a smaller exponent would be unsafe for a lower.
 const density=K<=4096n?Q(1n,1n<<cap):null,local=density===null?g:max(g,density),c=finiteSize(l,local,rho,h);
 return {...c,beta,stage42ConservativeLocalLower:g,elementaryLocalDensityExponent:K,elementaryLocalDensityLower:density,usedLocalLower:local,actualFiniteWilsonInput:true,strongCouplingCertificate:c.globalGapLower[0]>0n,uniformWeakCouplingCertified:false,scope:"actual sufficient input from Stage42 and bounded-density product comparison only; not a new weak-coupling bound"};
}

export function target(l,rho,globalTarget,h=ceilSqrt(l)){rho=unit(rho);globalTarget=nn(globalTarget);const w=weights(l,h);return {...w,rho,globalTarget,requiredWeightedLocalLower:div(add(globalTarget,mul(rho,w.pairPenalty)),w.transferFactor),requiredFlatLocalLower:add(globalTarget,mul(rho,flatWeights(l).pairPenalty)),scope:"sufficient local input, not a measured Wilson gap"}}

export function verify(l,g,r,h,c){try{return serialize(c)===serialize(finiteSize(l,g,r,h))}catch{return false}}

export function geometryAudit(L,l,h){
 if(!Number.isSafeInteger(L)||!Number.isSafeInteger(l)||!Number.isSafeInteger(h)||l<2||L<=l||L>8||h<1)throw Error("geometry audit budget");
 const V=L**4,S=[1,L,L*L,L**3],coord=x=>S.map(s=>Math.floor(x/s)%L),step=(x,i)=>coord(x)[i]===L-1?x-(L-1)*S[i]:x+S[i],N=4*V;
 const w=x=>{const c=coord(x);return c.some(z=>z>=l)?0n:BigInt(h+Math.min(...c.map(z=>Math.min(z,l-1-z))))};
 let a=0n,b=0n,c1=0n,c2=0n;for(let x=0;x<V;x++){const z=w(x);a+=z;b+=z*z;c1+=z*w(step(x,0));c2+=z*w(step(step(x,0),1))}
 const C=weights(BigInt(l),BigInt(h));if(a!==C.S1||b!==C.S2||b-c1!==C.D1||b-c2!==C.D2)throw Error("autocorrelation");
 const adj=Array.from({length:N},()=>new Set());
 for(let x=0;x<V;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const f=[4*x+i,4*step(x,i)+j,4*step(x,j)+i,4*x+j];for(const e of f)for(const d of f)if(e<d){if(adj[e].has(d))throw Error("pair multiplicity");adj[e].add(d);adj[d].add(e)}}
 const hist=[0,0,0];for(let e=0;e<N;e++){const u=coord(Math.floor(e/4)),ct=[0,0,0];for(const f of adj[e]){const v=coord(Math.floor(f/4)),d=u.reduce((s,x,i)=>s+Math.min(Math.abs(x-v[i]),L-Math.abs(x-v[i])),0);if(d>2)throw Error("pair displacement");ct[d]++}if(ct.join(",")!=="3,12,3")throw Error("neighbor count");if(e===0)ct.forEach((v,i)=>hist[i]=v)}
 return {L,l,h,weights:C,neighborDisplacementCounts:hist,verified:true};
}

export function diag(xs){return xs.map((v,i)=>xs.map((_,j)=>i===j?v:Q(0n)))}

export function outer(v,w){return v.map(x=>w.map(y=>mul(x,y)))}

export function projection(mu,mask){return mu.map((_,i)=>mu.map((p,j)=>((i^j)&~mask)?Q(0n):div(p,sum(mu.filter((_,k)=>!((i^k)&~mask))))))}

export function operatorAudit(){
 const M=4,N=16,I=eye(N),raw=Array.from({length:N},(_,x)=>Q(Array.from({length:M},(_,i)=>((x>>i)&1)===((x>>((i+1)%M))&1)?17n:16n).reduce((a,b)=>a*b,1n))),Z=sum(raw),mu=raw.map(x=>div(x,Z)),metric=diag(mu),P=Array.from({length:M},(_,i)=>minus(I,projection(mu,1<<i))),H=P.reduce(plus,zeros(N)),rho=Q(1n,16n),gamma=Q(1n,2n),h=2n,w=[2n,3n,2n],S1=w.reduce((a,b)=>a+b,0n),S2=w.reduce((a,b)=>a+b*b,0n),D=S2-w[0]*w[1]-w[1]*w[2];
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){const A=plus(mm(P[i],P[j]),mm(P[j],P[i])),near=j-i===1||j-i===M-1;if(!psd(mm(metric,near?plus(A,scale(plus(P[i],P[j]),rho)):A)))throw Error("pair inequality")}
 let B=zeros(N);
 for(let t=0;t<M;t++){const mask=[0,1,2].reduce((a,b)=>a|(1<<((t+b)%M)),0),E=projection(mu,mask),Hb=[0,1,2].map(i=>P[(t+i)%M]).reduce(plus,zeros(N)),Hw=[0,1,2].map(i=>scale(P[(t+i)%M],Q(w[i]))).reduce(plus,zeros(N));
 if(!psd(mm(metric,minus(Hb,scale(minus(I,E),gamma))))||!psd(mm(metric,minus(mm(Hw,Hw),scale(Hw,mul(Q(h),gamma))))))throw Error("local gap");B=plus(B,scale(mm(Hw,Hw),Q(1n,S2)))}
 const correction=mul(rho,Q(2n*D,S2)),factor=Q(h*S1,S2),g=sub(mul(gamma,factor),correction);
 if(!psd(mm(metric,minus(B,scale(H,mul(gamma,factor)))))||!psd(mm(metric,plus(minus(mm(H,H),B),scale(H,correction))))||!psd(mm(metric,minus(mm(H,H),scale(H,g))))||cmp(g,Q(0n))<=0)throw Error("finite-size comparison");
 return {gamma,rho,weights:w,transferFactor:factor,correction,globalLower:g,verified:true,scope:"exact rational four-site binary Gibbs model, not Wilson spectrum"};
}

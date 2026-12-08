import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function sum(x){return x.reduce(add,Q(0n))}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt extents >=2 required");return [...s]}

export function ratio(r,m){
 r=unit(r);if(cmp(r,Q(1n))===0||!Number.isSafeInteger(m)||m<1||m>4096)throw Error("r<1; m=1..4096");
 const d=sub(Q(1n),r),chi=div(add(Q(1n),r),d),loss=div(mul(Q(2n),mul(r,sub(Q(1n),pow(r,m)))),mul(Q(BigInt(m)),mul(d,add(Q(1n),r)))),linearLoss=div(mul(Q(2n),mul(r,sub(Q(1n),pow(r,m)))),mul(Q(BigInt(m)),mul(d,add(Q(1n),pow(r,m+1)))));
 return {r,m,susceptibility:chi,taperRatio:sub(Q(1n),loss),linearBridgeRatio:sub(Q(1n),linearLoss),scope:"exact scalar stationary covariance; linear endpoint residual is an UPPER on true conditional variance"}
}

export function budget(d,l,u,m){
 d=unit(d);l=unit(l);u=pos(u);count(m);if(!d[0]||!l[0]||cmp(u,Q(1n))<0)throw Error("d,l positive, u>=1");
 const taper=max(div(d,sub(Q(2n),d)),sub(Q(1n),div(Q(1n),mul(Q(m),d)))),minor=mul(pow(l,2),taper),K2=div(pow(add(Q(1n),pow(u,2)),2),l),loss=div(add(div(Q(1n),d),div(K2,pow(d,2))),Q(m)),long=max(Q(0n),sub(Q(1n),loss));
 return {d,l,u,m,taperLower:taper,minorizationLower:minor,endpointPredictionConstantSquared:K2,longBlockErrorUpper:loss,longBlockLower:long,stationaryAdditiveSlabLower:max(minor,long),conditionalOnDensityAndMixingBounds:true,fullYangMillsGapCertified:false,scope:"stationary positive reversible transfer; p>=l, p<=u, sup |p^n-1|<=u(1-d)^(n-1), centered norm <=1-d; no finite cyclic uniform-in-M claim"}
}

export function target(d,l,u,epsilon){epsilon=pos(epsilon);if(cmp(epsilon,Q(1n))>=0)throw Error("epsilon<1");const b=budget(d,l,u,1n),m=ceilQ(div(b.longBlockErrorUpper,epsilon));return {d,l,u,epsilon,sufficientLength:m,certifiedLower:sub(Q(1n),epsilon),scope:"sufficient stationary additive slab length, not an actual gap measurement"}}

export function wilson(beta,shape,m,K=24){
 beta=nn(beta);shape=shapeCheck(shape);count(m);if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");
 const V=shape.reduce((a,b)=>a*b,1n),D=2n*V+1n,k=ceilQ(div(mul(Q(2n*D),beta),logBounds(Q(2n),K)[0]));
 if(2n*k>4096n)return {beta,shape,V,D,m,K,k,budget:null,minorizationSymbolic:`2^(-${5n*k}) / (2-2^(-${k}))`,actualFiniteSpatialWilsonBound:true,uniformInSpatialVolume:false,fullYangMillsGapCertified:false};
 const d=Q(1n,1n<<k),l=Q(1n,1n<<(2n*k)),u=Q(1n<<(2n*k));return {beta,shape,V,D,m,K,k,budget:budget(d,l,u,m),halfGapLength:target(d,l,u,Q(1n,2n)).sufficientLength,actualFiniteSpatialWilsonBound:true,uniformInSpatialVolume:false,fullYangMillsGapCertified:false,scope:"actual finite Wilson tree minorization Stage28/71; stationary physical path, no scale-uniform claim"}
}

export function verifyWilson(b,s,m,c){try{return serialize(c)===serialize(wilson(b,s,m,c.K))}catch{return false}}

export function finiteTaper(r,m,M){
 r=unit(r);if(cmp(r,Q(1n))>=0||!Number.isSafeInteger(m)||!Number.isSafeInteger(M)||m<1||M<1||m>256||M>256)throw Error("finite taper budget");
 let V=Q(BigInt(M)),T=V;for(let j=1;j<M;j++){const v=mul(Q(2n*BigInt(M-j)),pow(r,j));V=add(V,v);if(j<m)T=add(T,mul(v,Q(BigInt(m-j),BigInt(m))))}
 const exact=div(T,V),lower=ratio(r,m).taperRatio;if(cmp(exact,lower)<0)throw Error("taper lower");return {r,m,M,variance:V,tapered:T,exact,lower,verified:true}
}

export function enumerate(r,m,M){
 r=unit(r);if(cmp(r,Q(1n))>=0||!Number.isSafeInteger(m)||!Number.isSafeInteger(M)||m<1||M<1||m>7||M>10)throw Error("enumeration budget");
 const P=[[div(add(Q(1n),r),Q(2n)),div(sub(Q(1n),r),Q(2n))],[div(sub(Q(1n),r),Q(2n)),div(add(Q(1n),r),Q(2n))]],taper=finiteTaper(r,m,M),d=sub(Q(1n),r),l=d,u=add(Q(1n),r);
 let energy=Q(0n),unconditional=Q(0n),prediction=Q(0n);
 for(let start=1-m;start<M;start++){const groups=Array.from({length:4},()=>[Q(0n),Q(0n),Q(0n)]);
 for(let x=0;x<1<<(m+2);x++){const bit=i=>(x>>i)&1;let p=Q(1n,2n),v=0;for(let i=0;i<=m;i++)p=mul(p,P[bit(i)][bit(i+1)]);for(let i=1;i<=m;i++)if(start+i>=1&&start+i<=M)v+=bit(i)?-1:1;
 const g=groups[2*bit(0)+bit(m+1)];g[0]=add(g[0],p);g[1]=add(g[1],mul(p,Q(BigInt(v))));g[2]=add(g[2],mul(p,Q(BigInt(v*v))))}
 for(const [w,x,y] of groups){const p=div(pow(x,2),w);energy=add(energy,sub(y,p));prediction=add(prediction,p);unconditional=add(unconditional,y)}}
 energy=div(energy,Q(BigInt(m)));prediction=div(prediction,Q(BigInt(m)));unconditional=div(unconditional,Q(BigInt(m)));
 const c=budget(d,l,u,BigInt(m)),actual=div(energy,taper.variance);
 if(cmp(unconditional,taper.tapered)||cmp(add(energy,prediction),unconditional)||cmp(actual,c.stationaryAdditiveSlabLower)<0)throw Error("stationary block form");
 return {r,m,M,energy,prediction,unconditional,variance:taper.variance,actualRatio:actual,certificate:c,verified:true,scope:"exact stationary binary Markov chain diagnostic, not Wilson spectrum"}
}

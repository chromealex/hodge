import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {eye,zeros,plus,minus,scale,mm,tr,eqM,psd} from "./accelerated-schur.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("invalid count");return x}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function overlapStep(g,rho,nu){g=nn(g);rho=unit(rho);nu=nn(nu);return {g,rho,nu,lower:div(mul(g,sub(Q(1n),rho)),add(Q(1n),nu)),conditionalOnActualMarginalAngle:true}}

export function hierarchy(beta,s,K=24){
 beta=nn(beta);count(s);if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("precision 4..64");
 const b=mul(beta,Q(s)),l2=logBounds(Q(2n),K)[0],k=ceilQ(div(mul(Q(2n),b),l2)),h=ceilLog2(ceilQ(max(Q(1n),b)))+4n,baseExponent=ceilQ(div(mul(Q(12n),b),l2)),shift=k+baseExponent,base=k<=4096n?128n*h*(1n<<k):null,lower=shift<=4096n?Q(1n,512n*h*(1n<<shift)):null;
 return {beta,s,K,b,marginExponent:k,h,baseLength:base,baseLengthExpression:`128 * ${h} * 2^${k}`,baseComparisonExponent:baseExponent,totalDyadicExponent:shift,uniformConditionalGapLower:lower,uniformConditionalGapExpression:`1 / (${512n*h} * 2^${shift})`,angleSumUpper:Q(1n,8n),overlapSumUpper:Q(1n,2n),actualFixedExteriorComponentGap:true,fullYangMillsGapCertified:false,scope:"component-time-site heatbath sum on finite OPEN conditional Wilson column chains, arbitrary positive site weights, fixed exterior; independent of temporal length and surrounding volume, not full physical transfer"};
}

export function level(beta,s,j,N,K=24){
 count(j,0n);if(j>2048n)throw Error("materialized level budget");count(N);const h=hierarchy(beta,s,K);if(h.baseLength===null)throw Error("symbolic base; level not materialized");let cap=h.baseLength;for(let i=0n;i<j;i++)cap=3n*cap/2n;
 const next=3n*cap/2n,b=(h.h+j)*(1n<<h.marginExponent);
 if(N<=cap||N>next)throw Error("N must be in (level cap, next cap]");
 const choices=(2n*cap-N)/b,rho=j<=4096n?Q(1n,1n<<(j+4n)):null;
 if(choices<1n)throw Error("overlap geometry");const nu=Q(1n,choices);
 return {j,N,cap,next,overlap:b,choices,angleUpper:rho,meanOverlapUpper:nu,levelFactor:overlapStep(Q(1n),rho,nu).lower,verified:choices*b<=2n*cap-N&&cmp(nu,Q(4n*b,cap))<=0}
}

export function verifyHierarchy(beta,s,c){try{return serialize(c)===serialize(hierarchy(beta,s,c.K))}catch{return false}}

export function physicalTarget(g,a,k=13n,d=14n){g=nn(g);a=pos(a);count(k);count(d);return {g,a,k,d,squaredPhysicalLower:div(g,mul(pow(a,2),mul(Q(4n*k),add(Q(d*d),g)))),conditionalOnActualFullSpacetimeGap:true,fullYangMillsGapCertified:false,scope:"Stage74 target ONLY; do not input fixed-exterior component gap as full gap without a separate collective comparison"}}

export function diag(xs){return xs.map((x,i)=>xs.map((_,j)=>i===j?x:Q(0n)))}

export function outer(v,w){return v.map(x=>w.map(y=>mul(x,y)))}

export function projection(mu,mask){return mu.map((_,i)=>mu.map((p,j)=>((i^j)&~mask)?Q(0n):div(p,sum(mu.filter((_,l)=>!((i^l)&~mask))))))}

export function overlapAudit(){
 // 3-bit chain: overlapping A={0,1}, B={1,2}; arbitrary inhomogeneous site weights.
 const raw=Array.from({length:8},(_,x)=>Q(BigInt((x&1?3:1)*(x&2?2:1)*(x&4?1:4)*(((x&1)===((x>>1)&1))?2:1)*((((x>>1)&1)===((x>>2)&1))?2:1)))),Z=sum(raw),mu=raw.map(x=>div(x,Z)),M=diag(mu),I=eye(8),A=projection(mu,3),B=projection(mu,6),C=minus(M,outer(mu,mu)),D=mm(M,minus(scale(I,Q(2n)),plus(A,B)));
 const tab=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>sum(mu.filter((_,x)=>(x&1)===i&&((x>>2)&1)===j))));
 const rows=tab.map(sum),cols=[0,1].map(j=>sum(tab.map(r=>r[j]))),det=sub(mul(tab[0][0],tab[1][1]),mul(tab[0][1],tab[1][0])),rho2=div(pow(det,2),[...rows,...cols].reduce(mul,Q(1n))),rho=Q(1n,2n);
 if(cmp(rho2,pow(rho,2))>0||!psd(minus(D,scale(C,sub(Q(1n),rho))))||!eqM(mm(A,A),A)||!eqM(mm(B,B),B)||eqM(mm(A,B),mm(B,A)))throw Error("overlap angle diagnostic");
 return {mu,exclusiveMarginal:tab,rhoSquared:rho2,rhoUpper:rho,verified:true,scope:"exact rational three-site Gibbs chain; no Wilson spectral computation"};
}

export function canonicalAudit(){
 const n=4,N=1<<n,raw=Array.from({length:N},(_,x)=>Q(BigInt(Array.from({length:n},(_,i)=>((x>>i)&1)?i+2:1).reduce((a,b)=>a*b,1)*Array.from({length:n-1},(_,i)=>((x>>i)&1)===((x>>(i+1))&1)?2:1).reduce((a,b)=>a*b,1)))),Z=sum(raw),mu=raw.map(x=>div(x,Z)),I=eye(N),M=diag(mu),C=minus(M,outer(mu,mu)),H=Array.from({length:n},(_,i)=>minus(I,projection(mu,1<<i))).reduce(plus,zeros(N));
 let hybrid=Q(1n),conditional=Q(1n);for(let i=0;i<n;i++){const low=(1<<i)-1;for(let x=0;x<N;x++)for(let y=0;y<N;y++){
 const u=(y&low)|(x&~low),w=(x&low)|(y&~low);hybrid=max(hybrid,div(mul(mu[x],mu[y]),mul(mu[u],mu[w])));
 const yi=(y>>i)&1,marg=sum(mu.filter((_,t)=>((t>>i)&1)===yi)),v=(u&~(1<<i))|(yi<<i),cond=div(mu[v],add(mu[u&~(1<<i)],mu[u|(1<<i)]));conditional=max(conditional,div(marg,cond));
 }}
 const lower=Q(1n,BigInt(n)*4096n);if(cmp(hybrid,Q(16n))>0||cmp(conditional,Q(256n))>0||!psd(minus(mm(M,H),scale(C,lower))))throw Error("canonical path audit");
 return {n,hybridRatioUpper:hybrid,conditionalReplacementRatioUpper:conditional,conservativeGapLower:lower,verified:true,scope:"finite binary chain with bond values in [1/2,2] after common normalization; exact rational diagnostic"};
}

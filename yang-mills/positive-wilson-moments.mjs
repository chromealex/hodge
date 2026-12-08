import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {eye,zeros,plus,minus,scale,mm,eqM,psd,inv,block} from "./accelerated-schur.mjs";
import {stability,gapFromH} from "./stable-schur-moments.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function unitOpen(x){x=nn(x);if(cmp(x,Q(1n))>=0)throw Error("0<=x<1");return x}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt extents >=2 required");return [...s]}

export function pow2(k){count(k,0n);return k<=4096n?1n<<k:null}

export function tail(z,n){z=pos(z);count(n,0n);if(n>4096n)throw Error("materialized tail degree <=4096; use plan");const rho=div(Q(1n),add(Q(1n),z)),t=mul(pow(rho,Number(n)),add(Q(1n),mul(Q(n),sub(Q(1n),rho))));return {z,n,rho,relativeTailUpper:t}}

export function cutoff(z,j){z=pos(z);count(j);const n=ceilQ(div(Q(2n*(j+1n)),div(z,add(Q(1n),z))));return {z,j,cutoff:n,relativeTailExponent:j,scope:"positive geometric deficit series; tail <=2^-j"}}

export function cyclePlan(beta,shape,j){beta=pos(beta);shape=shapeCheck(shape);count(j);const V=shape.reduce((x,y)=>x*y,1n),D=2n*V+1n,k=ceilQ(mul(Q(4n*D),beta)),factor=2n*k+j+2n,p=pow2(k),buffer=p===null?null:1n+factor*p;return {beta,shape,V,treeComplement:D,minorizationDyadicExponent:k,buffer,bufferExpression:"1 + "+factor+" * 2^"+k,pairRelativeErrorExponent:j,actualWilsonBound:true,fullYangMillsGapCertified:false,scope:"cyclic physical pair form relative to true stationary pair, time complement at least buffer; finite volume cost"}}

export function polynomialPlan(beta,faces,j){beta=pos(beta);count(faces);count(j);const m=[1n,ceilQ(mul(Q(16n),beta)),ceilLog2(faces)+j+1n].reduce((x,y)=>x>y?x:y);return {beta,faces,j,firstOmittedDegree:m,perFaceDegree:m-1n,relativeNormalizedErrorExponent:j,actualWilsonBound:true,scope:"product of nonnegative plaquette Taylor weights; exact positive Haar integration required"}}

export function combine(z,c,tailFraction,cycleErr,quadErr){
 z=pos(z);c=pos(c);tailFraction=unitOpen(tailFraction);cycleErr=unitOpen(cycleErr);quadErr=unitOpen(quadErr);
 const lo=mul(sub(Q(1n),tailFraction),mul(sub(Q(1n),cycleErr),sub(Q(1n),quadErr))),hi=mul(add(Q(1n),cycleErr),add(Q(1n),quadErr)),theta=max(sub(Q(1n),lo),sub(hi,Q(1n)));
 return {z,c,tailFraction,cycleErr,quadErr,relativeHLower:lo,relativeHUpper:hi,theta,...stability(z,theta,c),fullYangMillsGapCertified:false,scope:"all forms evaluated in exact retained stationary Hilbert norm; numerical integration error not automatically certified"};
}

export function totalPlan(beta,shape,k,j){
 beta=pos(beta);shape=shapeCheck(shape);count(k);count(j);
 const zExponent=k+j+4n,zpow=pow2(zExponent),marginExponent=zExponent+j+6n;
 if(zpow===null)return {beta,shape,k,j,zExponent,marginExponent,materialized:false,fullYangMillsGapCertified:false};
 const z=Q(1n,zpow),s=cutoff(z,marginExponent),cycle=cyclePlan(beta,shape,marginExponent),time=cycle.buffer===null?null:(s.cutoff+cycle.buffer<3n?3n:s.cutoff+cycle.buffer),faces=time===null?null:6n*cycle.V*time,poly=faces===null?null:polynomialPlan(beta,faces,marginExponent);
 const errpow=pow2(marginExponent),cpow=pow2(k),cert=errpow===null||cpow===null?null:combine(z,Q(1n,cpow),Q(1n,errpow),Q(1n,errpow),Q(1n,errpow));
 return {beta,shape,k,j,zExponent,z,marginExponent,cutoff:s,cycle,time,faces,polynomial:poly,certificate:cert,materialized:time!==null&&cert!==null,conditionalOnFiberCoefficient:true,fullYangMillsGapCertified:false,scope:"sufficient exact positive moment calculation budget; not a feasible-runtime claim"};
}

export function sphereMoment(exponents){if(!Array.isArray(exponents)||exponents.length!==4||exponents.some(x=>!Number.isSafeInteger(x)||x<0||x>256))throw Error("four exponents 0..256");if(exponents.some(x=>x%2))return Q(0n);let numerator=1n,denominator=1n,total=0;for(const x of exponents){for(let i=1;i<x;i+=2)numerator*=BigInt(i);total+=x/2}for(let i=0;i<total;i++)denominator*=BigInt(4+2*i);return Q(numerator,denominator)}

export function firstOrder(beta,shape,N,lag){beta=pos(beta);shape=shapeCheck(shape);count(N,3n);count(lag);if(lag>=N)throw Error("distinct time slices");const V=shape.reduce((x,y)=>x*y,1n),faces=6n*V*N,x=mul(Q(2n*faces),beta),error=min(Q(1n),div(pow(x,2),Q(2n))),base={beta,shape,N,lag,faces,globalFirstOrderNormalizer:add(Q(1n),mul(Q(faces),beta)),polynomialDeficit:Q(1n,4n),tailLossUpper:error,scope:"actual finite cyclic Wilson integral for a single spatial fundamental plaquette trace at two distinct times; first-order global Taylor only"};
 if(cmp(error,Q(1n))===0)return {...base,certified:false,lower:Q(0n),upper:Q(2n)};
 return {...base,certified:true,lower:mul(Q(1n,4n),sub(Q(1n),error)),upper:min(Q(2n),div(Q(1n,4n),sub(Q(1n),error)))}
}

export function verifyTotal(beta,s,k,j,c){try{return serialize(c)===serialize(totalPlan(beta,s,k,j))}catch{return false}}

export function audit(z=Q(1n,4n),n=8){z=pos(z);if(!Number.isSafeInteger(n)||n<1||n>64)throw Error("audit degree 1..64");
 const L=[[0,0,0,0],[0,6,1,1],[0,1,5,1],[0,1,1,4]].map(r=>r.map(x=>Q(BigInt(x),16n))),P=minus(eye(4),L),I=eye(2),H=block(mm(L,inv(plus(L,scale(eye(4),z)))),0,0,2,2),rho=div(Q(1n),add(Q(1n),z)),w0=sub(Q(1n),rho);let W=eye(4),Hn=zeros(2);
 for(let l=1;l<=n;l++){W=mm(W,P);const D=minus(I,block(W,0,0,2,2));if(!psd(D))throw Error("positive deficit");Hn=plus(Hn,scale(D,mul(w0,pow(rho,l))))}
 const t=tail(z,BigInt(n)).relativeTailUpper;if(!psd(minus(H,Hn))||!psd(minus(Hn,scale(H,sub(Q(1n),t))))||Hn[0].some(x=>x[0]))throw Error("relative tail audit");
 const perturb=Q(1n,1000n),Hhat=scale(Hn,pow(add(Q(1n),perturb),2)),cert=combine(z,Q(1n,8n),t,perturb,perturb);
 if(!psd(minus(Hhat,scale(H,cert.relativeHLower)))||!psd(minus(scale(H,cert.relativeHUpper),Hhat)))throw Error("composition audit");
 if(cert.certified){const S=minus(block(L,0,0,2,2),mm(block(L,0,2,2,2),mm(inv(block(L,2,2,2,2)),block(L,2,0,2,2)))),Shat=scale(minus(inv(minus(I,Hhat)),I),z);if(!psd(minus(Shat,scale(S,cert.relativeLower)))||!psd(minus(scale(S,cert.relativeUpper),Shat)))throw Error("relative Schur audit")}
 return {z,n,H,Hn,tail:t,certificate:cert,verified:true,scope:"exact rational positive contraction diagnostic, not numerical Wilson spectrum"};
}

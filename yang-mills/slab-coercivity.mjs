import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {eye,zeros,plus,minus,scale,mm,tr,eqM,psd} from "./accelerated-schur.mjs";
import {projection,diag,outer} from "./overlap-coercivity.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt extents >=2 required");return [...s]}

export function expBits(x,K=24){x=nn(x);if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");return ceilQ(div(x,logBounds(Q(2n),K)[0]))}

export function lowerDyadic(d,e){count(d);count(e,0n);return e<=4096n?Q(1n,d*(1n<<e)):null}

export function chain(b,periodic=false,K=24){
 b=nn(b);if(typeof periodic!=="boolean")throw Error("boolean periodic flag");
 const k=expBits(mul(Q(2n),b),K),k8=expBits(mul(Q(8n),b),K),seam=periodic?k:0n,h=ceilLog2(ceilQ(max(Q(1n),b)))+4n,exponent=k+k8+seam,den=512n*h;
 return {b,periodic,K,h,marginExponent:k,baseExponent:k8,seamExponent:seam,totalExponent:exponent,baseLength:k<=4096n?128n*h*(1n<<k):null,denominatorFactor:den,conditionalGapLower:lowerDyadic(den,exponent),gapExpression:`1 / (${den} * 2^${exponent})`,actualConditionalChainBound:true,fullYangMillsGapCertified:false,scope:"arbitrary positive site priors; bonds bounded exp(+/-b); open or periodic chain of >=3 sites; whole layer/site refresh"};
}

export function graphBudget(beta,M,C,d,K=24){
 beta=nn(beta);count(M);count(C,0n);count(d,0n);const k=expBits(mul(Q(4n*(C+d)),beta),K);
 return {beta,M,C,d,K,exponent:k,gapLower:lowerDyadic(M,k),gapExpression:`1 / (${M} * 2^${k})`,scope:"bounded factor graph, product site priors; C max cut-crossing nonunary factors, d max incident nonunary factors"};
}

export function spatialSlice(beta,shape,K=24){
 shape=shapeCheck(shape);const sorted=[...shape].sort((a,b)=>a<b?-1:a>b?1:0),V=shape.reduce((a,b)=>a*b,1n),M=3n*V,C=[3n*V,4n*(1n+sorted[0]+sorted[0]*sorted[1])+12n].reduce((a,b)=>a<b?a:b);
 return {shape,sorted,V,M,cutwidthUpper:C,degreeUpper:4n,...graphBudget(beta,M,C,4n,K),actualFixedNeighborSliceBound:true,scope:"all central spatial links given neighboring time slices; arbitrary unary temporal fields; lexicographic spatial ordering"};
}

export function spacetime(beta,shape,a=Q(1n),K=24){
 beta=nn(beta);a=pos(a);const sl=spatialSlice(beta,shape,K),ch=chain(mul(Q(sl.M),beta),true,K),exponent=sl.exponent+ch.totalExponent,den=sl.M*ch.denominatorFactor,gamma=lowerDyadic(den,exponent),b0=gamma===null?null:div(gamma,mul(Q(52n),add(Q(196n),gamma)));
 return {beta,shape:sl.shape,a,K,slice:sl,temporal:ch,fullHeatbathExponent:exponent,fullHeatbathDenominatorFactor:den,fullHeatbathGapLower:gamma,fullHeatbathGapExpression:`1 / (${den} * 2^${exponent})`,physicalGapSquaredLower:b0===null?null:div(b0,pow(a,2)),actualFiniteSpatialUniformTimeBound:true,uniformInSpatialVolume:false,continuumCertified:false,scope:"actual auxiliary Wilson cyclic space-time SINGLE-link heatbath, uniform in even time circumference >=4 at FIXED finite spatial volume; Stage74 bridge, not a weak-coupling continuum result"};
}

export function slab(beta,crossFaces,periodic=false,K=24){
 beta=nn(beta);count(crossFaces,0n);return {beta,crossFaces,...chain(mul(beta,Q(crossFaces)),periodic,K),scope:"fixed-cross-section spatial strip with all other directions included in layer variables; at most crossFaces interaction factors crossing adjacent layer cut; external fields fixed; gap is for WHOLE-layer updates"};
}

export function verifySpacetime(beta,s,a,c){try{return serialize(c)===serialize(spacetime(beta,s,a,c.K))}catch{return false}}

export function geometryAudit(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>512)throw Error("geometry budget");
 shape=[...shape].sort((a,b)=>a-b);const V=shape.reduce((a,b)=>a*b,1),M=3*V,S=[1,shape[0],shape[0]*shape[1]],shift=(x,i)=>Math.floor(x/S[i])%shape[i]===shape[i]-1?x-(shape[i]-1)*S[i]:x+S[i],faces=[];
 for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)faces.push([3*x+i,3*shift(x,i)+j,3*shift(x,j)+i,3*x+j]);
 const crossing=Array(M+1).fill(0),inc=Array(M).fill(0);for(const f of faces){if(new Set(f).size!==4)throw Error("non-distinct face");for(const e of f)inc[e]++;for(let t=Math.min(...f)+1;t<=Math.max(...f);t++)crossing[t]++}
 const c=Math.max(...crossing),cap=spatialSlice(Q(1n),shape.map(BigInt)).cutwidthUpper,layerCross=Array.from({length:3},(_,i)=>Array(shape[i]).fill(0));
 for(const f of faces)for(let i=0;i<3;i++){const coords=[...new Set(f.map(e=>Math.floor(Math.floor(e/3)/S[i])%shape[i]))];if(coords.length===2){if(shape[i]===2){/* both oriented interfaces identified by base vertex; count below */}else {const x=coords.find(x=>coords.includes((x+1)%shape[i]));if(x===undefined)throw Error("nonadjacent slab");layerCross[i][x]++}}}
 if(BigInt(c)>cap||inc.some(x=>x!==4)||layerCross.some((v,i)=>shape[i]>2&&v.some(x=>x!==2*V/shape[i])))throw Error("cutwidth bound");
 return {shape,V,M,actualCutwidth:c,cutwidthUpper:cap,degree:Math.max(...inc),orientedInterfaceFaces:shape.map(x=>2*V/x),verified:true};
}

export function binaryAudit(){
 const n=4,N=1<<n,bit=(x,i)=>(x>>i)&1,site=(i,v)=>Q(BigInt(v?i+2:1)),K=(i,x,y)=>Q(x===y?2n:1n, x===y?1n:2n),raw=Array.from({length:N},(_,x)=>{let r=Q(1n);for(let i=0;i<n;i++){r=mul(r,site(i,bit(x,i)));if(i)r=mul(r,K(i-1,bit(x,i-1),bit(x,i)))}return r}),Z=sum(raw),mu=raw.map(x=>div(x,Z));
 let ratio=Q(1n),stepBound=Q(1n);
 // Actual hybrid distribution (prefix of y, suffix of x) including the next replacement y_i.
 for(let i=0;i<n;i++){const low=(1<<i)-1,one=1<<i,weights=Array.from({length:N},()=>[Q(0n),Q(0n)]);
 for(let x=0;x<N;x++)for(let y=0;y<N;y++){const u=(y&low)|(x&~low),p=bit(y,i);weights[u][p]=add(weights[u][p],mul(mu[x],mu[y]))}
 for(let u=0;u<N;u++)for(let p=0;p<2;p++){const v=(u&~one)|(p<<i),cond=div(mu[v],add(mu[u&~one],mu[u|one])),target=mul(mu[u],cond);ratio=max(ratio,div(weights[u][p],target))}
 }
 const I=eye(N),M=diag(mu),C=minus(M,outer(mu,mu)),H=Array.from({length:n},(_,i)=>minus(I,projection(mu,1<<i))).reduce(plus,zeros(N)),g=Q(1n,BigInt(n)*256n);
 if(cmp(ratio,Q(256n))>0||!psd(minus(mm(M,H),scale(C,g))))throw Error("improved canonical path audit");
 // Add seam bounded [1/2,2]; gap comparison loses at most ratio 4.
 const rawC=raw.map((r,x)=>mul(r,K(n-1,bit(x,n-1),bit(x,0)))),ZC=sum(rawC),mc=rawC.map(x=>div(x,ZC)),Mc=diag(mc),Cc=minus(Mc,outer(mc,mc)),Hc=Array.from({length:n},(_,i)=>minus(I,projection(mc,1<<i))).reduce(plus,zeros(N));
 if(!psd(minus(mm(Mc,Hc),scale(Cc,div(g,Q(4n))))))throw Error("seam comparison audit");
 return {mu,hybridReplacementRatio:ratio,analyticRatioUpper:Q(256n),openGapLower:g,periodicGapLower:div(g,Q(4n)),verified:true,scope:"exact rational four-site binary chain with nonuniform fields; no Wilson spectral computation"};
}

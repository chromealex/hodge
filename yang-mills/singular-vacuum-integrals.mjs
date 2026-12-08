import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function pos(x){x=rat(x);if(x[0]<=0n)throw Error("positive required");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==4||s.some(x=>typeof x!=="bigint"||x<2n))throw Error("four extents >=2 required");return [...s]}

export function quarticBudget(beta,K=24){
 beta=pos(beta);if(cmp(beta,Q(1n))<0)throw Error("beta>=1");if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");
 const [lo,hi]=logBounds(beta,K),factor=div(Q(1n),pow(beta,3)),lower=mul(Q(1n,1n<<19n),mul(factor,add(Q(1n),lo))),upper=mul(Q(1n<<15n),mul(factor,add(Q(1n),hi)));
 return {beta,K,logLower:lo,logUpper:hi,lower,upper,domain:"product of four unit balls in R^3, Lebesgue measure",exactAnalyticIntegralEnclosure:true,fullYangMillsGapCertified:false,scope:"quartic polynomial integral only; not a numerical integration of Wilson measure"};
}

export function powers(shape){
 shape=shapeCheck(shape);const V=shape.reduce((a,b)=>a*b,1n);
 return {shape,V,rawDimension:12n*V,gaugeDimension:3n*(V-1n),hardDimension:9n*(V-1n),constantDimension:12n,regularMinimumDimension:3n*V+3n,untwistedPower:Q(9n*V-3n,2n),untwistedLogPower:1,twistedPower:Q(9n*V,2n),twistedLogPower:0,ratioPower:Q(3n,2n),ratioLogPower:-1,actualFixedFourTorusOrder:true,constantsUniformInVolume:false,constantsEvaluated:false,fullYangMillsGapCertified:false,scope:"two-sided fixed-volume orders for action-minimum-subtracted Wilson integrals; not a uniform physical-time estimate"};
}

export function verifyBudget(beta,c){try{return serialize(c)===serialize(quarticBudget(beta,c.K))}catch{return false}}

export function dot(a,b){return sum(a.map((x,i)=>mul(x,b[i])))}

export function cross(a,b){return [sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))]}

export function potential(X){if(!Array.isArray(X)||X.length!==4||X.some(v=>!Array.isArray(v)||v.length!==3))throw Error("four 3-vectors");X=X.map(v=>v.map(rat));let e=Q(0n);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const c=cross(X[i],X[j]);e=add(e,dot(c,c))}return e}

export function pivotAudit(r,rows){
 r=pos(r);if(!Array.isArray(rows)||rows.length!==3||rows.some(v=>!Array.isArray(v)||v.length!==3))throw Error("three [parallel,perp1,perp2] rows");rows=rows.map(v=>v.map(rat));const r2=pow(r,2),X=[[r,Q(0n),Q(0n)],...rows],y2=sum(rows.map(v=>add(pow(v[1],2),pow(v[2],2)))),p=potential(X),lower=mul(r2,y2),small=rows.every(v=>cmp(pow(v[0],2),div(r2,Q(4n)))<=0&&cmp(add(pow(v[1],2),pow(v[2],2)),div(r2,Q(16n)))<=0),upper=small?mul(Q(5n),lower):null;
 if(cmp(p,lower)<0||upper!==null&&cmp(p,upper)>0)throw Error("pivot estimate");
 return {r,rows,quartic:p,pivotLower:lower,smallTube:small,tubeUpper:upper,verified:true};
}

export function dyadicAudit(n){
 if(!Number.isSafeInteger(n)||n<0||n>128)throw Error("n 0..128");const beta=Q(1n<<BigInt(4*n)),scale=div(Q(1n),pow(beta,3)),shells=[];
 // Proxy integral r^5 min(r^6,beta^-3/r^6) dr, on dyadic shells:
 // r>=2^-n contributes beta^-3 log2 on each shell.
 for(let j=0;j<n;j++){const high=Q(1n,1n<<BigInt(j)),low=div(high,Q(2n));shells.push({low,high,proxyWithoutLog2:scale})}
 const core=div(scale,Q(12n)),log2=logBounds(Q(2n),24),lower=add(core,mul(Q(BigInt(n)),mul(scale,log2[0]))),upper=add(core,mul(Q(BigInt(n)),mul(scale,log2[1])));
 return {n,beta,shells,core,proxyIntegralLower:lower,proxyIntegralUpper:upper,verified:true,scope:"exact rational bounds on radial proxy integral, not full Wilson partition integral"};
}

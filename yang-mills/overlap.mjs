import { lattice, shift, plaquetteEdges } from "./lattice.mjs";
import { Q, add, sub, mul, div, cmp, min, max, expUpper, serialize } from "./two-plaquettes.mjs";

export function cover(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<4)||shape.reduce((a,b)=>a*b,1)>100000)throw Error("three spatial extents >=4, at most 100000 sites required");
 const L=lattice(shape),shared=Array(L.edges).fill(0),outer=Array(L.edges).fill(0);let blocks=0;
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++)for(const along of [mu,nu]){
  const a=plaquetteEdges(L,x,mu,nu),b=plaquetteEdges(L,shift(L,x,along),mu,nu),common=a.filter(e=>b.includes(e)),all=[...new Set([...a,...b])];
  if(common.length!==1||all.length!==7)throw Error("degenerate cover");
  shared[common[0]]++;for(const e of all)if(e!==common[0])outer[e]++;blocks++;
 }
 return {shape:[...shape],sites:L.sites,links:L.edges,blocks,sharedMin:shared.reduce((a,b)=>Math.min(a,b),Infinity),sharedMax:shared.reduce((a,b)=>Math.max(a,b),0),outerMin:outer.reduce((a,b)=>Math.min(a,b),Infinity),outerMax:outer.reduce((a,b)=>Math.max(a,b),0),verified:shared.every(n=>n===2)&&outer.every(n=>n===12)};
}

export function floorNonnegative(a,D){if(a[0]<0n)throw Error("nonnegative required");return a[0]*D/a[1]}

export function improvedIncidence(p,q,K=24,bits=48){
 if(typeof p!=="bigint"||typeof q!=="bigint"||p<=0n||q<=0n||!Number.isSafeInteger(K)||K<0||K>128||!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("positive rational beta, K in [0,128], bits in [8,128] required");
 const beta=Q(p,q),H=mul(Q(6n),beta),t=add(H,div(mul(H,H),Q(8n))),D=1n<<BigInt(bits);let lower=Q(0n),usedTaylor=false;
 if(cmp(t,Q(BigInt(K+2)))<0){const E=expUpper(t,K);lower=Q(floorNonnegative(div(Q(1n),E),D),D);usedTaylor=true;}
 const slack=mul(Q(3n,40n),lower),x=mul(beta,sub(Q(1n,2n),slack));
 return {beta,H,t,K,bits,densityLower:lower,slack,incidenceUpper:x,usedTaylor};
}

export function inverseOnes(x){
 if(x[0]<0n)throw Error("negative influence");const z=sub(Q(1n),mul(Q(2n),x)),det=sub(z,mul(Q(6n),mul(x,x)));if(cmp(z,Q(0n))<=0||cmp(det,Q(0n))<=0)throw Error("internal comparison not available");
 const shared=div(add(Q(1n),mul(Q(4n),x)),det),outer=div(add(Q(1n),mul(x,shared)),z);
 return {shared,outer,average:div(add(shared,mul(Q(6n),outer)),Q(7n))};
}

export function rowBudget(x,r){
 if(cmp(r,Q(0n))<=0||cmp(r,Q(1n))>0)throw Error("r in (0,1] required");const s=mul(x,add(Q(12n),add(r,div(Q(1n),r)))),u=inverseOnes(x),d=sub(s,Q(1n)),shared=add(Q(1n),mul(d,u.shared)),outer=add(Q(1n),mul(d,u.outer)),averaged=add(Q(1n),mul(d,u.average));
 return {singleSiteTiltedRow:s,sharedBlockRow:shared,outerBlockRow:outer,averagedCoverRow:averaged,inverseOnes:u};
}

export function certificate(p,q,K=24,bits=48){
 const a=improvedIncidence(p,q,K,bits),x=a.incidenceUpper,unweighted=mul(Q(14n),x),base={...a,unweightedSingleSiteRow:unweighted,spatialExtentsMin:4,timeCircumferenceMin:3,coverMultiplicity:14,continuumCertified:false};
 if(cmp(unweighted,Q(1n))>=0)return {...base,criterion:false,globalGapCertified:false,reason:"14 x >= 1; sufficient criterion not met"};
 const D=1n<<BigInt(bits),ok=k=>k>0n&&x[0]*(12n*k*D+k*k+D*D)<x[1]*k*D;let lo=0n,hi=D;while(hi-lo>1n){const k=(hi+lo)/2n;if(ok(k))hi=k;else lo=k}
 const r=Q(hi,D),rows=rowBudget(x,r),positive=hi<D;
 if(!ok(hi)||ok(hi-1n)||cmp(rows.averagedCoverRow,Q(1n))>=0)throw Error("invalid comparison witness");
 return {...base,criterion:true,ratioUpper:r,dimensionlessGapLower:sub(Q(1n),r),gridIndex:String(hi),weightedRows:rows,globalGapCertified:positive,reason:positive?"positive fixed-spacing transfer gap":"dyadic grid too coarse for positive gap"};
}

export function verify(p,q,c){try{return serialize(c)===serialize(certificate(p,q,c.K,c.bits))}catch{return false}}

import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, serialize } from "./two-plaquettes.mjs";
import {uvCertificate,logBounds,piBounds} from "./uv-bridge.mjs";
import {fiberCertificate} from "./relative-spectrum.mjs";
import {lattice,shift,plaquetteEdges} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(K,bits=64){if(!Number.isSafeInteger(K)||K<4||K>64||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("K in 4..64, bits in 16..256 required")}

export function floorQ(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

export function ceilQ(x){return -floorQ(neg(x))}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function log2Majorant(x){return ceilLog2(ceilQ(max(Q(1n),positive(x))))}

export function floorShift(n,k){integer(n);integer(k);return n===0n||k>=BigInt(n.toString(2).length)?0n:n>>k}

export function ceilShift(n,k){const v=floorShift(n,k);return v===0n?(n===0n?0n:1n):v+((v<<k)===n?0n:1n)}

export function dyadic(e){if(typeof e!=="bigint")throw Error("signed exponent required");if(e>4096n||e< -4096n)return null;return e>=0n?Q(1n<<e):Q(1n,1n<<(-e))}

export function round(x,bits,up=false){const D=1n<<BigInt(bits),v=mul(x,Q(D));return Q(up?ceilQ(v):floorQ(v),D)}

export function intervalBudget(beta,r,K=24,bits=64){
 beta=positive(beta);integer(r,1n);precision(K,bits);const f=fiberCertificate(beta,1n,K,bits),k=f.localCoefficientDyadicExponent;
 const exponent=r===1n?0n:floorShift(r-2n,k),coefficient=mul(Q(r===1n?4n:2n),beta),d=dyadic(-exponent);
 return {beta,r,K,bits,dampingExponent:k,coefficient,decayDyadicExponent:exponent,intervalNormUpper:d===null?null:mul(coefficient,d),gaugeInvariant:true,scope:"free-end chain interval interaction; symbolic upper coefficient times 2^(-decayDyadicExponent)"};
}

export function tailBudget(beta,R,K=24,bits=64){
 beta=positive(beta);integer(R,2n);precision(K,bits);const f=fiberCertificate(beta,1n,K,bits),k=f.localCoefficientDyadicExponent,h0=log2Majorant(mul(Q(12n),beta)),h=floorShift(R-2n,k),c=ceilShift(R,k)+1n,e=h0+2n*k+ceilLog2(c)-h;
 return {beta,R,K,bits,dampingExponent:k,dampingFloor:h,linearPrefactorUpper:c,log2TailUpper:e,tailNormUpper:dyadic(e),scope:"sum of sup norms of omitted length >=R induced intervals touching any one retained raw link; actual per-link bound, not a spectral norm error"};
}

export function cutoffCertificate(beta,target=40n,countLog2=0n,K=24,bits=64){
 beta=positive(beta);integer(target,1n);integer(countLog2);precision(K,bits);const f=fiberCertificate(beta,1n,K,bits),k=f.localCoefficientDyadicExponent,h0=log2Majorant(mul(Q(12n),beta)),j=target+countLog2,z=2n*k+j+h0,H=2n*(z>4n?z:4n),e=h0+2n*k+ceilLog2(H+3n)-H;
 if(e> -j)throw Error("cutoff certificate failed");
 const R=k+BigInt(H.toString(2).length)+2n<=4096n?2n+(H<<k):null,logR=round(add(mul(Q(k),f.log2[1]),logBounds(Q(H+2n),K)[1]),bits,true);
 if(R!==null&&tailBudget(beta,R,K,bits).log2TailUpper> -j)throw Error("cutoff replay failed");
 return {beta,target,countLog2,K,bits,dampingExponent:k,H,firstOmittedLength:R,firstOmittedLengthSymbolic:{additive:2n,coefficient:H,dyadicExponent:k},logCutoffLengthUpper:logR,perLinkTailDyadicExponent:-e,perLinkTailNormUpper:dyadic(e),aggregateTailDyadicExponent:-e-countLog2,aggregateTailNormUpper:dyadic(e+countLog2),volumeUniformLocalInteractionTailCertified:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"actual first elimination only; for a region of at most 2^countLog2 retained links, sum of norms touching that region is <=2^-target"};
}

export function verifyCutoff(beta,target,countLog2,c){try{return serialize(c)===serialize(cutoffCertificate(beta,target,countLog2,c.K,c.bits))}catch{return false}}

export function boundaryCertificate(beta,affectedLog2,target=40n,K=24,bits=64){
 beta=positive(beta);integer(affectedLog2);integer(target,1n);precision(K,bits);const f=fiberCertificate(beta,1n,K,bits),k=f.localCoefficientDyadicExponent,h0=log2Majorant(mul(Q(8n),beta)),H=affectedLog2+target+h0,d=k+BigInt(H.toString(2).length)+1n<=4096n?1n+(H<<k):null,logD=round(add(mul(Q(k),f.log2[1]),logBounds(Q(H+1n),K)[1]),bits,true);
 return {beta,affectedLog2,target,K,bits,dampingExponent:k,H,bufferBonds:d,bufferSymbolic:{additive:1n,coefficient:H,dyadicExponent:k},logBufferUpper:logD,logBoundaryCorrectionVariationDyadicExponent:target,logBoundaryCorrectionVariationUpper:dyadic(-target),scope:"arbitrary positive correlated endpoint weights; change retained data only inside two unchanged buffers of this length, affecting <=2^affectedLog2 eliminated columns"};
}

export function verifyBoundary(beta,affectedLog2,target,c){try{return serialize(c)===serialize(boundaryCertificate(beta,affectedLog2,target,c.K,c.bits))}catch{return false}}

export function localConditionalBudget(beta,target=40n,regionLog2=0n,K=24,bits=64){
 const c=cutoffCertificate(beta,target,regionLog2,K,bits);
 return {cutoff:c,logDensityOscillationDyadicExponent:c.aggregateTailDyadicExponent-1n,conditionalTVDyadicExponent:c.aggregateTailDyadicExponent+1n,conditionalTVUpper:dyadic(-c.aggregateTailDyadicExponent-1n),scope:"same exterior comparison of exact induced infinite-time specification and truncated interactions; not a difference of their unconditional marginals"};
}

export function uvRange(beta0,beta,D,target=40n,a0=Q(1n),K=24,bits=64){
 beta0=positive(beta0);beta=positive(beta);a0=positive(a0);integer(target,1n);precision(K,bits);const u=uvCertificate(beta0,beta,D,K),base={beta0,beta,D,target,a0,K,bits,conditionalOnUV:true,actualTrajectoryCertified:false,physicalGapCertified:false,continuumCertified:false};
 if(!u.certified)return {...base,certified:false,reason:u.reason};
 const levels=u.dyadicLevelInterval.map(k=>k<2n?2n:k),mLog2=3n*levels[1]+2n,regionLog2=4n*levels[1]+2n,c=cutoffCertificate(beta,target,regionLog2,K,bits),b=boundaryCertificate(beta,mLog2,target,K,bits),t=u.logInverseSpacingRatio.map((v,i)=>round(v,bits,i===1)),l0=logBounds(a0,K)[1],s=mul(Q(3n,11n),pow(piBounds(K)[0],2)),f=fiberCertificate(beta,1n,K,bits),slope=round(sub(s,div(mul(Q(2n),f.log2[1]),f.log2[0])),bits);
 return {...base,certified:true,levels,mLog2,regionLog2,cutoff:c,boundary:b,logInverseSpacing:t,logPhysicalCutoffUpper:round(sub(add(l0,c.logCutoffLengthUpper),t[0]),bits,true),logPhysicalBufferUpper:round(sub(add(l0,b.logBufferUpper),t[0]),bits,true),asymptoticDecaySlopeLower:slope,vanishingPhysicalRangeAsymptotically:slope[0]>0n,scope:"conditional fixed physical isotropic box; bounds summed interaction tail in a region of that size and endpoint variation, not actual continuum convergence"};
}

export function verifyUV(beta0,beta,D,target,a0,c){try{return serialize(c)===serialize(uvRange(beta0,beta,D,target,a0,c.K,c.bits))}catch{return false}}

export function geometryAudit(shape,selected=null){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("geometry audit budget <=4096 vertices");
 const L=lattice(shape);
 if(selected===null){selected=[];for(let x=0;x<L.sites;x++){const y=Math.floor(x/L.strides[1])%shape[1],z=Math.floor(x/L.strides[2])%shape[2];if(y%2===0&&z%2===0&&y+1<shape[1]&&z+1<shape[2])selected.push(3*x)}}
 if(!Array.isArray(selected)||!selected.length||selected.some(e=>!Number.isSafeInteger(e)||e<0||e>=L.edges)||new Set(selected).size!==selected.length)throw Error("invalid selected links");
 const F=new Set(selected),sp=new Map(selected.map(e=>[e,new Set()])),touch=Array.from({length:L.edges},()=>new Set()),vertices=Array.from({length:L.sites},()=>new Set());
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){const ids=plaquetteEdges(L,x,mu,nu),S=ids.filter(e=>F.has(e));if(S.length>1)throw Error("two eliminated links share a plaquette");if(S.length)for(const e of ids)if(e!==S[0]){sp.get(S[0]).add(e);touch[e].add(S[0])}}
 for(const e of F){const x=Math.floor(e/3),mu=e%3;vertices[x].add(e);vertices[shift(L,x,mu)].add(e)}
 const maxOf=a=>Math.max(0,...a),support=maxOf([...sp.values()].map(s=>s.size)),space=maxOf(touch.map(s=>s.size)),time=maxOf(vertices.map(s=>s.size));
 if(support>12||space>4||time>6)throw Error("incidence invariant");
 return {shape:[...shape],selected: F.size,spatialColumnsPerInducedChainUpper:support,affectedChainsPerRetainedSpatialLinkUpper:space,affectedChainsPerTemporalLinkUpper:time,verified:true};
}

export function binaryInput(a,site,signs=null){
 a=positive(a);if(cmp(a,Q(1n))<0||!Array.isArray(site)||site.length<1||site.length>24||site.some(v=>!Array.isArray(v)||v.length!==2))throw Error("positive binary model, 1..24 sites, weight >=1 required");
 site=site.map(v=>v.map(positive));signs=signs===null?Array(site.length-1).fill(1):signs;
 if(!Array.isArray(signs)||signs.length!==site.length-1||signs.some(v=>v!==1&&v!==-1))throw Error("one signed bond per adjacent pair required");
 return {a,site,signs};
}

export function bond(a,i,j,sign){const b=(i===j)===(sign===1)?a:div(Q(1n),a);return div(b,add(a,div(Q(1n),a)))}

export function partition(model,i=0,j=model.site.length-1){
 if(i>j)return Q(1n);
 const {a,site,signs}=model;let v=site[i].map(x=>div(x,Q(2n)));
 for(let t=i+1;t<=j;t++)v=[0,1].map(y=>mul(site[t][y],add(mul(v[0],bond(a,0,y,signs[t-1])),mul(v[1],bond(a,1,y,signs[t-1])))));
 return add(v[0],v[1]);
}

export function intervalRatio(model,i,j){return i===j?partition(model,i,j):div(mul(partition(model,i,j),partition(model,i+1,j-1)),mul(partition(model,i+1,j),partition(model,i,j-1)))}

export function binaryIntervalAudit(a,site,signs=null){
 const m=binaryInput(a,site,signs),n=m.site.length,aa=pow(m.a,2),theta=div(sub(aa,Q(1n)),add(aa,Q(1n))),logA=logBounds(m.a,24),terms=[];let product=Q(1n);
 for(let i=0;i<n;i++)for(let j=i;j<n;j++){
  const r=intervalRatio(m,i,j),rev=binaryInput(m.a,[...m.site].reverse(),[...m.signs].reverse()),ref=intervalRatio(rev,n-1-j,n-1-i),l=logBounds(r,24),upper=max(abs(l[0]),abs(l[1])),budget=i===j?null:mul(mul(Q(2n),logA[0]),pow(theta,j-i-1));
  if(cmp(ref,r)!==0||budget!==null&&cmp(upper,budget)>0)throw Error("interval norm/reflection diagnostic failed");
  terms.push({i,j,ratio:r,normUpper:upper,analyticBudgetLower:budget});product=mul(product,r);
 }
 const Z=partition(m);if(cmp(Z,product)!==0)throw Error("interval telescoping failed");
 const flips=m.site.map((_,i)=>i%2===0),gauge=binaryInput(m.a,m.site.map((r,i)=>flips[i]?[r[1],r[0]]:r),m.signs.map((s,i)=>flips[i]===flips[i+1]?s:-s)),gaugeVerified=terms.every(t=>cmp(t.ratio,intervalRatio(gauge,t.i,t.j))===0);
 if(!gaugeVerified)throw Error("finite sign relabeling failed");
 return {n,a:m.a,theta,partition:Z,product,terms,gaugeVerified,reflectionVerified:true,telescopingVerified:true,scope:"exact binary chain interval potentials represented by exponentials; sign symmetry diagnostic, not SU(2) integration"};
}

export function endpointLaw(model){
 const {a,site,signs}=model,n=site.length;if(n<2)throw Error("two endpoints required");const out=[];
 for(const x of [0,1]){let v=[Q(0n),Q(0n)];v[x]=div(site[0][x],Q(2n));for(let t=1;t<n;t++)v=[0,1].map(y=>mul(site[t][y],add(mul(v[0],bond(a,0,y,signs[t-1])),mul(v[1],bond(a,1,y,signs[t-1])))));out.push(v)}
 const Z=out.flat().reduce(add,Q(0n));return out.flat().map(x=>div(x,Z));
}

export function binaryBoundaryAudit(a,d){
 if(!Number.isSafeInteger(d)||d<1||d>10)throw Error("buffer diagnostic 1..10");const n=2*d+1,site=Array.from({length:n},(_,i)=>[Q(BigInt(i+1)),Q(BigInt(i+2))]),changed=site.map(r=>[...r]);changed[d]=[Q(1n,7n),Q(23n)];const A=binaryInput(a,site),B=binaryInput(a,changed),p=endpointLaw(A),q=endpointLaw(B),ratios=p.map((v,i)=>div(v,q[i])),upper=ratios.reduce(max,Q(1n)),lower=ratios.reduce(min,Q(1n)),theta=div(sub(pow(A.a,2),Q(1n)),add(pow(A.a,2),Q(1n))),bound=mul(mul(Q(8n),logBounds(A.a,24)[0]),pow(theta,d-1)),w=[Q(1n),Q(1000n),Q(17n),Q(1n,100n)],dot=(v,w)=>v.reduce((s,x,i)=>add(s,mul(x,w[i])),Q(0n)),actual=div(dot(p,w),dot(q,w)),verified=cmp(actual,lower)>=0&&cmp(actual,upper)<=0&&cmp(max(logBounds(upper,24)[1],neg(logBounds(lower,24)[0])),bound)<=0;
 if(!verified)throw Error("boundary variation diagnostic failed");return {n,d,a:A.a,theta,endpointRatioInterval:[lower,upper],correlatedBoundaryCorrectionRatio:actual,analyticLogBoundLower:bound,verified,scope:"exact binary example with nonproduct endpoint weight; not an actual Wilson vacuum"};
}

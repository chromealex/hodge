import { Q, add, sub, mul, div, cmp, pow, neg, min, max, serialize } from "./two-plaquettes.mjs";
import {uvCertificate,logBounds,piBounds} from "./uv-bridge.mjs";
import {fiberCertificate} from "./relative-spectrum.mjs";
import {lattice,plaquetteEdges} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function strictUnit(x){const r=positive(x);if(cmp(r,Q(1n))>=0)throw Error("strict unit interval required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(K,bits=64){if(!Number.isSafeInteger(K)||K<4||K>64||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("K in 4..64, bits in 16..256 required")}

export function floorQ(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

export function ceilQ(x){return -floorQ(neg(x))}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function log2Majorant(x){x=positive(x);return ceilLog2(ceilQ(max(Q(1n),x)))}

export function round(x,bits,up=false){const D=1n<<BigInt(bits),v=mul(x,Q(D));return Q(up?ceilQ(v):floorQ(v),D)}

export function probabilityLog(hi,bits=64){const k=hi[0]<0n?floorQ(neg(hi)):0n;return {logUpper:hi,dyadicExponent:k,upper:Q(1n,1n<<(k>BigInt(bits)?BigInt(bits):k))}}

export function windowFromLogCount(beta,mLog2,bound=Q(1n,2n),K=24,bits=64){
 beta=positive(beta);integer(mLog2);bound=strictUnit(bound);precision(K,bits);
 const f=fiberCertificate(beta,1n,K,bits),k=f.localCoefficientDyadicExponent,h=mLog2+log2Majorant(div(mul(Q(2n),beta),bound)),v=sub(Q(1n),pow(bound,2));
 const canMaterialize=h===0n||k+BigInt(h.toString(2).length)+2n<=4096n,n=h===0n?1n:canMaterialize?1n+(h<<k):null,intervals=n===null?null:2n*n+1n;
 const upperLog2Intervals=k+ceilLog2(3n+2n*h);
 const logIntervalsUpper=add(mul(Q(k),f.log2[1]),logBounds(Q(3n+2n*h),K)[1]);
 return {beta,mLog2,bound,K,bits,singleLinkFiber:f,dampingDyadicExponent:k,requiredDampingBits:h,halfWindow:n,temporalIntervals:intervals,halfWindowSymbolic:{additiveOne:true,coefficient:h,dyadicExponent:k},temporalIntervalsLog2Upper:upperLog2Intervals,logTemporalIntervalsUpper:round(logIntervalsUpper,bits,true),endpointCorrelationUpper:bound,conditionalVarianceRetentionLower:v,volumeUniformCollectiveResidualCertified:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"specified spatial link set with no two links in any spatial plaquette; retain temporal links and other spatial links in window [-n,1+n], not just a single slice"};
}

export function windowCertificate(beta,m,bound=Q(1n,2n),K=24,bits=64){
 integer(m,1n);return {m,...windowFromLogCount(beta,ceilLog2(m),bound,K,bits)};
}

export function verifyWindow(beta,m,bound,c){try{return serialize(c)===serialize(windowCertificate(beta,m,bound,c.K,c.bits))}catch{return false}}

export function residualCertificate(beta,m,a,E,bound=Q(1n,2n),K=24,bits=64){
 a=positive(a);E=nonnegative(E);const w=windowCertificate(beta,m,bound,K,bits),base={window:w,a,E,physicalGapCertified:false,continuumCertified:false};
 if(E[0]===0n)return {...base,bandResidualSquaredUpper:Q(0n),zeroEnergy:true};
 const coeff=div(mul(a,E),w.conditionalVarianceRetentionLower),hi=round(add(logBounds(coeff,K)[1],mul(Q(2n),w.beta)),bits,true),p=probabilityLog(hi,bits),d=w.singleLinkFiber.localCoefficientLower;
 return {...base,zeroEnergy:false,analyticUpper:p,bandResidualSquaredUpper:d===null?p.upper:min(p.upper,min(Q(1n),div(coeff,d))),scope:"all unit physical energy-band states H<=E, in the actual finite-window gauge-invariant Euclidean path L2 space"};
}

export function uvWindow(beta0,beta,D,E,bound=Q(1n,2n),a0=Q(1n),K=24,bits=64){
 beta0=positive(beta0);beta=positive(beta);D=nonnegative(D);E=positive(E);a0=positive(a0);bound=strictUnit(bound);precision(K,bits);
 const u=uvCertificate(beta0,beta,D,K),base={beta0,beta,D,E,bound,a0,K,bits,conditionalOnUV:true,actualTrajectoryCertified:false,physicalGapCertified:false,continuumCertified:false};
 if(!u.certified)return {...base,certified:false,reason:u.reason};
 const levels=u.dyadicLevelInterval.map(k=>k<2n?2n:k),mLog2=3n*levels[1]+2n,w=windowFromLogCount(beta,mLog2,bound,K,bits),t=u.logInverseSpacingRatio.map((x,i)=>round(x,bits,i===1)),p=piBounds(K),s=mul(Q(3n,11n),pow(p[0],2)),slopes={analyticResidual:round(sub(s,Q(2n)),bits),dyadicWindow:round(sub(s,div(mul(Q(2n),w.singleLinkFiber.log2[1]),w.singleLinkFiber.log2[0])),bits)};
 const hi=round(sub(add(logBounds(div(mul(a0,E),w.conditionalVarianceRetentionLower),K)[1],mul(Q(2n),beta)),t[0]),bits,true),width=round(sub(add(logBounds(a0,K)[1],w.logTemporalIntervalsUpper),t[0]),bits,true);
 return {...base,certified:true,levels,mLog2Upper:mLog2,window:w,logInverseSpacing:t,decaySlopeLower:slopes,vanishingResidualAndWindowAsymptotically:slopes.analyticResidual[0]>0n&&slopes.dyadicWindow[0]>0n,bandResidualSquared:probabilityLog(hi,bits),logPhysicalWindowUpper:width,physicalWindowDyadicBound:probabilityLog(width,bits).dyadicExponent,scope:"conditional Stage 17 UV at fixed physical spatial box; choose any single plaquette-independent color class, not a simultaneous elimination of all colors"};
}

export function verifyUV(beta0,beta,D,E,bound,a0,c){try{return serialize(c)===serialize(uvWindow(beta0,beta,D,E,bound,a0,c.K,c.bits))}catch{return false}}

export function packingGeometry(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt spatial extents >=2 required");
 const V=shape.reduce((a,b)=>a*b,1n),m=shape[0]*(shape[1]/2n)*(shape[2]/2n);
 return {shape:[...shape],sites:V,spatialLinks:3n*V,selectedDirection:0,regularIndependentCount:m,regularFraction:Q(m,3n*V),greedyColorUpper:13,scope:"direction-0 links at nonadjacent even transverse base coordinates, excluding odd periodic seam"};
}

export function colorAudit(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("color geometry budget <=4096 sites");
 const L=lattice(shape),adj=Array.from({length:L.edges},()=>new Set()),faces=[];
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){const ids=plaquetteEdges(L,x,mu,nu);faces.push(ids);for(const i of ids)for(const j of ids)if(i!==j)adj[i].add(j)}
 const colors=Array(L.edges).fill(-1),selected=[];
 for(let e=0;e<L.edges;e++){const used=new Set([...adj[e]].map(j=>colors[j]));let c=0;while(used.has(c))c++;colors[e]=c;
  const x=Math.floor(e/3),y=Math.floor(x/L.strides[1])%shape[1],z=Math.floor(x/L.strides[2])%shape[2];
  if(e%3===0&&y%2===0&&z%2===0&&y+1<shape[1]&&z+1<shape[2])selected.push(e);
 }
 const S=new Set(selected),hist=Array(Math.max(...colors)+1).fill(0);colors.forEach(c=>hist[c]++);
 const verified=faces.every(ids=>new Set(ids.map(e=>colors[e])).size===4&&ids.filter(e=>S.has(e)).length<=1)&&hist.length<=13&&BigInt(selected.length)===packingGeometry(shape.map(BigInt)).regularIndependentCount;
 if(!verified)throw Error("geometry audit failed");
 return {shape:[...shape],edges:L.edges,faces:faces.length,maximumConflictDegree:Math.max(...adj.map(s=>s.size)),colors:hist.length,colorSizes:hist,regularIndependentCount:selected.length,verified};
}

export function bond(a,i,j){return i===j?a:div(Q(1n),a)}

export function normalized(A){const s=A.flat().reduce(add,Q(0n));return A.map(row=>row.map(x=>div(x,s)))}

export function binaryPair(n,a,site,left,right){
 if(!Number.isSafeInteger(n)||n<1||n>24||![0,1].includes(left)||![0,1].includes(right))throw Error("binary window diagnostic n in 1..24 and binary endpoints");
 a=positive(a);if(cmp(a,Q(1n))<0||!Array.isArray(site)||site.length!==2*n+2||site.some(v=>!Array.isArray(v)||v.length!==2))throw Error("positive two-state bond and site weights required");
 site=site.map(v=>v.map(positive));const step=(p,i)=>[0,1].map(j=>mul(site[i][j],add(mul(p[0],bond(a,0,j)),mul(p[1],bond(a,1,j)))));
 let A=[Q(left===0?1n:0n),Q(left===1?1n:0n)],B=[Q(right===0?1n:0n),Q(right===1?1n:0n)];
 for(let i=1;i<=n;i++)A=step(A,i);
 for(let i=2*n;i>=n+1;i--)B=step(B,i);
 return normalized(A.map((p,i)=>B.map((v,j)=>mul(mul(p,v),bond(a,i,j)))));
}

export function maxCrossOdds(A){
 let R=Q(1n);for(const x of A)for(const y of A)for(let i=0;i<x.length;i++)for(let j=0;j<x.length;j++)R=max(R,div(mul(x[i],y[j]),mul(x[j],y[i])));return R;
}

export function binaryEndpointAudit(n,a,site){
 a=positive(a);const aa=pow(a,2),theta=div(sub(aa,Q(1n)),add(aa,Q(1n))),rows=[],pairs=[];
 for(const x of [0,1])for(const z of [0,1]){const P=binaryPair(n,a,site,x,z);pairs.push(P);rows.push(P.map(r=>r.reduce(add,Q(0n))))}
 const R=maxCrossOdds(rows),lg=logBounds(R,24),la=logBounds(a,24),budget=mul(mul(Q(8n),la[0]),pow(theta,n-1)),verified=cmp(lg[1],budget)<=0;
 if(!verified)throw Error("endpoint cross-odds diagnostic failed");
 return {n,a,theta,rows,pairCrossOdds:pairs.map(maxCrossOdds),endpointCrossOdds:R,endpointLogOddsUpper:lg[1],analyticLogOddsLowerOfBound:budget,verified};
}

export function binaryCollectiveAudit(n,a){
 a=positive(a);const siteA=Array.from({length:2*n+2},()=>[Q(1n),Q(2n)]),siteB=Array.from({length:2*n+2},()=>[Q(2n),Q(3n)]),a1=binaryEndpointAudit(n,a,siteA),a2=binaryEndpointAudit(n,a,siteB),theta=a1.theta,states=[[0,0],[0,1],[1,0],[1,1]],f=[Q(3n),Q(-1n),Q(1n),Q(2n)],rows=[];
 let total=Q(0n);
 for(const x of states)for(const z of states){
  const weight=Q(BigInt(1+(x[0]===x[1]?1:0)+(z[0]===z[1]?1:0)+(x[0]===z[0]&&x[1]===z[1]?1:0)));
  const A=binaryPair(n,a,siteA,x[0],z[0]),B=binaryPair(n,a,siteB,x[1],z[1]),J=states.map(i=>states.map(j=>mul(A[i[0]][j[0]],B[i[1]][j[1]]))),m0=J.map(r=>r.reduce(add,Q(0n))),m1=states.map((_,j)=>J.reduce((s,r)=>add(s,r[j]),Q(0n)));
  rows.push({weight,J,m0,m1});total=add(total,weight);
 }
 let mean=Q(0n),second=Q(0n),v0=Q(0n),v1=Q(0n),diff=Q(0n);
 const E=(p,g)=>p.reduce((s,v,i)=>add(s,mul(v,g[i])),Q(0n)),sq=f.map(v=>pow(v,2));
 for(const b of rows){const w=div(b.weight,total),u=E(b.m0,f),v=E(b.m1,f),s=E(b.m0,sq),t=E(b.m1,sq),d=b.J.reduce((acc,r,i)=>r.reduce((z,p,j)=>add(z,mul(p,pow(sub(f[i],f[j]),2))),acc),Q(0n));
  mean=add(mean,mul(w,u));second=add(second,mul(w,s));v0=add(v0,mul(w,sub(s,pow(u,2))));v1=add(v1,mul(w,sub(t,pow(v,2))));diff=add(diff,mul(w,d));
 }
 const variance=sub(second,pow(mean,2)),b=min(Q(1n),mul(mul(Q(4n),logBounds(a,24)[1]),pow(theta,n-1))),retention=sub(Q(1n),pow(b,2)),energy=div(diff,Q(2n)),R=maxCrossOdds(rows.map(r=>r.m0)),Rfactor=mul(a1.endpointCrossOdds,a2.endpointCrossOdds);
 const verified=cmp(v0,v1)===0&&cmp(energy,mul(sub(Q(1n),theta),v0))>=0&&cmp(v0,mul(retention,variance))>=0&&cmp(R,Rfactor)<=0;
 if(!verified)throw Error("collective conditional-variance diagnostic failed");
 return {n,a,theta,endpointCorrelationUpper:b,variance,conditionalVariance:v0,energy,endpointCrossOdds:R,productCrossOddsUpper:Rfactor,verified,scope:"exact rational two-component binary bridge with correlated endpoint law; not a Wilson spectrum calculation"};
}

export function projectionObstruction(r){
 r=nonnegative(r);if(cmp(r,Q(1n))>=0)throw Error("correlation in [0,1) required");
 return {r,normalizedIndividualResidualSquared:div(sub(Q(1n),r),Q(2n)),bothRemovedResidualSquared:Q(1n),scope:"two correlated binary coordinates, centered observable X+Y; separate near-preservation does not justify simultaneous elimination"};
}

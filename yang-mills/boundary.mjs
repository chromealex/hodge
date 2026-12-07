import { lattice, shift, plaquetteEdges, qMul, qConj, qDot, field, rng, haar, plaquetteSum } from "./lattice.mjs";
import { Q, add, sub, mul, div, cmp, min, max, pow, serialize } from "./two-plaquettes.mjs";

export function geometry(shape,origin=0,mu=0,nu=1,along=mu){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<4)||!Number.isSafeInteger(mu)||!Number.isSafeInteger(nu)||mu<0||mu>=nu||nu>2||![mu,nu].includes(along))throw Error("three spatial extents >=4, ordered plane, in-plane displacement required");
 const L=lattice(shape);if(L.sites>100000||!Number.isSafeInteger(origin)||origin<0||origin>=L.sites)throw Error("invalid block origin or geometry budget");
 const f0=plaquetteEdges(L,origin,mu,nu),f1=plaquetteEdges(L,shift(L,origin,along),mu,nu),common=f0.filter(e=>f1.includes(e));if(common.length!==1)throw Error("expected shared edge");
 const edges=[common[0],...f0.filter(e=>e!==common[0]),...f1.filter(e=>e!==common[0])],slot=new Map(edges.map((e,i)=>[e,i])),faces=[f0.map(e=>slot.get(e)),f1.map(e=>slot.get(e))];
 const outside=[],sources=new Map(),addSource=(name,i)=>{if(!sources.has(name))sources.set(name,Array(7).fill(0));sources.get(name)[i]++};
 for(let x=0;x<L.sites;x++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){const ids=plaquetteEdges(L,x,a,b),inside=ids.filter(e=>slot.has(e));if(!inside.length)continue;if(inside.length===4&&faces.some(f=>f.every((j,k)=>edges[j]===ids[k])))continue;if(inside.length!==1)throw Error("outside face must meet block in exactly one edge");const i=slot.get(inside[0]);outside.push({ids,slot:i,edgePosition:ids.indexOf(inside[0])});for(const e of ids)if(!slot.has(e))addSource("space:"+e,i);}
 for(let i=0;i<7;i++)for(const t of ["before","after"])addSource(t+":"+edges[i],i);
 const externalTerms=Array(7).fill(2);for(const f of outside)externalTerms[f.slot]++;
 return {shape:[...shape],origin,mu,nu,along,edges,faces,outside,externalTerms,sources:Object.fromEntries(sources)};
}

export function trace4(q){return qMul(qMul(qMul(q[0],q[1]),qConj(q[2])),qConj(q[3]))[0]}

export function boundaryFields(G,space,before,after,beta){const L=lattice(G.shape),check=(u,exteriorOnly=false)=>{if(!Array.isArray(u)||u.length!==L.edges||u.some((q,i)=>!(exteriorOnly&&G.edges.includes(i))&&(!Array.isArray(q)||q.length!==4||q.some(x=>!Number.isFinite(x))||Math.abs(qDot(q,q)-1)>1e-10)))throw Error("unit quaternion fields required");};check(space,true);check(before);check(after);if(!Number.isFinite(beta)||beta<0)throw Error("invalid beta");const h=G.edges.map(e=>before[e].map((x,j)=>beta*(x+after[e][j])));for(const f of G.outside)for(let k=0;k<4;k++){const basis=Array.from({length:4},(_,j)=>j===k?1:0),q=f.ids.map((e,j)=>j===f.edgePosition?basis:space[e]);h[f.slot][k]+=beta*trace4(q)}return h}

export function blockLog(G,u,h,beta){if(u.length!==7||h.length!==7)throw Error("wrong block shape");return beta*G.faces.reduce((s,f)=>s+trace4(f.map(i=>u[i])),0)+u.reduce((s,x,i)=>s+qDot(x,h[i]),0)}

export function localAdjacency(){return Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>i===j?0:i===0||j===0||(i<=3)===(j<=3)?1:0))}

export function directTV(beta,counts){const x=mul(beta,Q(BigInt(counts))),x2=mul(x,x);const pade=div(mul(x,add(Q(15n),x2)),add(Q(15n),mul(Q(6n),x2)));const k=ceilRat(mul(Q(4n),x));if(k>4096n)return min(Q(1n),pade);const E=1n<<k;return min(pade,Q(E-1n,E+1n))}

export function ceilRat(a){if(a[0]<0n)throw Error("nonnegative required");return (a[0]+a[1]-1n)/a[1]}

export function localResponse(beta,counts){if(beta[0]<=0n||!Array.isArray(counts)||counts.length!==7||counts.some(n=>!Number.isSafeInteger(n)||n<0||n>1000000))throw Error("invalid beta or incidence counts");const x=div(beta,Q(2n)),one=Q(1n),z=sub(one,mul(Q(2n),x)),det=sub(z,mul(Q(6n),mul(x,x))),tv=directTV(beta,counts.reduce((s,n)=>s+n,0)),whole=mul(Q(7n),tv);
 if(cmp(z,Q(0n))<=0||cmp(det,Q(0n))<=0)return {comparisonAvailable:false,wholeBlockTVUpper:tv,hammingUpper:whole,method:"whole-block maximal coupling",marginalTVUpper:Array(7).fill(tv)};
 const d=counts.map(n=>mul(x,Q(BigInt(n)))),DL=d.slice(1,4).reduce(add,Q(0n)),DR=d.slice(4,7).reduce(add,Q(0n)),vc=div(add(mul(d[0],z),mul(x,add(DL,DR))),det),S=[DL,DR].map(D=>div(add(D,mul(mul(Q(3n),x),vc)),z)),v=[vc,...d.slice(1).map((di,i)=>div(add(di,mul(x,add(vc,S[i<3?0:1]))),add(one,x)))],clipped=v.map(a=>min(one,a)),hamming=clipped.reduce(add,Q(0n));return {comparisonAvailable:true,wholeBlockTVUpper:tv,comparisonVector:v,comparisonHammingUpper:hamming,hammingUpper:min(whole,hamming),method:cmp(hamming,whole)<=0?"single-link comparison coupling":"whole-block maximal coupling",marginalTVUpper:clipped.map(a=>min(a,tv))};
}

export function heatbathCertificate(beta){if(beta[0]<=0n)throw Error("positive beta required");const k=ceilRat(mul(Q(8n),beta)),s=ceilRat(mul(Q(32n),beta));return {randomScanGapLower:"exp(-4 beta)/7",randomScanDyadicExponent:String(k),randomScanRationalLower:k<=4096n?Q(1n,7n*(1n<<k)):null,sweepMinorizationLower:"exp(-16 beta)",sweepDyadicExponent:String(s),sweepRationalLower:s<=4096n?Q(1n,1n<<s):null,physicalTransferGap:false}}

export function boundaryCertificate(p,q,shape=[4,4,4],origin=0,mu=0,nu=1,along=mu){if(p<=0n||q<=0n)throw Error("positive beta required");const beta=Q(p,q),G=geometry(shape,origin,mu,nu,along),cache=new Map(),sources=Object.entries(G.sources).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([name,counts])=>{const key=counts.join(",");if(!cache.has(key))cache.set(key,localResponse(beta,counts));return {name,counts,...cache.get(key)}}),total=sources.reduce((s,r)=>add(s,r.hammingUpper),Q(0n));return {beta,geometry:G,heatbath:heatbathCertificate(beta),sources,totalSingleBoundaryHammingUpper:total,globalGapCertified:false,continuumCertified:false}}

export function verifyBoundary(p,q,c){try{const G=c.geometry;return serialize(c)===serialize(boundaryCertificate(p,q,G.shape,G.origin,G.mu,G.nu,G.along))}catch{return false}}

import { lattice, shift, plaquetteEdges, qMul, qConj, qDot, field, rng, haar, plaquetteSum } from "./lattice.mjs";
import { Q, add, sub, mul, div, cmp, min, max, pow, serialize } from "./two-plaquettes.mjs";
import { geometry, trace4, boundaryFields, blockLog, localAdjacency, directTV, ceilRat, localResponse, heatbathCertificate, boundaryCertificate, verifyBoundary } from "./boundary.mjs";

function runTests(){let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000n/a[1])/1e9;
t("geometry all plane and seam orientations",()=>[[4,4,4],[4,5,6]].every(shape=>{const L=lattice(shape);for(const x of [0,L.sites-1,shape[0]-1])for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++)for(const along of [mu,nu]){const G=geometry(shape,x,mu,nu,along);if(new Set(G.edges).size!==7||G.outside.length!==20||G.externalTerms.join(",")!=="4,5,5,5,5,5,5")return false}return true}));
t("boundary incidence row budgets including time",()=>{const G=geometry([4,4,4]);const a=Object.values(G.sources);return Array.from({length:7},(_,i)=>a.reduce((s,c)=>s+c[i],0)).join(",")==="8,11,11,11,11,11,11"});
t("local internal degree budgets",()=>localAdjacency().map(r=>r.reduce((s,n)=>s+n,0)).join(",")==="6,3,3,3,3,3,3");
t("local and global action differences agree",()=>{const r=rng(43),L=lattice([4,5,4]),space=field(L,r),before=field(L,r),after=field(L,r),G=geometry(L.shape,L.sites-1,0,2,2),beta=.73,h=boundaryFields(G,space,before,after,beta),u=G.edges.map(e=>space[e]),v=u.map(()=>haar(r)),s2=space.map(q=>q.slice());G.edges.forEach((e,i)=>s2[e]=v[i]);const global=s=>beta*(plaquetteSum(L,s)+s.reduce((a,x,i)=>a+qDot(x,before[i])+qDot(x,after[i]),0));return Math.abs(global(s2)-global(space)-blockLog(G,v,h,beta)+blockLog(G,u,h,beta))<1e-9});
t("external field budget and independence of internal values",()=>{const r=rng(39),L=lattice([4,4,4]),s=field(L,r),a=field(L,r),b=field(L,r),G=geometry(L.shape),h=boundaryFields(G,s,a,b,1.3);G.edges.forEach(e=>s[e]=null);const h2=boundaryFields(G,s,a,b,1.3);return JSON.stringify(h)===JSON.stringify(h2)&&h.every((x,i)=>Math.hypot(...x)<=1.3*G.externalTerms[i]+1e-12)});
t("cold boundary fields",()=>{const L=lattice([4,4,4]),s=field(L),G=geometry(L.shape),h=boundaryFields(G,s,s,s,1);return h.every((x,i)=>x[0]===G.externalTerms[i]&&x.slice(1).every(a=>a===0))});
t("one exterior change field difference",()=>{const r=rng(19),L=lattice([4,4,4]),s=field(L,r),a=field(L,r),b=field(L,r),G=geometry(L.shape),h=boundaryFields(G,s,a,b,1),entry=Object.entries(G.sources).find(([k,c])=>k.startsWith("space:")&&c.reduce((x,y)=>x+y,0)>1);if(!entry)return false;const e=Number(entry[0].split(":")[1]);s[e]=haar(r);const h2=boundaryFields(G,s,a,b,1);return h2.every((v,i)=>Math.hypot(...v.map((x,j)=>x-h[i][j]))<=2*entry[1][i]+1e-12)});
t("exact inverse residual all sources",()=>{const G=geometry([4,4,4]),A=localAdjacency(),beta=Q(1n,2n),x=div(beta,Q(2n));return Object.values(G.sources).every(c=>{const r=localResponse(beta,c),v=r.comparisonVector;return r.comparisonAvailable&&v.every((vi,i)=>eq(sub(vi,mul(x,A[i].reduce((s,n,j)=>add(s,mul(Q(BigInt(n)),v[j])),Q(0n)))),mul(x,Q(BigInt(c[i])))))})});
t("local comparison range near threshold",()=>localResponse(Q(54n,100n),[1,0,0,0,0,0,0]).comparisonAvailable&&!localResponse(Q(55n,100n),[1,0,0,0,0,0,0]).comparisonAvailable);
t("all beta direct fallback and honest distinction",()=>{const b=Q(10n),r=localResponse(b,[1,0,0,0,0,0,0]);return !r.comparisonAvailable&&cmp(r.wholeBlockTVUpper,Q(1n))<0&&!heatbathCertificate(b).physicalTransferGap});
t("zero boundary discrepancy",()=>[Q(1n,10n),Q(2n)].every(beta=>eq(localResponse(beta,Array(7).fill(0)).hammingUpper,Q(0n))));
t("direct TV bound samples",()=>[.01,.1,.5,1,2,10].every(x=>num(directTV(Q(BigInt(Math.round(x*100)),100n),1))+1e-9>=Math.tanh(x)));
t("local heatbath dyadic and sweep",()=>{const c=heatbathCertificate(Q(1n,2n));return c.randomScanDyadicExponent==="4"&&eq(c.randomScanRationalLower,Q(1n,112n))&&eq(c.sweepRationalLower,Q(1n,65536n))});
t("exact witness replay",()=>{const c=boundaryCertificate(1n,4n);return verifyBoundary(1n,4n,c)&&!c.globalGapCertified&&!c.continuumCertified});
t("tampering rejected",()=>{const c=boundaryCertificate(1n,4n);c.globalGapCertified=true;return !verifyBoundary(1n,4n,c)});
t("invalid shape and beta rejected",()=>[()=>geometry([3,4,4]),()=>geometry([4,4,4],0,1,0),()=>boundaryCertificate(0n,1n),()=>localResponse(Q(1n,4n),[1])].every(f=>{try{f();return false}catch{return true}}));
return {status:"PASS",passed}}
console.log(JSON.stringify(runTests(),null,2));

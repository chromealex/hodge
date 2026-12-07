import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, serialize } from "./two-plaquettes.mjs";
import {lattice,field,rng,haar,gaugeTransform} from "./lattice.mjs";
import { rat, nonnegative, positive, shapeCheck, vertex, link, key, advance, liftAudit, localityBudget, wardBound, verifyWard, loopCurrent, wilsonBudget, unit, fundamentalHolonomies, signature, matrix, symmetric, psd, matrixDifference, inverse, capturedTrace, spectralCertificate, verifySpectral } from "./physical-spectrum.mjs";

function runTests(){
 let passed=0;const T=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,s=[4,4,4,4],z=[0,0,0,0],P=loopCurrent(s,z,[1,2,-1,-2]);
 T("elementary plaquette Hessian and nonwinding support",()=>P.support.length===4&&eq(P.hessianNorm,Q(4n))&&P.nonwindingSupport&&P.windingDisplacement.every(x=>x===0));
 T("plaquette crossing torus seams still lifts",()=>loopCurrent(s,[3,3,3,3],[1,2,-1,-2]).nonwindingSupport);
 T("winding Wilson line is not a local lift",()=>{const a=loopCurrent(s,z,[1,1,1,1]),b=liftAudit(s,a.support);return !a.nonwindingSupport&&a.windingDisplacement[0]===4&&b.windingDisplacement[0]!==0});
 T("large safe integer periodic addresses avoid overflow",()=>{const n=Number.MAX_SAFE_INTEGER,s=[n,4,4,4];return vertex(s,[n-2,-1,0,0]).join(",")===[n-2,3,0,0].join(",")&&vertex(s,[-1,0,0,0])[0]===n-1&&loopCurrent(s,[n-1,3,0,0],[1,2,-1,-2]).nonwindingSupport});
 T("backtracking current cancels exactly",()=>eq(loopCurrent(s,z,[1,-1]).hessianNorm,Q(0n)));
 T("two disconnected components lift separately",()=>{const a=liftAudit(s,[{x:z,mu:0},{x:[2,2,2,2],mu:1}]);return a.nonwinding&&a.components===2});
 T("winding interaction refused by locality theorem",()=>{const a=localityBudget(s,[loopCurrent(s,z,[1,1,1,1])]);return !a.certified&&a.windingTerms[0]===0});
 T("Wilson norm computed independently by exact support enumeration",()=>{const L=lattice(s),terms=[];for(let x=0;x<L.sites;x++){const c=s.map((n,i)=>Math.floor(x/L.strides[i])%n);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)terms.push(loopCurrent(s,c,[i+1,j+1,-i-1,-j-1],Q(2n)))}const a=localityBudget(s,terms);return a.certified&&eq(a.J,wilsonBudget(4,Q(2n)))&&eq(a.J,Q(768n))});
 T("long-wave upper scales quadratically",()=>{const a=wardBound(Array(4).fill(16n),Q(3n)),b=wardBound(Array(4).fill(32n),Q(3n));return eq(a.transverseRayleighUpper,mul(Q(4n),b.transverseRayleighUpper))&&verifyWard(Array(4).fill(16n),Q(3n),a)&&a.axis!==a.polarizationAxis});
 T("symbolic huge volume requires no lattice allocation",()=>{const c=wardBound(Array(4).fill(10n**80n),Q(1n));return cmp(c.transverseRayleighUpper,Q(1n,10n**150n))<0&&c.longestExtent===10n**80n});
 T("fundamental holonomy count includes all non-tree links",()=>{const L=lattice([2,2,2]),f=fundamentalHolonomies(L.shape,field(L));return f.treeEdges.length===7&&f.rank===17&&f.nonTreeEdges.length===17&&signature(f.holonomies).generatorCount===833});
 T("loop signatures invariant under all vertex gauges",()=>{const L=lattice([2,2,2]),r=rng(43),U=field(L,r),g=Array.from({length:L.sites},()=>haar(r)),a=signature(fundamentalHolonomies(L.shape,U).holonomies),b=signature(fundamentalHolonomies(L.shape,gaugeTransform(L,U,g)).holonomies);return a.values.every((v,i)=>Math.abs(v-b.values[i])<1e-10)});
 T("pair traces detect relative color angle",()=>{const a=signature([[0,1,0,0],[0,1,0,0]]),b=signature([[0,1,0,0],[0,0,1,0]]);return a.single.join()===b.single.join()&&a.pair[0]===-1&&b.pair[0]===0});
 T("triple traces distinguish orientation missed by pair traces",()=>{const a=signature([[0,1,0,0],[0,0,1,0],[0,0,0,1]]),b=signature([[0,1,0,0],[0,0,1,0],[0,0,0,-1]]);return a.single.join()===b.single.join()&&a.pair.join()===b.pair.join()&&a.triple[0]===-b.triple[0]&&Math.abs(a.triple[0])===1});
 T("PSD elimination handles rank-deficiency and zero pivot",()=>psd([[Q(0n),Q(0n)],[Q(0n),Q(1n)]])&&psd([[Q(1n),Q(1n)],[Q(1n),Q(1n)]])&&!psd([[Q(0n),Q(1n)],[Q(1n),Q(0n)]])&&!psd([[Q(1n),Q(1n)],[Q(1n),Q(1n)]],true));
 const G=[[Q(1n),Q(1n)],[Q(1n),Q(2n)]],C=[[Q(1n,4n),Q(1n,4n)],[Q(1n,4n),Q(3n,8n)]],R=Q(7n,16n),q0=Q(1n,4n),L0=Q(2n),cert=spectralCertificate(G,C,q0,R,L0);
 T("nonorthogonal physical Gram trace and omitted sector",()=>cert.certified&&eq(cert.capturedTrace,Q(3n,8n))&&eq(cert.complementNormUpper,Q(1n,16n))&&eq(cert.fullRatioUpper,Q(5n,16n))&&eq(cert.physicalGapLower,Q(11n,32n))&&verifySpectral(G,C,q0,R,L0,cert));
 T("basis change does not change captured trace or upper bound",()=>{const a=spectralCertificate([[Q(1n),Q(0n)],[Q(0n),Q(1n)]],[[Q(1n,4n),Q(0n)],[Q(0n),Q(1n,8n)]],q0,R,L0);return eq(a.capturedTrace,cert.capturedTrace)&&eq(a.fullRatioUpper,cert.fullRatioUpper)});
 T("hidden sector can invalidate a favorable compressed ratio",()=>{const a=spectralCertificate([[Q(1n)]],[[Q(1n,100n)]],Q(1n,100n),Q(1n),Q(1n));return !a.certified&&eq(a.complementNormUpper,Q(99n,100n))&&a.physicalGapLower===null});
 T("trace alone can improve loose compression bound",()=>{const a=spectralCertificate([[Q(1n)]],[[Q(1n,10n)]],Q(1n),Q(1n,5n),Q(1n));return a.certified&&eq(a.fullRatioUpper,Q(1n,5n))});
 T("invalid spectral data refused",()=>[()=>spectralCertificate(G,C,Q(1n,8n),R,L0),()=>spectralCertificate(G,C,q0,Q(1n,8n),L0),()=>spectralCertificate([[Q(0n)]],[[Q(0n)]],Q(0n),Q(1n),L0),()=>spectralCertificate([[Q(1n)]],[[Q(-1n)]],Q(1n),Q(1n),L0)].every(f=>{try{f();return false}catch{return true}}));
 T("witness flags cannot be promoted to physical proof",()=>{const a=wardBound(Array(4).fill(16n),Q(1n));a.physicalGapCertified=true;if(verifyWard(Array(4).fill(16n),Q(1n),a))return false;const b=spectralCertificate(G,C,q0,R,L0);b.physicalGapCertified=true;return !verifySpectral(G,C,q0,R,L0,b)});
 T("invalid geometry and signatures rejected",()=>[()=>liftAudit(s,[P.support[0],P.support[0]]),()=>loopCurrent(s,z,[1]),()=>loopCurrent(s,z,[5]),()=>wardBound([2n,2n,1n],Q(1n)),()=>signature([[1,1,0,0]]),()=>localityBudget(s,[{support:P.support,hessianNorm:Q(-1n)}])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

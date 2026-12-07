import { lattice, shift, edge, plaquetteEdges, plaquette, field, rng, haar, qMul, qConj, qDot, gaugeTransform } from "./lattice.mjs";
import { Q, add, sub, mul, div, cmp, pow, neg, min, expUpper, besselSeries, fact, serialize } from "./two-plaquettes.mjs";
import { geometry, unit, pathProduct, blockLinks, conditionalHaar, geometryAudit, supportAudit, patch, coarseCertificate, verifyCoarse, localTail, taylorRemainder, patchKernel } from "./blocking.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000000n/a[1])/1e12,near=(u,v)=>u.every((q,i)=>Math.abs(q-v[i])<1e-9);
 const G=geometry([5,5,5,5],2),F=patch(G);
 t("disjoint straight paths and exact face incidence budgets",()=>{const a=geometryAudit(G);return a.coveredEdges===5000&&a.pathCount===2500&&a.distinctGroups&&a.allGroupIncidencesCorrect&&a.maxCoarseEdges===2&&a.adjacencyDegreeUpper===44});
 t("general b=3 geometry budgets",()=>{const H=geometry([5,5,5,5],3),a=geometryAudit(H);return a.coveredEdges===7500&&a.distinctGroups&&a.allGroupIncidencesCorrect&&a.maxCoarseEdges===2&&a.adjacencyDegreeUpper===68});
 t("cold field blocks to identity",()=>blockLinks(G,field(G.fine)).every(q=>near(q,[1,0,0,0])));
 t("conditional Haar reconstructs every coarse link",()=>{const r=rng(14),V=field(G.coarse,r),U=conditionalHaar(G,V,r),W=blockLinks(G,U);return W.every((q,i)=>near(q,V[i]))});
 t("blocking is gauge equivariant including periodic seams",()=>{const r=rng(27),U=field(G.fine,r),g=Array.from({length:G.fine.sites},()=>haar(r)),V=blockLinks(G,U),a=blockLinks(G,gaugeTransform(G.fine,U,g)),b=gaugeTransform(G.coarse,V,G.coarseSites.map(x=>g[x]));return a.every((q,i)=>near(q,b[i]))});
 t("minimal patch has four full paths",()=>{const a=supportAudit(G,F);return a.faceCount===4&&a.coveredFinePathEdges===8&&a.completeCoarseLinks.length===4&&!a.forest&&a.necessaryFacesForDependence===4});
 t("all proper subsets of patch are forest supported",()=>Array.from({length:15},(_,i)=>i).every(mask=>supportAudit(G,F.filter((_,i)=>mask&(1<<i))).constantByForest));
 t("patch at all planes across seam",()=>{for(let mu=0;mu<4;mu++)for(let nu=mu+1;nu<4;nu++){const f=patch(G,G.coarse.sites-1,mu,nu),a=supportAudit(G,f);if(a.completeCoarseLinks.length!==4||a.forest)return false}return true});
 t("separate fine faces touching no complete cycle",()=>supportAudit(G,[F[0],[G.fine.sites-1,0,1]]).forest);
 t("conditional KP certificate and replay",()=>{const c=coarseCertificate(1n,1000n);return c.certified&&verifyCoarse(1n,1000n,c)&&eq(c.coarseLeadingCoefficient,Q(1n,64n))&&eq(c.localOscillationUpper,Q(3n))});
 t("coarse tail decreases at exact weight",()=>{const c=coarseCertificate(1n,1000n);return eq(localTail(c,9),mul(localTail(c,8),Q(4n,5n)))});
 t("local Taylor bound exact",()=>{const c=coarseCertificate(1n,1000n);return eq(taylorRemainder(c,Q(1n,2000n)),Q(3n,16n))&&eq(taylorRemainder(c,Q(0n)),Q(0n))});
 t("larger blocking factor explicit degree and no unsupported leading coefficient",()=>{const c=coarseCertificate(1n,2000n,3);return c.certified&&c.degree===68&&c.coarseLeadingCoefficient===null});
 t("large radius fails without physical claim",()=>{const c=coarseCertificate(1n,100n);return !c.certified&&!c.physicalGapCertified&&!c.continuumCertified});
 t("zero-beta disk density exactly one",()=>{const c=patchKernel(Q(0n),Q(-1n));return eq(c.densityLower,Q(1n))&&eq(c.densityUpper,Q(1n))});
 t("disk kernel interval tail shrinks",()=>{const a=patchKernel(Q(2n),Q(-1n,3n),2,3,16),b=patchKernel(Q(2n),Q(-1n,3n),2,8,24);return cmp(a.centeredLower,b.centeredLower)<=0&&cmp(b.centeredUpper,a.centeredUpper)<=0&&cmp(b.tailUpper,a.tailUpper)<0});
 t("small-beta patch leading signed coefficient",()=>[Q(1n),Q(-1n),Q(1n,2n)].every(s=>{const beta=Q(1n,100n),c=patchKernel(beta,s,2,6,24),a=num(div(c.centeredLower,pow(beta,4))),b=num(div(s,Q(64n)));return Math.abs(a-b)<1e-6}));
 t("reject forged gap and continuum claims",()=>{const c=coarseCertificate(1n,1000n);c.physicalGapCertified=true;if(verifyCoarse(1n,1000n,c))return false;c.physicalGapCertified=false;c.continuumCertified=true;return !verifyCoarse(1n,1000n,c)});
 t("invalid geometry, duplicate supports and parameters refused",()=>[()=>geometry([4,5,5,5]),()=>supportAudit(G,[F[0],F[0]]),()=>coarseCertificate(0n,1n),()=>coarseCertificate(1n,1000n,2,24,1n,1n),()=>patchKernel(Q(1n),Q(2n)),()=>taylorRemainder(coarseCertificate(1n,1000n),Q(1n,1000n))].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

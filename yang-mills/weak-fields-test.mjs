import {Q,add,sub,mul,div,cmp,pow,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import { lattice, shift, edge, plaquetteEdges, plaquette, field, rng, haar, qMul, qConj, qDot, gaugeTransform } from "./lattice.mjs";
import { rat, sizes, counts, certificate, verify, densityTail, badFractionTail, blockBound, coords, openGeometry, chord, qdist, axialGauge, axialAudit, expImag, quadraticAudit, flatHolonomy } from "./weak-fields.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000000n/a[1])/1e12;
 const shape=[16n,16n,16n,16n],beta=Q(100n);
 t("periodic open and tree counts",()=>{const c=counts([2n,3n,4n,5n]);return c.sites===120n&&c.links===480n&&c.faces===720n&&c.wrapLinks===154n&&c.openLinks===326n&&c.freeLinks===361n&&c.independentFaces===207n});
 t("isotropic algebra and thermodynamic constant",()=>{const c=certificate(beta,shape);return c.geometry.isotropic&&eq(c.oneFaceDefectUpper,c.meanDefectUpper)&&Math.abs(num(mul(beta,c.thermodynamicMeanDefectUpper))-8/7*(1+6*Math.log(2)))<2e-12});
 t("finite-volume surface correction",()=>{const a=certificate(beta,[4n,4n,4n,4n]),b=certificate(beta,[16n,16n,16n,16n]);return cmp(a.meanDefectUpper,b.meanDefectUpper)>0&&cmp(b.meanDefectUpper,b.thermodynamicMeanDefectUpper)>0});
 t("anisotropic face bound does not assume axis symmetry",()=>{const c=certificate(Q(1000n),[2n,3n,4n,5n]);return !c.geometry.isotropic&&eq(c.oneFaceDefectUpper,mul(Q(6n),c.meanDefectUpper))});
 t("at beta eight log ratio term vanishes",()=>{const c=certificate(Q(8n),shape);return eq(c.logRatioPerFaceUpper,add(Q(1n),mul(Q(12n*c.geometry.freeLinks,c.geometry.faces),logBounds(Q(2n),24)[1])))});
 t("nonperturbative density bound gets small along joint limit",()=>{const c=certificate(Q(10000n),[64n,64n,64n,64n]);return cmp(c.meanDefectUpper,Q(1n,1000n))<0&&cmp(c.thermodynamicMeanDefectUpper,c.meanDefectUpper)<=0});
 t("Chernoff exponent and vacuous tail handled exactly",()=>{const c=certificate(beta,shape),a=densityTail(c,Q(1n,10n)),b=densityTail(c,Q(0n));return a.dyadicExponent>0n&&eq(a.exponentialRateLower,mul(Q(c.geometry.faces),sub(mul(c.chernoffSlope,Q(1n,10n)),c.logRatioPerFaceUpper)))&&b.dyadicExponent===0n&&eq(b.probabilityUpper,Q(1n))});
 t("bad fraction tail threshold identity",()=>{const c=certificate(beta,shape),a=badFractionTail(c,Q(1n),Q(1n,2n)),b=densityTail(c,Q(1n,4n));return a.dyadicExponent===b.dyadicExponent});
 t("large symbolic volume no enumeration",()=>{const c=certificate(beta,Array(4).fill(10n**20n));return c.geometry.sites===10n**80n&&densityTail(c,Q(1n)).probabilityUpper===null});
 t("local block counts and probability caps",()=>{const c=blockBound(certificate(Q(1000000000n),shape),[2n,2n,2n,2n],Q(1n,100n));return c.selectedFaceCount===17n&&c.axialDepth===3n&&c.quadraticCoercivityConstant===24n&&c.smallLogChartCertified&&cmp(c.goodBlockProbabilityLower,Q(0n))>0&&eq(c.logNormUpper,Q(3n,50n))&&eq(c.defectQuadraticErrorPerFaceUpper,mul(Q(32n),pow(Q(3n,50n),3)))});
 t("large chord estimate refuses log chart",()=>!blockBound(certificate(beta,shape),[2n,2n,2n,2n],Q(1n,2n)).smallLogChartCertified);
 t("positive relative quadratic condition at tiny field",()=>{const c=blockBound(certificate(Q(10000000000000000n),shape),[2n,2n,2n,2n],Q(1n,100000n));return c.positiveQuadraticComparison&&eq(c.relativeQuadraticErrorUpper,Q(1728n,12500n))});
 for(const s of [[2,2,2,2],[2,3,4,2],[3,4,2,3]]){const G=openGeometry(s),C=counts(s.map(BigInt));
 t("open triangular face selection "+s,()=>BigInt(G.tree.length)===C.treeLinks&&BigInt(G.open.length)===C.openLinks&&BigInt(G.faces.length)===C.openFaces&&BigInt(G.selected.length)===C.independentFaces&&new Set(G.selected.map(p=>p.join(","))).size===G.selected.length&&G.free.every(e=>{const {prev,p}=G.relation.get(e),ids=plaquetteEdges(G.L,...p);return prev<e&&ids[0]===prev&&ids[2]===e&&G.treeSet.has(ids[1])&&G.treeSet.has(ids[3])}));
 }
 const G=openGeometry([3,3,2,2]);
 t("axial gauge random fields and local telescoping",()=>{const a=axialAudit(G,field(G.L,rng(23)));return a.identityError<1e-10&&a.relationError<1e-10&&a.violations===0&&a.maxDepth===4&&a.maxLinkChord<=a.maxPathBudget+1e-9});
 t("cold field has zero defects and gauge coordinates",()=>{const a=axialAudit(G,field(G.L));return a.maxLinkChord===0&&a.maxSelectedChord===0&&a.maxPathBudget===0});
 t("local axial gauge invariant chord under random gauge",()=>{const r=rng(123),u=field(G.L,r),g=Array.from({length:G.L.sites},()=>haar(r)),a=axialGauge(G,u),b=axialGauge(G,gaugeTransform(G.L,u,g));return G.open.every(e=>Math.abs(chord(a[e])-chord(b[e]))<1e-9)});
 t("quadratic action and coercivity on open axial charts",()=>{const r=rng(31);return [0,.0001,.01,.3].every(s=>{const A=Array.from({length:G.L.edges},(_,e)=>G.treeSet.has(e)?[0,0,0]:[s*(r()-.5),s*(r()-.5),s*(r()-.5)]),a=quadraticAudit(G,A);return a.violations===0&&a.coercivityOK&&a.relativeErrorOK})});
 t("flat connection nontrivial winding",()=>{const a=flatHolonomy([3,3,3,3]);return a.maxPlaquetteChord===0&&a.windingChord>1&&a.windingHolonomy[1]===1});
 t("witness replay and no spectral promotion",()=>{const c=certificate(beta,shape);if(!verify(beta,shape,c))return false;c.physicalGapCertified=true;return !verify(beta,shape,c)});
 t("bad inputs rejected",()=>[()=>certificate(Q(7n),shape),()=>counts([1n,2n,2n,2n]),()=>blockBound(certificate(beta,shape),[17n,2n,2n,2n],Q(1n,100n)),()=>densityTail(certificate(beta,shape),Q(3n)),()=>openGeometry([100,100,100,100]),()=>badFractionTail(certificate(beta,shape),Q(0n),Q(1n))].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

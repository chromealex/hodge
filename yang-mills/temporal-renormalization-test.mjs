import { Q, add, sub, mul, div, cmp, pow, min, max, isqrt, serialize } from "./two-plaquettes.mjs";
import { rat, positive, nonnegative, int, ceilQ, ceilLog2, dyadic, sqrtLower, geometry, orbitBudget, verifyOrbit, floorShift, localDecimation, verifyLocal, decimatedCertificate, verifyDecimated, requiredPower, binaryProduct, signGraph, signs, signGauge, treeGaugeSigns, signKernel, signAudit } from "./temporal-renormalization.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,s=[2n,2n,2n],b=Q(1n,10n);
 T("physical cycle rank and tree count",()=>{const G=geometry(s);return G.vertices===8n&&G.links===24n&&G.treeEdges===7n&&G.cycleRank===17n});
 T("tree improvement over Stage 01 exponent",()=>{const c=orbitBudget(b,s);return eq(c.crossOddsLogUpper,Q(34n,5n))&&c.minorizationDyadicExponent===7n&&c.stage01Exponent===10n&&eq(c.finiteVolumeDimensionlessGapLower,Q(1n,128n))&&verifyOrbit(b,s,c)});
 T("actual finite-volume symbolic exponent at weak coupling",()=>{const c=orbitBudget(Q(100n),[64n,64n,64n]);return c.minorizationDyadicExponent===209715600n&&c.stage01Exponent===314572800n&&c.minorizationLower===null&&!c.volumeUniformLatticeGapCertified});
 T("floor shift is exact without huge allocations",()=>floorShift(1025n,10n)===1n&&floorShift(1023n,10n)===0n&&floorShift(1n,10n**80n)===0n);
 T("local initial odds only use changed holonomies",()=>{const a=localDecimation(b,s,1n,1n),c=localDecimation(b,s,1n,17n);return eq(a.initialLogOddsUpper,Q(2n,5n))&&eq(c.initialLogOddsUpper,Q(34n,5n))&&eq(a.conditionalOneNeighborTVUpper,Q(1n,10n))&&verifyLocal(b,s,1n,1n,a)});
 T("unchanged orbit has zero cross odds",()=>eq(localDecimation(b,s,1000n,0n).logOddsRationalUpper,Q(0n)));
 T("decimation damping at exact dyadic power",()=>{const a=localDecimation(b,s,129n,17n);return a.dampingFloor===1n&&eq(a.logOddsRationalUpper,Q(17n,5n))});
 T("decimated odds decrease with time",()=>cmp(localDecimation(b,s,513n,17n).logOddsRationalUpper,localDecimation(b,s,257n,17n).logOddsRationalUpper)<0);
 T("required time power exact and bounded bridge",()=>{const a=requiredPower(b,s,4n),c=decimatedCertificate(b,s,a.B);return a.B===897n&&a.coefficient===7n&&c.certified&&cmp(c.reference.logOddsRationalUpper,Q(1n,16n))<=0&&cmp(c.sliceConstantUpper,Q(32n,31n))<=0&&verifyDecimated(b,s,a.B,Q(1n),c)});
 T("one step suffices at small beta",()=>{const a=requiredPower(Q(1n,10000n),s,4n);return a.alreadyCertifiedAtOne&&a.B===1n&&decimatedCertificate(Q(1n,10000n),s,1n).certified});
 T("unsuccessful slice criterion not a gap closure",()=>{const c=decimatedCertificate(b,s,1n);return !c.certified&&!c.volumeUniformLatticeGapCertified});
 T("exact physical time and rational spectral conversion",()=>{const c=decimatedCertificate(b,s,897n,Q(1n,897n));return eq(c.physicalTimeStep,Q(1n))&&eq(c.physicalGapRationalLower,sub(Q(1n),c.decimatedExcitedRatioUpper))&&cmp(c.decimatedExcitedRatioUpper,Q(1n))<0});
 T("symbolic time required at growing beta",()=>{const c=requiredPower(Q(100n),[64n,64n,64n],8n);return c.B===null&&c.dyadicExponent===209715600n&&c.analyticLogOddsUpperExponent=== -8n});
 T("huge materialized B uses precision-safe outward cap",()=>{const B=1n+(10000n<<7n),a=localDecimation(b,s,B,17n,64);return a.dampingFloor===10000n&&eq(a.logOddsRationalUpper,Q(1n,1n<<64n))&&a.logOddsDyadicExponent< -4096n});
 T("binary product gap and variance constant independent of size",()=>{const a=binaryProduct(Q(1n,2n),1n,4),c=binaryProduct(Q(1n,2n),1000n,4);return eq(a.decimatedExcitedRatio,Q(1n,16n))&&eq(a.exactSliceVarianceConstant,Q(257n,225n))&&eq(a.exactSliceVarianceConstant,c.exactSliceVarianceConstant)&&cmp(a.fullCrossOdds,c.fullCrossOdds)<0});
 T("binary cross odds grow while norm stays fixed",()=>{const a=binaryProduct(Q(1n,2n),2n),c=binaryProduct(Q(1n,2n),10n**20n);return eq(a.fullCrossOdds,Q(81n))&&c.fullCrossOdds===null&&eq(c.fullCrossOddsBase,Q(9n))&&eq(c.decimatedExcitedRatio,Q(1n,2n))});
 T("binary exact row relation",()=>{const c=binaryProduct(Q(3n,4n),6n,2);return eq(c.exactSliceVarianceConstant,div(Q(1n),sub(Q(1n),c.sliceInfluence)))});
 T("tree-only finite sign graph core exactly one",()=>{const G=signGraph(4,[[0,1],[2,1],[2,3]]),c=signAudit(G,Q(2n),[-1,1,-1],[1,-1,1]);return G.cycleRank===0&&eq(c.core,Q(1n))&&eq(c.raw,Q(125n,64n))});
 T("two parallel edges give exact finite sign cycle kernel",()=>{const G=signGraph(2,[[0,1],[0,1]]),a=signAudit(G,Q(2n),[1,1],[1,1]),c=signAudit(G,Q(2n),[1,1],[1,-1]);return eq(a.raw,Q(17n,8n))&&eq(a.core,Q(17n,10n))&&eq(c.core,Q(4n,5n))&&G.cycleRank===1});
 T("sign gauge identity for mixed orientation cycle",()=>{const G=signGraph(4,[[0,1],[2,1],[2,3],[0,3],[2,0]]),u=[1,-1,1,-1,1],v=[-1,1,1,1,-1],a=signAudit(G,Q(3n),u,v),b=signAudit(G,Q(3n),signGauge(G,u,[1,-1,1,-1]),signGauge(G,v,[-1,1,1,-1]));return a.gaugeInvariant&&b.gaugeInvariant&&eq(a.core,b.core)&&G.tree.length===3&&G.cycleRank===2});
 T("finite sign local row cross-odds obeys changed-link bound",()=>{const G=signGraph(3,[[0,1],[1,2],[2,0],[0,1]]),a=Q(2n),u=[1,1,1,1],w=[1,1,-1,1],v=[1,1,1,-1],z=[1,1,-1,1],odds=div(mul(signKernel(G,a,u,v),signKernel(G,a,w,z)),mul(signKernel(G,a,u,z),signKernel(G,a,w,v)));return cmp(odds,Q(16n))<=0&&cmp(odds,Q(1n,16n))>=0});
 T("witness tampering rejected",()=>{const a=orbitBudget(b,s);a.volumeUniformLatticeGapCertified=true;if(verifyOrbit(b,s,a))return false;const c=decimatedCertificate(b,s,897n);c.decimatedExcitedRatioUpper=Q(0n);return !verifyDecimated(b,s,897n,Q(1n),c)});
 T("bad parameters rejected",()=>[()=>geometry([1n,2n,2n]),()=>orbitBudget(Q(0n),s),()=>localDecimation(b,s,0n,1n),()=>localDecimation(b,s,1n,18n),()=>decimatedCertificate(b,s,1n,Q(0n)),()=>requiredPower(b,s,0n),()=>binaryProduct(Q(1n),1n),()=>signGraph(3,[[0,1]]),()=>signGraph(2,[[0,0]])].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

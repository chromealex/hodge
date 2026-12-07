import { Q, add, sub, mul, div, cmp, pow, min, max, isqrt, serialize } from "./two-plaquettes.mjs";
import { rat, positive, nonnegative, ratio, integer, precision, sqrtLower, ratioBudget, sliceCertificate, verifySlice, decimatedCertificate, massBudget, susceptibility, transition, binaryBridge, orbitKernelAudit, gaugeToy, layerInfluence, randomScan, strongCertificate, verifyStrong } from "./physical-mixing.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0;
 T("independent slices give zero excited ratio",()=>{const c=sliceCertificate(Q(1n));return eq(c.excitedRatioUpper,Q(0n))&&eq(c.physicalGapRationalLower,Q(1n))&&c.physicalGapLogLower===null&&c.conditional});
 T("exact square case recovers half ratio at C=5",()=>{const c=sliceCertificate(Q(5n),Q(2n));return eq(c.equivalentInfluence,Q(4n,5n))&&eq(c.sqrtLower,Q(3n,5n))&&eq(c.excitedRatioUpper,Q(1n,2n))&&eq(c.physicalGapRationalLower,Q(1n,4n))&&verifySlice(Q(5n),Q(2n),c)});
 T("irrational square root rounded safely",()=>{const s=sqrtLower(Q(2n),32),t=sqrtLower(Q(2n),64);return cmp(pow(s,2),Q(2n))<=0&&cmp(s,t)<=0&&cmp(pow(t,2),Q(2n))<=0});
 T("analytic ratio budget and inverse conversion",()=>{const a=ratioBudget(Q(3n,4n)),b=sliceCertificate(a.requiredSliceConstantUpper);return eq(a.requiredSliceConstantUpper,Q(25n))&&eq(a.maximumInfluenceEquivalent,Q(24n,25n))&&eq(b.excitedRatioUpper,Q(3n,4n))});
 T("outward ratio is sufficient for non-square budget",()=>{const c=sliceCertificate(Q(7n),Q(1n),48);return cmp(ratioBudget(c.excitedRatioUpper).requiredSliceConstantUpper,c.C)>=0&&cmp(c.excitedRatioUpper,Q(1n))<0});
 T("larger factorization budget weakens gap",()=>cmp(sliceCertificate(Q(50n)).physicalGapRationalLower,sliceCertificate(Q(5n)).physicalGapRationalLower)<0);
 T("exact time decimation keeps physical step",()=>{const c=decimatedCertificate(Q(5n),8n,Q(1n,16n));return eq(c.physicalTimeStep,Q(1n,2n))&&eq(c.certificate.physicalGapRationalLower,Q(1n))&&c.conditional});
 T("target mass budget at bounded physical time",()=>{const c=massBudget(Q(1n,2n),Q(1n));return eq(c.maximumSliceConstant,Q(5n))&&!massBudget(Q(2n),Q(1n)).certifiedPossibleByRationalCriterion});
 T("finite window variance and residual exact",()=>{const a=susceptibility(Q(1n,2n),3);return eq(a.variance,Q(11n,2n))&&eq(a.twoNeighborResidualUpper,Q(3n,5n))&&eq(a.necessarySliceConstantLower,Q(55n,18n))&&eq(a.infiniteWindowNecessaryLower,Q(5n))});
 T("finite window lower increases to susceptibility budget",()=>{const a=susceptibility(Q(3n,4n),8),b=susceptibility(Q(3n,4n),128);return cmp(a.necessarySliceConstantLower,b.necessarySliceConstantLower)<0&&cmp(b.necessarySliceConstantLower,b.infiniteWindowNecessaryLower)<0});
 T("binary bridge verifies sharp two-neighbor residual",()=>[Q(0n),Q(1n,4n),Q(1n,2n),Q(9n,10n)].every(r=>{const a=binaryBridge(r);return eq(a.mass,Q(1n))&&eq(a.conditionalMeanError,Q(0n))&&eq(a.expectedConditionalVariance,a.analyticResidual)&&eq(add(a.expectedConditionalVariance,a.conditionalMeanSquared),Q(1n))}));
 T("physical quotient removes nuisance slow mode",()=>{const a=gaugeToy(Q(1n,4n),Q(99n,100n));return eq(a.fullExcitedRatio,Q(99n,100n))&&eq(a.physicalRatio,Q(1n,4n))&&a.physicalKernel.lumpable&&a.physicalKernel.separatelyInvariant&&cmp(a.fullNecessarySliceBudget,a.physicalSliceBudget)>0});
 T("explicit orbit kernel entries and separate invariance",()=>{const a=gaugeToy(Q(1n,2n),Q(3n,4n)).physicalKernel;return a.orbitSizes.join(",")==="2,2"&&eq(a.quotient[0][0],Q(3n,4n))&&eq(a.quotient[0][1],Q(1n,4n))&&eq(a.averagedKernel[0][1],Q(3n,8n))&&eq(a.averagedKernel[1][3],Q(1n,8n))});
 T("non-lumpable finite kernel not promoted to quotient Markov chain",()=>{const A=[[Q(3n,4n),Q(0n),Q(1n,4n)],[Q(0n),Q(1n),Q(0n)],[Q(1n,4n),Q(0n),Q(3n,4n)]],a=orbitKernelAudit(A,["A","A","B"]);return !a.lumpable&&!a.separatelyInvariant&&a.quotient===null});
 T("whole-slice influence and normalized random scan",()=>{const a=layerInfluence(Q(1n,20n)),b=randomScan(10n,a.alpha);return a.certified&&eq(a.spatialRowUpper,Q(3n,5n))&&eq(a.alpha,Q(1n,4n))&&eq(b.randomScanGapLower,Q(3n,40n))&&eq(b.sliceConstantUpper,Q(4n,3n))});
 T("response fails at Stage 09 row endpoint",()=>!layerInfluence(Q(1n,14n)).certified&&!layerInfluence(Q(1n,12n)).certified);
 T("strong result supplies actual physical path inequality",()=>{const c=strongCertificate(Q(1n,10n));return c.certified&&c.volumeUniformLatticeGapCertified&&!c.certificate.conditional&&eq(c.certificate.equivalentInfluence,c.layer.alpha)&&verifyStrong(Q(1n,10n),Q(1n),c)});
 T("recovers Stage 09 weighted temporal characteristic bound",()=>{const c=strongCertificate(Q(1n,10n)),r=c.excitedRatioUpper,x=c.incidence.incidenceUpper;return cmp(mul(x,add(Q(12n),add(r,div(Q(1n),r)))),Q(1n))<=0&&cmp(r,Q(1n))<0});
 T("known strong endpoint and honest weak coupling failure",()=>strongCertificate(Q(1511n,10000n)).certified&&!strongCertificate(Q(189n,1250n)).certified&&!strongCertificate(Q(10n)).volumeUniformLatticeGapCertified);
 T("large conditional constant handled without volume dimensions",()=>{const c=sliceCertificate(Q(10n**100n));return cmp(c.excitedRatioUpper,Q(1n))<0&&c.physicalGapRationalLower[0]>0n&&c.conditional});
 T("forged flags or ratio rejected",()=>{const c=sliceCertificate(Q(5n));c.volumeUniformLatticeGapCertified=true;if(verifySlice(Q(5n),Q(1n),c))return false;const a=strongCertificate(Q(1n,10n));a.excitedRatioUpper=Q(0n);return !verifyStrong(Q(1n,10n),Q(1n),a)});
 T("invalid input and arithmetic budgets",()=>[()=>sliceCertificate(Q(1n,2n)),()=>sliceCertificate(Q(5n),Q(0n)),()=>sqrtLower(Q(-1n)),()=>ratioBudget(Q(1n)),()=>decimatedCertificate(Q(5n),0n,Q(1n)),()=>massBudget(Q(1n),Q(0n)),()=>susceptibility(Q(1n,2n),0),()=>orbitKernelAudit([[Q(1n,2n)]],["A"]),()=>randomScan(2n,Q(0n)),()=>strongCertificate(Q(0n))].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

import { Q, add, sub, mul, div, cmp, pow, neg, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import { rat, positive, nonnegative, unit, integer, precision, floorQ, round, ceilLog2, dyadic, sqrtBound, observedBridge, verifyBridge, energyTarget, densityComparison, verifyDensity, symbolicBridge, uvBridge, maxBig, verifyUV, jointAudit, densityAudit, matrixPower, observedBinary, weakObservation } from "./retained-spectrum.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0;
 T("linear observed bridge exact and verified",()=>{const c=observedBridge(Q(1n,2n),2n,Q(1n,4n),10n,Q(1n,10n));return eq(c.dimensionlessDenominator,Q(30n))&&eq(c.physicalGapLower,Q(1n,6n))&&verifyBridge(Q(1n,2n),2n,Q(1n,4n),10n,Q(1n,10n),c)});
 T("correlation one gives no gap",()=>!observedBridge(Q(1n),1n,Q(1n),1n).certified);
 T("energy exclusion uses strict target",()=>{const c=energyTarget(Q(1n,4n),1n,Q(1n,2n),10n,Q(1n,100n),Q(1n));return c.excludesEnergyAtMostTarget&&cmp(c.requiredCorrelationStrictUpper,Q(1n,4n))>0});
 T("large target fails sufficient test honestly",()=>!energyTarget(Q(1n,4n),1n,Q(1n,2n),10n,Q(1n),Q(1n)).excludesEnergyAtMostTarget);
 T("density comparison exact no error",()=>{const c=densityComparison(Q(1n,2n),Q(0n));return eq(c.trueCorrelationUpper,Q(1n,2n))&&eq(c.correlationDeficitLower,Q(1n,2n))&&verifyDensity(Q(1n,2n),Q(0n),c)});
 T("finite truncation has relative variance budget",()=>{const c=densityComparison(Q(1n,2n),Q(1n,10n));return eq(c.conditionalVarianceLower,Q(3n,5n))&&cmp(pow(c.trueCorrelationUpper,2),Q(2n,5n))>=0&&c.certified});
 T("large error gives no certificate",()=>!densityComparison(Q(1n,2n),Q(1n,2n)).certified);
 T("independent complete joint law",()=>jointAudit([[Q(1n),Q(2n)],[Q(2n),Q(4n)]],Q(0n)).verified);
 T("binary exact maximal correlation and false upper",()=>jointAudit([[Q(3n),Q(1n)],[Q(1n),Q(3n)]],Q(1n,2n)).verified&&!jointAudit([[Q(3n),Q(1n)],[Q(1n),Q(3n)]],Q(1n,3n)).verified);
 T("rectangular joint law accepts zero entries with positive marginals",()=>jointAudit([[Q(1n),Q(0n),Q(1n)],[Q(0n),Q(2n),Q(1n)]],Q(1n)).verified);
 T("relative density transfer exact diagnostic",()=>densityAudit([[Q(4n),Q(1n)],[Q(1n),Q(3n)]],[[Q(3n),Q(1n)],[Q(1n),Q(3n)]],Q(1n,2n),Q(1n,6n)).verified);
 T("incorrect density bound rejected",()=>{try{densityAudit([[Q(4n),Q(1n)],[Q(1n),Q(3n)]],[[Q(3n),Q(1n)],[Q(1n),Q(3n)]],Q(1n,2n),Q(1n,100n));return false}catch{return true}});
 T("exact binary time power",()=>{const c=observedBinary(Q(1n,2n),4n);return eq(c.exactCorrelation,Q(1n,16n))&&c.audit.verified});
 T("noisy observations hide arbitrary slow modes",()=>{const c=weakObservation(Q(499n,1000n),Q(999999n,1000000n));return cmp(c.observedCorrelation,Q(1n,100000n))<0&&c.audit.verified});
 T("actual symbolic collective inputs and rational bridge",()=>{const c=symbolicBridge(Q(1n,2n),1n,3n,Q(1n,2n),10n,Q(1n,100n));return c.window.halfWindow===17n&&eq(c.exact.c,Q(3n,16n))&&eq(c.exact.dimensionlessDenominator,Q(94n))&&c.conditional});
 T("huge beta symbolic without allocating powers",()=>{const c=symbolicBridge(Q(10n**20n),1n,100n,Q(1n,2n),10n);return c.exact===null&&c.overheadDyadicExponent>10n**20n&&c.conservativePhysicalGapCoefficient[0]>0n});
 T("UV one component gives bounded physical denominator",()=>{const c=uvBridge(Q(8n),Q(1000n),Q(1n),1n,Q(1n,2n));return c.certified&&c.vanishingOverheadAsymptotically&&eq(c.conditionalAsymptoticGapLower,Q(1n,2n))&&cmp(c.physicalGapLower,Q(49n,100n))>0&&c.finiteSlabCutoff.aggregateTailDyadicExponent>=40n&&verifyUV(Q(8n),Q(1000n),Q(1n),1n,Q(1n,2n),Q(1n),40n,Q(1n,2n),Q(1n),c)});
 T("UV two-component available bound fails",()=>{const c=uvBridge(Q(8n),Q(1000n),Q(1n),2n,Q(1n,2n));return !c.vanishingOverheadAsymptotically&&c.physicalGapLower===null&&c.conditionalAsymptoticGapLower===null});
 T("UV huge symbolic slab and cutoff",()=>{const c=uvBridge(Q(8n),Q(10n**20n),Q(1n),1n,Q(1n,2n));return c.window.halfWindow===null&&c.finiteSlabCutoff.firstOmittedLength===null&&c.physicalGapLower[0]>0n&&!c.actualTrajectoryCertified});
 T("invalid UV remainder fails",()=>!uvBridge(Q(8n),Q(10n),Q(1000n),1n,Q(1n,2n)).certified);
 T("tampering with conditional flags rejected",()=>{const c=observedBridge(Q(1n,2n),1n,Q(1n,2n),1n);c.fullPhysicalGapCertified=true;if(verifyBridge(Q(1n,2n),1n,Q(1n,2n),1n,Q(1n),c))return false;const a=densityComparison(Q(1n,2n),Q(1n,10n));a.trueCorrelationUpper=Q(0n);return !verifyDensity(Q(1n,2n),Q(1n,10n),a)});
 T("invalid inputs rejected",()=>[()=>observedBridge(Q(2n),1n,Q(1n),1n),()=>observedBridge(Q(1n),0n,Q(1n),1n),()=>observedBridge(Q(1n),1n,Q(0n),1n),()=>densityComparison(Q(1n,2n),Q(-1n)),()=>jointAudit([[Q(1n),Q(0n)]],Q(1n)),()=>symbolicBridge(Q(1n),0n,0n,Q(1n,2n),1n),()=>uvBridge(Q(8n),Q(7n),Q(0n),1n,Q(1n,2n)),()=>observedBinary(Q(1n,2n),129n)].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

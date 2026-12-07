import { Q, add, sub, mul, div, cmp, pow, neg, min, max, isqrt, serialize } from "./two-plaquettes.mjs";
import { rat, positive, nonnegative, integer, precision, floorQ, ceilQ, ceilLog2, rounded, interval, logI, probabilityFromLog, asymptoticAudit, clusterAsymptotic, fieldRate, scaleAudit, verifyScale, clusterBudget, requiredCluster, chartRadius, chartAudit, representationBudget, oneStepBudget } from "./uv-ir-audit.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,A=asymptoticAudit(),a=scaleAudit(Q(8n),Q(10000n),Q(1n)),small=scaleAudit(Q(8n),Q(8n),Q(0n));
 T("two-loop exponent and strict decay slopes",()=>eq(A.logPower,Q(51n,121n))&&A.repairCertificateDegenerates&&A.globalFaceUnionVacuousAsymptotically&&cmp(A.collectiveRepairPhysicalDecaySlopeLower,Q(1n))>0);
 T("fixed threshold cluster size asymptotics",()=>clusterAsymptotic(Q(1n)).sufficientClusterSize===97n&&clusterAsymptotic(Q(1n,2n)).sufficientClusterSize===393n&&clusterAsymptotic(Q(2n)).sufficientClusterSize===25n);
 T("shrinking threshold polynomial cluster coefficient",()=>cmp(A.mesoscopicClusterCoefficientStrictUpperBudget,Q(99n))<0&&cmp(A.mesoscopicClusterCoefficientStrictUpperBudget,Q(98n))>0);
 T("reference point zero scale and minimal periodic extent",()=>small.certified&&eq(small.logInverseSpacing[0],Q(0n))&&eq(small.logInverseSpacing[1],Q(0n))&&small.levels.every(k=>k===2n));
 T("conditional UV remainder refusal",()=>!scaleAudit(Q(8n),Q(10n),Q(1000n)).certified);
 T("scale witness replay and symbolic huge extent",()=>a.certified&&a.levels[0]>30000n&&a.levels[1]>=a.levels[0]&&verifyScale(Q(8n),Q(10000n),Q(1n),Q(1n),a)&&!a.actualTrajectoryCertified);
 T("exact relation between collective and single physical repair",()=>eq(a.logCollectiveRepairDividedBySpacingUpper,add(a.logSingleRepairDividedBySpacingUpper,a.logDisjointPackingCount[1])));
 T("collective comparison fails to supply uniform physical lower",()=>a.logCollectiveRepairCountUpper[0]<0n&&a.logCollectiveRepairDividedBySpacingUpper[0]<0n&&a.collectiveRepairCertificateUpper.dyadicExponent>10000n&&a.globalBadFaceUnionVacuous);
 T("log packing count uses all regular disjoint plaquettes",()=>eq(small.logDisjointPackingCount[1],mul(Q(4n),small.log2[1]))&&eq(a.logFaceCount[1],add(logI(Q(6n),24,48)[1],mul(Q(4n),a.logExtent[1]))));
 T("partition boundary correction positive and rate bounded",()=>cmp(a.partitionBudgetUpper,Q(1n))>0&&cmp(a.faceRateLower,a.faceRateUpper)<0&&a.faceRateLower[0]>0n);
 T("cluster target constructive and independent of materialization",()=>{const c=requiredCluster(a,40n);return c.certified&&c.bound.dyadicExponent>=40n&&c.requiredSufficientSize<200n});
 T("small beta honest cluster refusal",()=>!requiredCluster(small).certified&&!clusterBudget(small,1n).strictlyNontrivial);
 T("asymptotic constant cluster target achieved eventually",()=>{const c=scaleAudit(Q(8n),Q(10000000n),Q(1n));return clusterBudget(c,clusterAsymptotic(Q(1n)).sufficientClusterSize).strictlyNontrivial});
 T("exact chart radius agrees Stage 21 at L=2",()=>{const c=chartRadius(2n);return c.selectedFaces===17n&&c.sqrtEdgesUpper===6n&&eq(c.delta,Q(1n,18432n))});
 T("chart radius bounds for symbolic and small blocks",()=>[2n,4n,32n,10n**20n].every(L=>{const c=chartRadius(L);return cmp(c.elementaryInterval[0],c.delta)<=0&&cmp(c.delta,c.elementaryInterval[1])<=0}));
 T("small chart radius fails to certify entry at moderate beta",()=>!chartAudit(a,2n).positiveProbabilityWitness&&eq(chartAudit(a,2n).faceRateLower,Q(0n)));
 T("fixed growing-beta block admits high-probability entry",()=>{const c=scaleAudit(Q(8n),Q(10n**20n),Q(1n)),d=chartAudit(c,4n);return d.positiveProbabilityWitness&&d.entryFailure.dyadicExponent>100000n&&d.logBlockPhysicalLengthUpper[0]<0n});
 T("representation cutoff uses symbolic link count",()=>{const r=representationBudget(a,40n);return r.previousFails&&cmp(r.firstOmittedDamping,r.goal)>=0&&r.sufficientCutoff>10000n&&r.rankLog2UpperSymbolic.spatialVolumeExponent===3n*a.levels[1]&&r.rankLog2LowerSymbolic.exponent===3n*a.levels[0]-2n});
 T("one-step norm budget exponential in blocking level",()=>oneStepBudget(a,40n).sufficientFineErrorDyadicExponent===a.levels[1]+40n);
 T("outward rounding negative numbers",()=>eq(rounded(Q(-1n,3n),2),Q(-1n,2n))&&eq(rounded(Q(-1n,3n),2,true),Q(-1n,4n))&&floorQ(Q(-3n,2n))===-2n);
 T("forged flags rejected",()=>{const c=scaleAudit(Q(8n),Q(100n),Q(1n));c.physicalGapCertified=true;return !verifyScale(Q(8n),Q(100n),Q(1n),Q(1n),c)});
 T("invalid arguments rejected",()=>[()=>scaleAudit(Q(1n),Q(8n),Q(0n)),()=>scaleAudit(Q(8n),Q(7n),Q(0n)),()=>scaleAudit(Q(8n),Q(10n),Q(0n),Q(2n)),()=>clusterAsymptotic(Q(3n)),()=>clusterBudget(a,0n),()=>chartRadius(1n),()=>chartAudit(small,5n),()=>representationBudget(a,0n),()=>asymptoticAudit(3)].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

import {Q,add,sub,mul,div,cmp,pow,neg,min,max,isqrt,serialize} from "./two-plaquettes.mjs";
import { rat, nn, pos, count, ceilQ, ceilSqrt, sum, shapeCheck, betaCheck, outwardUp, probability, entropy, momentParameters, mixedTail, weightedTail, heatWeight, historyFromB, history, verifyHistory, historySet, clusterFromRate, cluster, exceptionalFraction, smallBall, smoothStart, mesoscopicUV, verifyUV, mod, mixedAudit, geometryAudit, orthantAudit } from "./flow-probability.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0,b=Q(100000000n),S=[4n,4n,4n];
 T("entropy fixed volume time limit",()=>{const a=entropy(b,S),c=entropy(b,[4n,4n,4n,100000000n]);return a.stationary&&!c.stationary&&cmp(c.entropyUpper,a.entropyUpper)>=0&&cmp(sub(c.entropyUpper,a.entropyUpper),Q(1n,1000000n))<0});
 T("mixed threshold and mgf constants",()=>{const p=momentParameters(Q(8n),Q(1n));return eq(p.defectThreshold,Q(96n,7n))&&eq(p.jointRateCoefficient,Q(7n,4n))&&eq(p.mgfParameter,Q(7n,8n))&&eq(p.mgfCostPerUnitWeight,Q(13n))});
 T("distinct thresholds exact sum",()=>{const c=mixedTail(Q(768n),Q(1n),[Q(1n),Q(1n,7n),Q(0n)]);return eq(c.totalExcess,Q(6n,7n))&&eq(c.rateLower,Q(144n))});
 T("weighted Chernoff clips at zero",()=>eq(weightedTail(Q(8n),Q(1n),Q(2n),Q(1n)).probabilityUpper,Q(1n)));
 T("weighted origin and tile aggregation",()=>mixedAudit(b,[4,4,4,4],[{face:[0,0,0,0,0,1],defect:Q(1n)},{face:[1,0,0,0,0,1],defect:Q(1n,2n)},{face:[0,1,1,0,0,2],defect:Q(0n)},{face:[2,3,1,2,2,3],defect:Q(3n,2n)}]).verified);
 T("shell sum exact rational",()=>{const w=heatWeight(Q(1n));return eq(w.infiniteWeightSumUpper,Q(88179n))&&eq(w.growthExponentUpper,Q(1n))});
 T("finite spatial cap",()=>eq(heatWeight(Q(100n),192n).weightSumUpper,Q(192n)));
 T("zero time exact weighted identity",()=>{const w=heatWeight(Q(0n),192n);return eq(w.weightSumUpper,Q(1n))&&eq(w.growthUpper,Q(1n))});
 T("noninteger time conservative square root",()=>{const w=heatWeight(Q(5n,2n));return w.L===2n&&cmp(w.growthExponentUpper,Q(1n))<=0});
 T("actual periodic face graph geometry",()=>geometryAudit([4,4,4]).verified&&geometryAudit([4,4,8],Q(1n,2n)).verified);
 T("positive history rate and reproducible witness",()=>{const c=history(b,S,Q(1n),Q(1n,2n));return c.singleFace.rateLower[0]>0n&&eq(c.localIntegratedChordUpperOnGoodEvent,Q(1n,2n))&&verifyHistory(b,S,Q(1n),Q(1n,2n),c)});
 T("joint event stronger than crude independent assertion",()=>{const c=history(b,S,Q(1n),Q(1n,2n)),a=historySet(c,12n);return eq(a.overlapUpper,Q(12n))&&eq(a.joint.rateLower,c.singleFace.rateLower)&&cmp(a.joint.rateLower,mul(Q(12n),c.singleFace.rateLower))<0});
 T("cluster union charge",()=>{const c=history(b,S,Q(1n),Q(1n,2n)),a=cluster(c,10n),u=cluster(c,10n,true);return a.exponentialInSize&&cmp(a.netRateLower,u.netRateLower)>0&&u.anywhere});
 T("exceptional fraction no independence",()=>{const c=history(b,S,Q(1n),Q(1n,2n)),f=exceptionalFraction(c,Q(1n,2n));return eq(f.probabilityFractionAtLeastUpper,mul(Q(2n),f.expectedFractionUpper))});
 T("initial smoothness small-ball bound",()=>{const a=smoothStart(Q(1000n),Q(1n,1000000n),Q(1n));return cmp(a.probabilityUpper,Q(1n,10n**20n))<0&&eq(a.delta,Q(1n,10n**12n))});
 T("small ball trivial for large radius",()=>eq(smallBall(Q(8n),Q(1n)).probabilityUpper,Q(1n)));
 T("physical long flow budget can fail",()=>{const c=history(Q(1000n),[1000000n,1000000n,1000000n],Q(10n**12n),Q(1n));return eq(c.singleFace.probabilityUpper,Q(1n))&&!c.globalPhysicalFlowCertified});
 T("symbolic mesoscopic UV cluster witness",()=>{const c=mesoscopicUV(10000n);return c.certified&&c.anywhereCluster.netRateLower[0]>0n&&c.logClusterDiameterRelativeToA0Upper[0]<0n&&c.logPhysicalFlowTimeRelativeToA0SquaredUpper[0]<0n&&eq(c.localIntegratedMaximumUpper,Q(1n,10000n))&&!c.fixedPhysicalFlowTimeCertified&&verifyUV(10000n,c)});
 T("small mesoscopic example stays inconclusive",()=>eq(mesoscopicUV(2n).anywhereCluster.probabilityUpper,Q(1n)));
 T("upper orthant product exact nonindependent toy",()=>{const c=orthantAudit([Q(0n),Q(1n,2n),Q(1n,2n),Q(0n)],[Q(1n,2n),Q(1n,2n)],[Q(2n),Q(4n)]);return eq(c.actual,Q(4n))&&eq(c.bound,Q(6n))});
 T("positive correlation violates chosen orthant",()=>{try{orthantAudit([Q(1n,2n),Q(0n),Q(0n),Q(1n,2n)],[Q(1n,2n),Q(1n,2n)],[Q(1n),Q(1n)]);return false}catch{return true}});
 T("forged certificate rejected",()=>{const c=history(b,S,Q(1n),Q(1n,2n));c.globalPhysicalFlowCertified=true;if(verifyHistory(b,S,Q(1n),Q(1n,2n),c))return false;const u=mesoscopicUV(2n);u.actualTrajectoryCertified=true;return !verifyUV(2n,u)});
 T("invalid inputs rejected",()=>[()=>entropy(Q(1n),S),()=>entropy(b,[4n,4n,5n]),()=>mixedTail(b,Q(1n),[Q(3n)]),()=>history(b,S,Q(-1n),Q(1n)),()=>history(b,S,Q(1n),Q(3n)),()=>smallBall(b,Q(2n)),()=>cluster(history(b,S,Q(1n),Q(1n)),193n),()=>mesoscopicUV(1n),()=>geometryAudit([2,4,4])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

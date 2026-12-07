import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, serialize } from "./two-plaquettes.mjs";
import {windowFromLogCount} from "./collective-projection.mjs";
import {cutoffCertificate} from "./induced-interactions.mjs";
import { rat, positive, strictUnit, integer, precision, floorQ, round, ceilLog2, dyadic, componentPlan, verifyPlan, omittedCertificate, verifyOmitted, uvAudit, verifyUV, geometryInput, componentAudit, mergeAudit, parallelLevel, parallelAudit, eye, transpose, mm, mv, minus, times, equalMatrix, gram, observableAudit, productToy, binaryBond, clusterInput, clusterBond, clusterPartition, clusterRatio, clusterIntervalAudit, fubiniAudit, alignedWitness } from "./multiscale-elimination.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,b=Q(1n,2n),a=Q(1n,1000n),site=[[Q(3n),Q(1n),Q(2n),Q(5n)],[Q(2n),Q(8n),Q(4n),Q(1n)],[Q(1n),Q(6n),Q(3n),Q(7n)]];
 T("size one recovers prior window and cutoff",()=>{const c=componentPlan(b,1n,3n,12n,6n);return serialize(c.window)===serialize(windowFromLogCount(b,3n))&&serialize(c.cutoff)===serialize(cutoffCertificate(b,12n,6n))&&verifyPlan(b,1n,3n,12n,6n,Q(1n,2n),c)});
 T("component size pays effective beta, not total count",()=>{const c=componentPlan(b,2n,100n);return eq(c.effectiveBeta,Q(1n))&&c.window.dampingDyadicExponent===3n&&c.spatialSupportPerComponentUpper===24n&&c.cutoff.aggregateTailDyadicExponent>=40n});
 T("omitted bound stable with explicit window",()=>{const c=omittedCertificate(b,1n,3n,a);return c.window.halfWindow===17n&&eq(c.dimensionlessLowerCoefficient,Q(3n,34n))&&eq(c.dimensionlessOmittedGapLower,Q(3n,136n))&&eq(c.sharperDimensionlessLower,Q(3n,118n))&&verifyOmitted(b,1n,3n,a,Q(1n,2n),c)});
 T("symbolic omitted estimate at huge beta",()=>{const c=omittedCertificate(Q(10n**20n),9n,10n**20n);return c.window.halfWindow===null&&c.dimensionlessOmittedGapLower===null&&c.dimensionlessLowerCoefficient[0]>0n&&c.omittedSectorBoundCertified&&!c.fullPhysicalGapCertified});
 T("omitted lower number decreases with more components",()=>cmp(omittedCertificate(b,1n,100n).dimensionlessOmittedGapLower,omittedCertificate(b,1n,3n).dimensionlessOmittedGapLower)<0);
 T("one-color UV band inclusion and ranges",()=>{const c=uvAudit(Q(8n),Q(1000n),Q(1n),1n);return c.certified&&c.entireBandContained&&c.logPhysicalOmittedGapLower[0]>0n&&c.logPhysicalWindowUpper[0]<0n&&c.omittedGapDivergesAndRangesVanish&&verifyUV(Q(8n),Q(1000n),Q(1n),1n,Q(1n),40n,Q(1n),Q(1n,2n),c)});
 T("two-link UV certificate honestly degenerates",()=>{const c=uvAudit(Q(8n),Q(1000n),Q(1n),2n);return c.certified&&!c.entireBandContained&&!c.omittedGapDivergesAndRangesVanish&&c.logPhysicalCutoffUpper[0]>0n});
 T("huge UV symbolic scale and no actual trajectory flag",()=>{const c=uvAudit(Q(8n),Q(10n**20n),Q(1n),1n);return c.plan.window.halfWindow===null&&c.entireBandContained&&!c.actualTrajectoryCertified});
 T("invalid UV remainder fails",()=>!uvAudit(Q(8n),Q(10n),Q(1000n),1n).certified);
 T("component incidence on singleton and adjacent pairs",()=>{const a=componentAudit([4,4,4],[0,12,120]);return a.componentCount===2&&a.maximumSize===2&&a.maxSpatialIncidence<=4&&a.maxTemporalIncidence<=6});
 T("incremental merge only recomputes affected components",()=>{const c=mergeAudit([4,4,4],[0,120],[12]);return c.previousCount===2&&c.nextCount===2&&c.recomputedCount===1&&c.unchangedCount===1&&c.maximumSize===2});
 T("entire spatial conflict graph connected",()=>{const c=componentAudit([2,2,2],Array.from({length:24},(_,i)=>i));return c.componentCount===1&&c.maximumSize===24&&c.components[0].spatial.length===0});
 T("dyadic nested transverse hierarchy",()=>{const a=parallelAudit([4,4,4],1),c=parallelAudit([4,4,4],2),F=new Set(a.selected),m=mergeAudit([4,4,4],a.selected,c.selected.filter(e=>!F.has(e)));return a.maximumSize===1&&c.maximumSize===9&&a.geometry.selected===16n&&c.geometry.selected===36n&&eq(c.geometry.fraction,Q(3n,16n))&&a.selected.every(e=>c.selected.includes(e))&&m.recomputedCount===4&&m.unchangedCount===0&&m.merged.every(c=>c.previous.length===4)});
 T("symbolic hierarchy at huge extents",()=>{const n=1n<<100n,c=parallelLevel([n,n,n],100);return c.componentSize===(n-1n)**2n&&c.componentCount===n&&cmp(c.fraction,Q(1n,3n))<0});
 T("exact coupled-column interval telescoping and decay",()=>{const c=clusterIntervalAudit(Q(2n),2,site);return c.telescopingVerified&&eq(c.theta,Q(15n,17n))&&c.terms.length===6});
 T("exact sequential elimination equals joint integral",()=>fubiniAudit(Q(2n),site).verified);
 T("aligned site weights approach worst cluster correlation",()=>{const a=alignedWitness(Q(2n),3,Q(1n,10n)),c=alignedWitness(Q(2n),3,Q(1n,10n**10n));return cmp(c.correlationLower,a.correlationLower)>0&&eq(c.theta,Q(63n,65n))&&cmp(sub(c.theta,c.correlationLower),Q(1n,100000000n))<0});
 T("positive-time observation reconstructs product retained sector",()=>{const c=productToy(Q(3n,4n),Q(1n,4n));return c.oneSliceDimension===2&&c.positiveTimeDimension===2&&c.omittedDimension===2&&c.commutes&&c.omittedBoundVerified});
 T("hidden mode can be recovered by future observation words",()=>{const P=[[Q(7n,10n),Q(1n,10n),Q(2n,10n)],[Q(1n,10n),Q(8n,10n),Q(1n,10n)],[Q(2n,10n),Q(1n,10n),Q(7n,10n)]],c=observableAudit(P,["A","A","B"],Q(0n));return c.oneSliceDimension===2&&c.positiveTimeDimension===3&&c.omittedBoundVerified});
 T("false omitted bound rejected by finite PSD test",()=>{const P=[[Q(3n,4n),Q(1n,4n)],[Q(1n,4n),Q(3n,4n)]],c=observableAudit(P,["A","A"],Q(1n,4n));return c.omittedDimension===1&&!c.omittedBoundVerified});
 T("Bernoulli scalar omitted inequality algebra",()=>{const c=Q(1n,8n),n=3n,d=div(c,add(Q(1n),mul(Q(2n*n),c)));return eq(d,Q(1n,14n))&&cmp(mul(c,pow(sub(Q(1n),d),Number(2n*n))),d)>=0});
 T("tampering with actual or conditional flags rejected",()=>{const c=omittedCertificate(b,1n,3n,a);c.fullPhysicalGapCertified=true;if(verifyOmitted(b,1n,3n,a,Q(1n,2n),c))return false;const u=uvAudit(Q(8n),Q(100n),Q(1n),1n);u.actualTrajectoryCertified=true;return !verifyUV(Q(8n),Q(100n),Q(1n),1n,Q(1n),40n,Q(1n),Q(1n,2n),u)});
 T("invalid inputs rejected",()=>[()=>componentPlan(Q(0n),1n,0n),()=>componentPlan(b,0n,0n),()=>omittedCertificate(b,1n,0n,Q(0n)),()=>componentAudit([2,2,2],[0,0]),()=>mergeAudit([4,4,4],[0],[0]),()=>parallelLevel([4n,5n,4n],1),()=>clusterInput(b,2,site),()=>alignedWitness(Q(2n),1,Q(1n,2n)),()=>observableAudit([[Q(0n),Q(1n)],[Q(1n),Q(0n)]],["A","B"],Q(1n))].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

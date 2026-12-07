import { Q, add, sub, mul, div, cmp, pow, neg, min, max, serialize } from "./two-plaquettes.mjs";
import {oddsAudit} from "./relative-spectrum.mjs";
import { rat, positive, nonnegative, strictUnit, integer, precision, floorQ, ceilQ, ceilLog2, log2Majorant, round, probabilityLog, windowFromLogCount, windowCertificate, verifyWindow, residualCertificate, uvWindow, verifyUV, packingGeometry, colorAudit, bond, normalized, binaryPair, maxCrossOdds, binaryEndpointAudit, binaryCollectiveAudit, projectionObstruction } from "./collective-projection.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0;
 T("small beta window can use nearest endpoints",()=>{const c=windowCertificate(Q(1n,100n),1n);return c.requiredDampingBits===0n&&c.halfWindow===1n&&c.temporalIntervals===3n&&eq(c.conditionalVarianceRetentionLower,Q(3n,4n))&&verifyWindow(Q(1n,100n),1n,Q(1n,2n),c)});
 T("explicit window length exact",()=>{const c=windowCertificate(Q(1n,2n),8n);return c.dampingDyadicExponent===2n&&c.requiredDampingBits===4n&&c.halfWindow===17n&&c.temporalIntervals===35n});
 T("count dependence logarithmic not linear",()=>{const a=windowCertificate(Q(1n),1n),b=windowCertificate(Q(1n),1n<<100n);return b.requiredDampingBits-a.requiredDampingBits===100n&&b.halfWindow-a.halfWindow===100n*(1n<<a.dampingDyadicExponent)&&eq(a.conditionalVarianceRetentionLower,b.conditionalVarianceRetentionLower)});
 T("symbolic massive beta does not allocate the time window",()=>{const a=windowCertificate(Q(10n**20n),10n**40n);return a.halfWindow===null&&a.temporalIntervals===null&&a.halfWindowSymbolic.dyadicExponent>10n**20n&&a.volumeUniformCollectiveResidualCertified&&!a.volumeUniformLatticeGapCertified});
 T("symbolic count exponent beyond physical arrays",()=>{const c=windowFromLogCount(Q(2n),10n**20n);return c.requiredDampingBits>10n**20n&&c.temporalIntervals!==null&&c.temporalIntervalsLog2Upper<100n});
 T("residual zero at vacuum energy",()=>eq(residualCertificate(Q(2n),100n,Q(1n),Q(0n)).bandResidualSquaredUpper,Q(0n)));
 T("band residual independent of selected count",()=>{const x=residualCertificate(Q(10n),1n,Q(1n,10n**15n),Q(1n)),y=residualCertificate(Q(10n),10n**50n,Q(1n,10n**15n),Q(1n));return eq(x.bandResidualSquaredUpper,y.bandResidualSquaredUpper)&&cmp(x.bandResidualSquaredUpper,Q(1n,100000n))<0});
 T("endpoint target affects only conditional retention and window",()=>{const a=windowCertificate(Q(2n),16n,Q(1n,2n)),b=windowCertificate(Q(2n),16n,Q(1n,4n));return b.requiredDampingBits===a.requiredDampingBits+1n&&eq(b.conditionalVarianceRetentionLower,Q(15n,16n))});
 T("UV one-color residual and window vanish asymptotically",()=>{const c=uvWindow(Q(8n),Q(1000n),Q(1n),Q(1n));return c.certified&&c.vanishingResidualAndWindowAsymptotically&&c.bandResidualSquared.dyadicExponent>500n&&c.logPhysicalWindowUpper[0]<0n&&verifyUV(Q(8n),Q(1000n),Q(1n),Q(1n),Q(1n,2n),Q(1n),c)});
 T("UV huge beta symbolic time and volume",()=>{const c=uvWindow(Q(8n),Q(10n**20n),Q(1n),Q(1n));return c.window.halfWindow===null&&c.mLog2Upper>10n**20n&&c.bandResidualSquared.dyadicExponent>10n**19n&&c.logPhysicalWindowUpper[0]<0n});
 T("UV remainder not established by this module",()=>!uvWindow(Q(8n),Q(10n),Q(1000n),Q(1n)).certified);
 T("geometry even fraction and odd seam",()=>{const a=packingGeometry([4n,4n,4n]),b=packingGeometry([5n,7n,3n]);return a.regularIndependentCount===16n&&eq(a.regularFraction,Q(1n,12n))&&b.regularIndependentCount===15n});
 T("actual plaquette conflicts audited on periodic extents",()=>[[2,2,2],[4,4,4],[5,7,3],[6,5,4]].every(shape=>{const c=colorAudit(shape);return c.verified&&c.colors<=13&&c.maximumConflictDegree<=12}));
 T("one-chain center cross odds unaffected by site weights",()=>{const n=4,a=Q(2n),s=Array.from({length:2*n+2},(_,i)=>[Q(BigInt(i+1)),Q(BigInt(2*i+3))]),c=binaryEndpointAudit(n,a,s);return c.verified&&c.pairCrossOdds.every(x=>eq(x,Q(16n)))});
 T("endpoint memory decreases on homogeneous binary chains",()=>{const a=Q(2n),c=n=>binaryEndpointAudit(n,a,Array.from({length:2*n+2},()=>[Q(1n),Q(1n)]));return cmp(c(6).endpointCrossOdds,c(2).endpointCrossOdds)<0&&eq(c(2).theta,Q(3n,5n))});
 T("exact conditional channel spectral diagnostic",()=>{const n=3,a=Q(2n),P=binaryPair(n,a,Array.from({length:2*n+2},()=>[Q(1n),Q(3n)]),0,1),c=oddsAudit(P);return c.verified&&eq(c.theta,Q(3n,5n))&&eq(c.conditionalVarianceFactorLower,Q(16n,25n))});
 T("independent temporal bond has no endpoint memory",()=>{const n=2,c=binaryEndpointAudit(n,Q(1n),Array.from({length:2*n+2},()=>[Q(1n),Q(2n)]));return eq(c.endpointCrossOdds,Q(1n))&&eq(c.theta,Q(0n))});
 T("correlated endpoint mixture preserves collective relative estimate",()=>{const c=binaryCollectiveAudit(8,Q(2n));return c.verified&&cmp(c.endpointCorrelationUpper,Q(1n,2n))<0&&cmp(c.conditionalVariance,c.variance)<=0&&c.energy[0]>0n});
 T("individual near-preservation not simultaneous projection",()=>{const c=projectionObstruction(Q(999n,1000n));return eq(c.normalizedIndividualResidualSquared,Q(1n,2000n))&&eq(c.bothRemovedResidualSquared,Q(1n))});
 T("forged witness flags rejected",()=>{const c=windowCertificate(Q(2n),8n);c.volumeUniformLatticeGapCertified=true;if(verifyWindow(Q(2n),8n,Q(1n,2n),c))return false;const u=uvWindow(Q(8n),Q(100n),Q(1n),Q(1n));u.actualTrajectoryCertified=true;return !verifyUV(Q(8n),Q(100n),Q(1n),Q(1n),Q(1n,2n),Q(1n),u)});
 T("invalid input and geometry budgets",()=>[()=>windowCertificate(Q(0n),1n),()=>windowCertificate(Q(1n),0n),()=>windowCertificate(Q(1n),1n,Q(1n)),()=>residualCertificate(Q(1n),1n,Q(0n),Q(1n)),()=>uvWindow(Q(8n),Q(7n),Q(0n),Q(1n)),()=>packingGeometry([1n,2n,2n]),()=>colorAudit([100,100,100]),()=>binaryPair(0,Q(1n),[],0,1),()=>projectionObstruction(Q(1n))].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

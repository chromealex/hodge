import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import { rat, positive, nonnegative, unit, integer, precision, floorQ, ceilQ, round, sqrtBound, dyadic, probabilityLog, fiberCertificate, verifyFiber, bandCertificate, uvBand, verifyUV, relativeBridge, verifyBridge, memoryBudget, eye, plus, minus, times, transpose, mm, submatrix, equalMatrix, finiteMemoryAudit, centeredDirichlet, tv, oddsAudit } from "./relative-spectrum.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,b=Q(10n);
 T("fiber exponent uses sharp log2 rather than factor four",()=>{const c=fiberCertificate(b,1n);return c.localCoefficientDyadicExponent===29n&&eq(c.logCrossOddsUpper,Q(40n))&&eq(c.fiberGapLower,Q(1n,1n<<29n))&&c.formGapCoefficientDyadicExponent===30n&&verifyFiber(b,1n,c)});
 T("two variable fibers pay explicit size factor",()=>fiberCertificate(b,2n).localCoefficientDyadicExponent===58n);
 T("symbolic huge beta retains a relative bound",()=>{const c=fiberCertificate(Q(10n**20n),1n);return c.localCoefficientLower===null&&c.localCoefficientDyadicExponent>10n**20n&&!c.volumeUniformLatticeGapCertified});
 T("zero energy band lies in retained space",()=>eq(bandCertificate(b,1n,Q(1n),Q(0n)).bandResidualSquaredUpper,Q(0n)));
 T("low energy band certificate nontrivial for small spacing",()=>{const c=bandCertificate(b,1n,Q(1n,10n**15n),Q(1n));return cmp(c.bandResidualSquaredUpper,Q(1n,100000n))<0});
 T("one-link UV slope positive but two-link slope not",()=>{const a=uvBand(Q(8n),Q(1000n),Q(1n),1n,Q(1n)),c=uvBand(Q(8n),Q(1000n),Q(1n),2n,Q(1n));return a.certified&&a.asymptoticVanishingOfAvailableBound&&a.bandResidualSquared.dyadicExponent>500n&&!c.asymptoticVanishingOfAvailableBound&&eq(c.bandResidualSquared.upper,Q(1n))&&verifyUV(Q(8n),Q(1000n),Q(1n),1n,Q(1n),Q(1n),a)});
 T("UV hypothesis failure not silently extrapolated",()=>!uvBand(Q(8n),Q(10n),Q(1000n),1n,Q(1n)).certified);
 T("independent joint law has no memory correlation",()=>{const a=oddsAudit([[Q(1n),Q(2n)],[Q(3n),Q(6n)]]);return eq(a.theta,Q(0n))&&eq(a.conditionalVarianceFactorLower,Q(1n))&&a.verified});
 T("sharp binary cross-odds and conditional variance",()=>{const a=oddsAudit([[Q(3n),Q(1n)],[Q(1n),Q(3n)]]);return eq(a.crossOddsUpper,Q(9n))&&eq(a.theta,Q(1n,2n))&&eq(a.forwardTVDiameter,Q(1n,2n))&&eq(a.conditionalVarianceFactorLower,Q(3n,4n))});
 T("asymmetric joint matrix check",()=>oddsAudit([[Q(1n),Q(7n),Q(2n)],[Q(9n),Q(1n),Q(3n)],[Q(4n),Q(2n),Q(8n)]]).verified);
 T("zero memory gives min of coarse and fiber gaps",()=>eq(relativeBridge(Q(1n,4n),Q(1n,2n),Q(0n)).dimensionlessGapLower,Q(1n,4n)));
 T("relative memory exact square example",()=>{const c=relativeBridge(Q(1n,2n),Q(1n,2n),Q(1n,4n),Q(2n));return eq(c.dimensionlessGapLower,Q(1n,4n))&&eq(c.physicalGapLower,Q(1n,8n))&&verifyBridge(Q(1n,2n),Q(1n,2n),Q(1n,4n),Q(2n),c)});
 T("relative comparison survives fine spacing with constant memory",()=>{const a=Q(1n,10n**30n),c=relativeBridge(a,a,Q(1n,4n),a);return eq(c.physicalGapLower,Q(1n,2n))&&!c.volumeUniformLatticeGapCertified});
 T("near total memory does not claim uniform gap",()=>{const c=relativeBridge(Q(1n,2n),Q(1n,2n),sub(Q(1n),Q(1n,10n**20n)));return c.dimensionlessGapLower[0]>0n&&cmp(c.dimensionlessGapLower,Q(1n,10n**19n))<0&&!relativeBridge(Q(1n,2n),Q(1n,2n),Q(1n)).certified});
 T("unequal coarse/fiber gaps stable under outward sqrt",()=>{const c=relativeBridge(Q(1n,5n),Q(2n,3n),Q(1n,7n));return cmp(pow(c.sqrtUpper,2),c.discriminant)>=0&&cmp(c.dimensionlessGapLower,c.simpleDimensionlessGapLower)>=0&&cmp(c.dimensionlessGapLower,c.gamma)<=0});
 T("finite memory sum and tail exact",()=>{const c=memoryBudget(Q(1n,2n),Q(1n,8n),Q(3n,16n),2n);return eq(c.tailPowerUpper,Q(1n,4n))&&eq(c.relativeTailUpper,Q(1n,16n))&&eq(c.relativeMemoryUpper,Q(1n,4n))&&c.certified});
 T("memory budget symbolic power rounds outward",()=>{const c=memoryBudget(Q(1n,2n),Q(1n,8n),Q(1n,4n),10n**20n);return !c.exactScalarPower&&eq(c.tailPowerUpper,Q(1n,1n<<64n))&&cmp(c.relativeMemoryUpper,Q(1n,4n))>0});
 const P=[[Q(1n),Q(0n),Q(0n)],[Q(0n),Q(1n,2n),Q(1n,4n)],[Q(0n),Q(1n,4n),Q(1n,2n)]];
 T("actual finite matrix sharp bridge and memory recurrence",()=>{const c=finiteMemoryAudit(P,2,Q(1n,2n),Q(1n,2n),Q(1n,4n));return c.fullVerified&&c.recurrenceVerified&&c.tailVerified&&eq(c.zeroEnergyMemory[1][1],Q(1n,8n))&&eq(c.firstCompressedPowers[2][1][1],Q(5n,16n))&&eq(c.bridge.dimensionlessGapLower,Q(1n,4n))});
 T("multiple unresolved modes and noncommuting retained powers",()=>{const A=[[Q(1n),Q(0n),Q(0n),Q(0n)],[Q(0n),Q(1n,2n),Q(1n,8n),Q(1n,8n)],[Q(0n),Q(1n,8n),Q(1n,2n),Q(0n)],[Q(0n),Q(1n,8n),Q(0n),Q(1n,4n)]],c=finiteMemoryAudit(A,2,Q(1n,2n),Q(1n,2n),Q(1n,4n));return c.fullVerified&&c.tailVerified&&c.recurrenceVerified&&eq(c.zeroEnergyMemory[1][1],Q(5n,96n))});
 T("incorrect memory and hidden fiber gap rejected",()=>[()=>finiteMemoryAudit(P,2,Q(1n,2n),Q(1n,2n),Q(1n,8n)),()=>finiteMemoryAudit(P,2,Q(1n,2n),Q(3n,4n),Q(1n,4n))].every(fn=>{try{fn();return false}catch{return true}}));
 T("tampered conditional and actual flags rejected",()=>{const c=fiberCertificate(b);c.volumeUniformLatticeGapCertified=true;if(verifyFiber(b,1n,c))return false;const a=relativeBridge(Q(1n,2n),Q(1n,2n),Q(1n,4n));a.dimensionlessGapLower=Q(1n);return !verifyBridge(Q(1n,2n),Q(1n,2n),Q(1n,4n),Q(1n),a)});
 T("invalid input budgets",()=>[()=>fiberCertificate(Q(0n)),()=>fiberCertificate(b,0n),()=>bandCertificate(b,1n,Q(0n),Q(1n)),()=>uvBand(Q(8n),b,Q(1n),1n,Q(0n)),()=>relativeBridge(Q(0n),Q(1n),Q(0n)),()=>relativeBridge(Q(1n),Q(1n),Q(2n)),()=>memoryBudget(Q(1n),Q(0n),Q(1n),0n),()=>oddsAudit([[Q(0n)]]),()=>finiteMemoryAudit(P,1,Q(1n),Q(1n),Q(0n))].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

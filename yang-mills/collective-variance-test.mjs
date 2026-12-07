import { Q, add, sub, mul, div, cmp, pow, min, max, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import { rat, positive, nonnegative, int, ceilQ, ceilLog2, log2Majorant, dyadic, temporalCriterion, verifyTemporal, scalingBudget, curvatureWindow, twoProjection, crossOdds, binaryExample, scale, splitSpec, splitAudit, hierarchy, verifyHierarchy, mixingBudget, strongCertificate, verifyStrong, groupEnvelope } from "./collective-variance.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0;
 T("temporal susceptibility criterion exact perfect-square score",()=>{const c=temporalCriterion(Q(2n),Q(3n),Q(12n),Q(1n,2n));return eq(c.scoreRootUpper,Q(12n))&&eq(c.excitedRatioUpper,Q(12n,13n))&&eq(c.physicalGapRationalLower,Q(2n,13n))&&verifyTemporal(Q(2n),Q(3n),Q(12n),Q(1n,2n),c)});
 T("temporal bound is stronger than one-slice score with same budgets",()=>[Q(1n,100n),Q(1n),Q(100n)].every(z=>{const c=temporalCriterion(Q(1n),z,Q(1n));return cmp(pow(c.excitedRatioUpper,2),div(z,add(Q(1n),z)))<0}));
 T("conditional target scaling is quadratic in inverse spacing",()=>{const c=scalingBudget(Q(2n),Q(1n,100n),Q(1n));return eq(c.requiredCKUpper,Q(9801n,4n))&&!scalingBudget(Q(2n),Q(1n),Q(1n)).positiveBudget});
 T("curvature gives unconditional stronger temporal ratio",()=>{const c=curvatureWindow(Q(1n,20n));return c.certified&&eq(c.rho,Q(1n))&&eq(c.excitedRatioUpper,Q(1n,21n))&&eq(c.physicalGapRationalLower,Q(20n,21n))});
 T("curvature criterion fails honestly at endpoint",()=>!curvatureWindow(Q(1n,10n)).certified);
 T("two projections constant sharp in two-spin example",()=>{const a=binaryExample(Q(3n,5n));return eq(a.sharpInflation,Q(5n,2n))&&eq(a.sharpInflation,twoProjection(a.rho).varianceInflation)});
 T("rank one positive table independence",()=>{const c=crossOdds([[Q(1n),Q(2n)],[Q(3n),Q(6n)]]);return eq(c.crossOddsUpper,Q(1n))&&eq(c.maximalCorrelationUpper,Q(0n))});
 T("correlated table cross odds and minorization",()=>{const a=crossOdds([[Q(3n),Q(1n)],[Q(1n),Q(3n)]]);return eq(a.crossOddsUpper,Q(9n))&&eq(a.marginalMinorization,Q(1n,9n))&&eq(a.actualMinimumDensityRatio,Q(1n,2n))&&eq(a.maximalCorrelationUpper,Q(8n,9n))});
 T("cross odds invariant under row and column scalings",()=>eq(crossOdds([[Q(3n),Q(1n)],[Q(1n),Q(3n)]]).crossOddsUpper,crossOdds([[Q(6n),Q(10n)],[Q(7n),Q(105n)]]).crossOddsUpper));
 T("scale schedule covers all successive sizes",()=>{for(let k=0;k<5;k++)for(let j=0;j<4;j++){const a=scale(4n,k,j),b=j===3?scale(4n,k+1,0):scale(4n,k,j+1);if(a.nMax!==b.m||a.splitCount<a.minimumSplitCount||a.width>a.m/16n)return false}return true});
 T("open overlap splits near all length endpoints",()=>[65,79,96].every(n=>{const a=splitAudit(n,64,4,false);return a.valid&&a.splitCount===4&&a.minimumExclusiveSeparation===5}));
 T("periodic overlap splits disjoint at two seams",()=>[65,79,96].every(n=>{const a=splitAudit(n,64,4,true);return a.valid&&a.maximumOverlapMultiplicity===1&&a.minimumExclusiveSeparation===5&&a.maxChild<=64}));
 T("symbolic huge scale without materialized geometry",()=>{const a=scale(4n,1024,3);return a.width===4n*(1n<<1024n)&&a.nMax===64n*(1n<<2050n)});
 T("conditional hierarchy inflation and base exponent",()=>{const c=hierarchy(Q(1n,20n),4n);return eq(c.logInflationUpper,Q(16n))&&c.inflationDyadicExponent===32n&&c.basePoincareDyadicExponent===60397977n&&c.conditional&&!c.volumeUniformLatticeGapCertified&&c.poincareUpper===null&&verifyHierarchy(Q(1n,20n),4n,Q(1n,8n),c)});
 T("zero mixing envelope still pays overlap multiplicity",()=>{const c=hierarchy(Q(1n,100n),4n,Q(0n));return eq(c.logInflationUpper,Q(8n))&&c.inflationDyadicExponent===16n});
 T("automatic strong witness and geometric envelope",()=>{const c=strongCertificate(Q(1n,10n));return c.certified&&c.volumeUniformLatticeGapCertified&&c.mix.certified&&verifyStrong(Q(1n,10n),null,c)&&[0,1,2,8,1024].every(k=>groupEnvelope(c,k).certified)});
 T("strong region reaches Stage 09 certified endpoint",()=>strongCertificate(Q(1511n,10000n)).certified&&!strongCertificate(Q(189n,1250n)).certified);
 T("specified insufficient overlap fails honestly",()=>!strongCertificate(Q(1n,10n),4n).certified);
 T("near critical large scales symbolic",()=>{const c=strongCertificate(Q(1511n,10000n)),g=groupEnvelope(c,1024);return c.mix.w0>4n&&c.dimensionlessGapLower===null&&g.maximalCorrelationUpper===null&&g.certified});
 T("tampering with conditional and strong witness rejected",()=>{const c=temporalCriterion(Q(1n),Q(1n),Q(1n));c.volumeUniformLatticeGapCertified=true;if(verifyTemporal(Q(1n),Q(1n),Q(1n),Q(1n),c))return false;const a=strongCertificate(Q(1n,10n));a.dimensionlessGapDyadicExponent=0n;return !verifyStrong(Q(1n,10n),null,a)});
 T("invalid input checks",()=>[()=>temporalCriterion(Q(0n),Q(1n),Q(1n)),()=>twoProjection(Q(1n)),()=>crossOdds([[Q(0n)]]),()=>splitSpec(64n,64n,4n,0n),()=>splitSpec(96n,64n,4n,4n),()=>hierarchy(Q(1n),4n,Q(1n,4n)),()=>scale(4n,1025,0),()=>mixingBudget(Q(1n),Q(1n),4n),()=>strongCertificate(Q(1n,10n),1n)].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

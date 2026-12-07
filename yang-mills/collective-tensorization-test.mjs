import { Q, add, sub, mul, div, cmp, pow, neg, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import { rat, positive, nonnegative, integer, precision, sqrtLo, sqrtHi, pairBudget, tensorization, verifyTensorization, physicalCertificate, verifyPhysical, endpointWitness, geometryAudit, sum, eye, mm, plus, minus, times, weighted, binaryCorrelationSquared, finiteAudit, binaryChain, heatBathObstruction } from "./collective-tensorization.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0;
 T("rational sqrt12 enclosure",()=>{const p=pairBudget(Q(1n));return cmp(pow(p.sqrt12Lower,2),Q(12n))<=0&&cmp(p.sqrt12Lower,Q(3464n,1000n))>0&&eq(p.ambientScoreCovarianceUpper,Q(1n,4n))});
 T("zero interaction and repeated incidences",()=>{const p=pairBudget(Q(1n,10n),2n);return eq(pairBudget(Q(0n),99n).conditionalMaximalCorrelationUpper,Q(0n))&&eq(p.lipschitzContractionUpper,mul(Q(2n),pairBudget(Q(1n,10n)).lipschitzContractionUpper))});
 T("large pair budget capped at one",()=>eq(pairBudget(Q(10n)).conditionalMaximalCorrelationUpper,Q(1n)));
 T("actual tensorization at beta zero",()=>{const c=tensorization(Q(0n));return c.certified&&eq(c.approxTensorizationUpper,Q(1n))&&eq(c.diffusionPoincareUpper,Q(1n,3n))&&eq(c.linearScoreCovarianceUpper,Q(1n,4n))});
 T("new strong coupling endpoint strict",()=>{const c=endpointWitness();return eq(c.provedGridPoint,Q(2474n,10000n))&&eq(c.nextGridPoint,Q(2475n,10000n))&&c.proved.certified&&!c.notCertified.certified});
 T("new interval extends prior witness",()=>physicalCertificate(Q(1n,5n)).certified&&physicalCertificate(Q(6n,25n)).certified);
 T("unfixed four-dimensional measure different incidence threshold",()=>{const a=tensorization(Q(19n,100n),"wilson4d"),b=tensorization(Q(1n,5n),"wilson4d");return a.certified&&!b.certified&&a.degree===18n});
 T("one fixed spatial slice extends to beta sqrt12/12",()=>tensorization(Q(7n,25n),"spatial").certified&&!tensorization(Q(3n,10n),"spatial").certified);
 T("physical susceptibility formula exact",()=>{const c=physicalCertificate(Q(1n,5n),Q(1n,2n)),x=c.tensorization.pair.lipschitzContractionUpper;return eq(c.excitedRatioUpper,div(x,sub(Q(1n),mul(Q(13n),x))))&&eq(c.physicalGapRationalLower,mul(Q(2n),c.dimensionlessGapRationalLower))&&verifyPhysical(Q(1n,5n),Q(1n,2n),c)});
 T("physical ratio improves as beta decreases",()=>cmp(physicalCertificate(Q(1n,10n)).excitedRatioUpper,physicalCertificate(Q(1n,5n)).excitedRatioUpper)<0);
 T("failure outside actual sufficient interval",()=>!physicalCertificate(Q(1n,4n)).certified&&!physicalCertificate(Q(1000n)).volumeUniformLatticeGapCertified);
 T("cyclic auxiliary incidence at even odd and extent two",()=>[[2,2,2],[3,4,5],[4,4,4]].every(shape=>{const c=geometryAudit(shape,"auxiliary",3);return c.verified&&c.maximumRow===14&&c.minimumRow===14}));
 T("open fixed-start auxiliary incidence upper",()=>{const a=geometryAudit([2,3,4],"auxiliary",1,true),b=geometryAudit([2,3,4],"auxiliary",4,true);return a.maximumRow===12&&b.minimumRow===13&&b.maximumRow===14});
 T("full periodic four-dimensional graph exact rows",()=>[[2,2,2,2],[3,3,4,4]].every(s=>{const c=geometryAudit(s,"wilson4d");return c.maximumRow===18&&c.minimumRow===18&&c.maximumIncidences===6}));
 T("independent product exact binary factorization",()=>{const c=finiteAudit([Q(1n),Q(2n),Q(3n),Q(6n)]);return c.gapVerified&&eq(c.alpha,Q(0n))&&eq(c.tensorizationUpper,Q(1n))});
 T("sharp two-variable correlation and gap",()=>{const c=heatBathObstruction(Q(3n));return eq(c.correlation,Q(1n,2n))&&eq(c.bound,Q(1n,2n))&&c.audit.gapVerified});
 T("three-variable conditional independent nonneighbors",()=>{const c=binaryChain(3,Q(2n));return eq(c.corr[0][2],Q(0n))&&cmp(c.corr[0][1],Q(1n,3n))<=0&&c.corr[0][1][0]>0n&&cmp(c.alpha,Q(2n,3n))<=0&&c.gapVerified&&c.pairChecks.every(x=>x.verified)});
 T("nonuniform asymmetric positive binary law",()=>{const c=finiteAudit([1n,2n,3n,5n,2n,3n,4n,7n].map(n=>Q(n)));return c.certified&&c.bochnerVerified&&c.gapVerified});
 T("row failure no invented positive lower",()=>{const c=binaryChain(4,Q(100n));return !c.certified&&eq(c.gapLower,Q(0n))&&c.tensorizationUpper===null&&c.gapVerified});
 T("tampering with actual and continuum flags rejected",()=>{const c=physicalCertificate(Q(1n,5n));c.continuumCertified=true;if(verifyPhysical(Q(1n,5n),Q(1n),c))return false;const t=tensorization(Q(1n,5n));t.approxTensorizationUpper=Q(1n);return !verifyTensorization(Q(1n,5n),"auxiliary",t)});
 T("no false claim of weak-coupling extension",()=>{const c=physicalCertificate(Q(2474n,10000n));return c.volumeUniformLatticeGapCertified&&!c.weakCouplingGapCertified&&c.physicalGapRationalLower[0]>0n});
 T("invalid inputs rejected",()=>[()=>pairBudget(Q(-1n)),()=>pairBudget(Q(1n),-1n),()=>pairBudget(Q(1n),1n,8),()=>tensorization(Q(1n),"bad"),()=>physicalCertificate(Q(0n)),()=>physicalCertificate(Q(1n),Q(0n)),()=>geometryAudit([2,2,2],"auxiliary",2),()=>geometryAudit([1,2,2]),()=>finiteAudit([Q(0n),Q(1n),Q(1n),Q(1n)])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

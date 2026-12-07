import {Q,add,sub,mul,div,cmp,pow,neg,min,max,isqrt,serialize} from "./two-plaquettes.mjs";
import {lattice,plaquetteEdges} from "./lattice.mjs";
import { rat, nonnegative, positive, sqrtLo, vacuumCertificate, verifyVacuum, catalan, seriesBudget, verifySeries, blockingBudget, verifyBlocking, geometry, sectorAudit, lowDegreeAudit, skeletonAudit, sum, unitQuaternion, qmul, qconj, basisQuat, faceTrace, popcount, secondOrderPair, diagnosticField, plaquetteDiagnostic } from "./vacuum-renormalization.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0;
 T("free vacuum and lower",()=>{const c=vacuumCertificate(Q(2n),Q(0n));return c.certified&&eq(c.rhoUpper,Q(0n))&&eq(c.hamiltonianGapLower,Q(1n,2n))&&verifyVacuum(Q(2n),Q(0n),c)});
 T("strict radius and improvement over Stage44",()=>vacuumCertificate(Q(1n),Q(23n,1000n)).certified&&!vacuumCertificate(Q(1n),Q(3n,128n)).certified&&cmp(Q(3n,128n),Q(3n,224n))>0);
 T("rational fixed-point majorant",()=>{const c=vacuumCertificate(Q(1n),Q(9n,512n));return eq(c.rhoUpper,Q(1n,2n))&&eq(c.hamiltonianGapLower,Q(1n,2n))&&eq(add(c.sourceNormUpper,mul(Q(1n,2n),pow(c.rhoUpper,2))),c.rhoUpper)});
 T("rounding conservative for arbitrary t",()=>{const c=vacuumCertificate(Q(1n),Q(1n,100n));return cmp(pow(c.hamiltonianGapLower,2),sub(Q(1n),c.seriesRatioUpper))<=0&&cmp(add(c.sourceNormUpper,mul(Q(1n,2n),pow(c.rhoUpper,2))),c.rhoUpper)<=0});
 T("scaling at same dimensionless coupling",()=>{const a=vacuumCertificate(Q(1n),Q(1n,100n)),b=vacuumCertificate(Q(2n),Q(1n,200n));return eq(a.rhoUpper,b.rhoUpper)&&eq(a.hamiltonianGapLower,mul(Q(2n),b.hamiltonianGapLower))});
 T("Catalan recurrence exact",()=>[1n,1n,2n,5n,14n,42n,132n].every((v,i)=>catalan(i)===v));
 T("series coefficients and tail",()=>{const c=seriesBudget(Q(1n),Q(1n,100n),4);return eq(c.terms[0],Q(16n,75n))&&eq(c.terms[1],mul(Q(1n,2n),pow(c.terms[0],2)))&&cmp(c.remainderNormUpper,Q(1n,10n))<0&&verifySeries(Q(1n),Q(1n,100n),c)});
 T("tail decreases with order",()=>cmp(seriesBudget(Q(1n),Q(1n,100n),20).remainderNormUpper,seriesBudget(Q(1n),Q(1n,100n),10).remainderNormUpper)<0);
 T("zero coupling tail zero",()=>eq(seriesBudget(Q(1n),Q(0n),0).remainderNormUpper,Q(0n)));
 T("large physical scale symbolic exact",()=>vacuumCertificate(Q(10n**20n),Q(1n,100n*10n**20n)).certified);
 T("fiber threshold strict",()=>{const c=blockingBudget(Q(1n),Q(1n,100n));return c.certified&&c.discardedDirichletEnergyLower[0]>0n&&!blockingBudget(Q(1n),Q(9n,512n)).certified&&verifyBlocking(Q(1n),Q(1n,100n),c)});
 T("coarse Hessian threshold",()=>{const a=blockingBudget(Q(1n),Q(1n,200n)),b=blockingBudget(Q(1n),Q(21n,2048n));return a.strictHessianUpperContraction&&!b.strictHessianUpperContraction&&eq(b.retainedMarginalHessianUpper,Q(1n,4n))});
 T("coarse free kinetic multiplier",()=>{const c=blockingBudget(Q(1n),Q(0n));return eq(c.retainedMarginalHessianUpper,Q(0n))&&eq(c.coarseKineticMultiplier,Q(2n))&&eq(c.discardedDirichletEnergyLower,Q(1n,2n))});
 T("two-edge winding physical but center odd",()=>{const c=sectorAudit([2,2,2],[[0,1],[3,1]]);return c.singletsPossible&&!c.centerEven});
 T("three-edge winding physical but center odd",()=>{const c=sectorAudit([3,3,3],[[0,1],[3,1],[6,1]]);return c.singletsPossible&&!c.centerEven});
 T("fundamental plaquette allowed",()=>{const L=lattice([2,2,2]),c=sectorAudit(L.shape,plaquetteEdges(L,0,0,1).map(e=>[e,1]));return c.allowed&&c.total===4});
 T("exhaustive degree <=3 on small tori",()=>[ [2,2,2],[3,2,2] ].every(s=>{const c=lowDegreeAudit(s);return c.verified&&c.physical[2]>0&&c.allowed.every(v=>v===0)}));
 T("coarse skeleton order suppression",()=>{const c=skeletonAudit([8,8,8]),d=skeletonAudit([4,4,4]);return c.maxSkeletonLinksPerPlaquette===2&&c.firstPossibleNonconstantTaylorOrder===4&&d.firstPossibleNonconstantTaylorOrder===2});
 T("self plaquette F2 exact",()=>{const c=plaquetteDiagnostic("self");return c.verified&&eq(c.meanProduct,Q(1n,4n))&&eq(c.secondOrderContribution,mul(Q(-1n,288n),sub(c.product,Q(1n,4n))))});
 T("adjacent pair and both electric sectors",()=>{const c=plaquetteDiagnostic("adjacent");return c.verified&&c.shared===1&&c.components[0].casimir===18n&&c.components[1].casimir===26n&&eq(c.components[0].factor,Q(1n,216n))&&eq(c.components[1].factor,Q(-1n,936n))});
 T("disjoint pair gives zero nonlinear contribution",()=>{const c=plaquetteDiagnostic("disjoint");return c.verified&&c.shared===0&&eq(c.secondOrderContribution,Q(0n))});
 T("forged flags rejected",()=>{const c=vacuumCertificate(Q(1n),Q(1n,100n));c.fullSpacetimeContinuumCertified=true;return !verifyVacuum(Q(1n),Q(1n,100n),c)});
 T("invalid inputs rejected",()=>[()=>vacuumCertificate(Q(0n),Q(1n)),()=>vacuumCertificate(Q(1n),Q(-1n)),()=>seriesBudget(Q(1n),Q(0n),513),()=>sectorAudit([2,2,2],[[0,1],[0,2]]),()=>skeletonAudit([5,4,4]),()=>plaquetteDiagnostic("bad")].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

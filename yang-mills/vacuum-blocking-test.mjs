import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {basisQuat} from "./vacuum-renormalization.mjs";
import {parameters} from "./rg-contraction.mjs";
import { rational, nonnegative, positive, integer, ceilDiv, sum, weightedVacuum, verifyWeighted, tileWeights, coarseBudget, verifyCoarse, iteration, verifyIteration, compressedGap, nestedGeometry, freeObstruction, tileDisk } from "./vacuum-blocking.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,R=Q(765n,134217728n);
 T("weighted vacuum source and bilinear constants",()=>{const c=weightedVacuum(R);return eq(c.sourceNormUpper,Q(255n,8192n))&&eq(c.bilinearConstant,Q(1n,8n))&&eq(c.weightedFourierNormUpper,Q(1n,32n))&&eq(c.interactionNormUpper,Q(1n,64n))&&verifyWeighted(R,c)});
 T("strict weighted series disk and entrance distinction",()=>!weightedVacuum(Q(3n,8192n)).certified&&weightedVacuum(mul(Q(2n),R)).certified&&!weightedVacuum(mul(Q(2n),R)).rgEntranceCertified);
 T("free input exactly zero",()=>eq(weightedVacuum(Q(0n)).interactionNormUpper,Q(0n))&&eq(coarseBudget(Q(0n)).firstCoarseNormUpper,Q(0n)));
 T("fourth order singleton and pair electric denominators",()=>{const r=tileWeights().rows;return r[1].casimir===12&&eq(r[1].weight,Q(1n,6n))&&r[3].casimir===18&&eq(r[3].weight,Q(1n,27n))&&r[9].casimir===24&&eq(r[9].weight,Q(1n,36n))});
 T("three and four tile coefficients",()=>{const r=tileWeights().rows;return r[7].casimir===24&&eq(r[7].weight,Q(11n,1296n))&&r[15].casimir===24&&eq(r[15].weight,Q(11n,3888n))});
 T("all sixteen allocations exact",()=>{const c=tileWeights();return eq(c.allocationSum,Q(35n,1458n))&&eq(c.logDensityPlaquetteCoefficient,Q(35n,93312n))&&eq(c.coarseLogVacuumCoefficient,Q(35n,186624n))});
 T("disk integration identity boundary identity",()=>{const d=tileDisk(Array(8).fill(basisQuat(0)));return d.verified&&eq(d.integral,Q(1n,64n))&&d.quadraticHaarSamples===256});
 T("disk integration with negative boundary trace",()=>{const b=Array(8).fill(basisQuat(0));b[0]=[Q(-1n),Q(0n),Q(0n),Q(0n)];return eq(tileDisk(b).integral,Q(-1n,64n))});
 T("disk contraction with noncommuting rational quaternions",()=>{const b=Array.from({length:8},(_,i)=>[Q(1n,2n),Q(i%2?-1n:1n,2n),Q(i%3?-1n:1n,2n),Q(1n,2n)]);return tileDisk(b).verified});
 T("first blocking analytic order-four bound",()=>{const c=coarseBudget(div(R,Q(2n)));return c.certified&&eq(c.firstCoarseNormUpper,div(c.complexBoundaryNormUpper,Q(16n)))&&verifyCoarse(div(R,Q(2n)),c)});
 T("uniform fifth-order remainder",()=>{const c=coarseBudget(div(R,Q(10n)));return cmp(c.centeredRemainderNormUpper,div(c.complexBoundaryNormUpper,Q(10000n)))<0&&c.centeredLeadingInteractionNorm[0]>0n});
 T("boundary remainder finite without division by zero",()=>{const c=coarseBudget(R);return c.certified&&eq(c.firstCoarseNormUpper,c.complexBoundaryNormUpper)&&c.centeredRemainderNormUpper[0]>0n});
 T("invalid entrance not extrapolated",()=>!coarseBudget(mul(Q(2n),R)).certified);
 T("actual repeated canonical norm contraction",()=>{const t=div(R,Q(2n)),c=iteration(t,[64,64,64],4);return c.certified&&eq(c.finalNormUpper,mul(coarseBudget(t).firstCoarseNormUpper,pow(parameters().contraction,2)))&&verifyIteration(t,c)});
 T("first truncation order suppression",()=>{const t=div(R,Q(2n)),c=iteration(t,[64],1);return cmp(c.steps[0].discardedNormUpper,mul(c.certificate.complexBoundaryNormUpper,pow(Q(1n,2n),16)))<=0});
 T("cutoff eight kills approximation and error stays controlled",()=>{const c=iteration(div(R,Q(2n)),[8,32,32],1);return c.steps.every(s=>eq(s.approximateNormUpper,Q(0n)))&&eq(c.finalNormUpper,c.finalErrorUpper)});
 T("free iteration exactly Haar",()=>{const c=iteration(Q(0n),[8,16,32]);return eq(c.finalErrorUpper,Q(0n))&&eq(c.finalMarginalTVUpper,Q(0n))});
 T("compressed gap at Haar and nested scale",()=>{const c=compressedGap(Q(2n),8n,Q(0n));return eq(c.compressedGapLower,Q(6n))&&eq(c.coarsePoincareUpper,Q(1n,3n))});
 T("coarse density norm yields positive Poincare",()=>{const c=compressedGap(Q(1n),2n,Q(1n,64n));return c.certified&&eq(c.conditionalPairRowUpper,Q(1n,1024n))&&cmp(c.compressedGapLower,Q(29n,10n))>0});
 T("free discarded plaquette prevents spectral equivalence",()=>{const c=freeObstruction(Q(1n),8n);return eq(c.finePhysicalGap,Q(6n))&&eq(c.compressedPhysicalGap,Q(48n))&&eq(c.discardedPlaquetteEnergy,c.finePhysicalGap)&&!c.compressionIsSpectrallyEquivalent});
 T("nested symbolic geometry",()=>{const c=nestedGeometry([5n,6n,7n],64);return c.blockFactor===1n<<64n&&c.fineShape[2]===7n*(1n<<64n)});
 T("tampering rejected",()=>{const c=coarseBudget(R);c.fullHamiltonianRGCertified=true;if(verifyCoarse(R,c))return false;const r=iteration(R,[16]);r.steps[0].errorUpper=Q(0n);return !verifyIteration(R,r)});
 T("invalid input rejected",()=>[()=>weightedVacuum(Q(-1n)),()=>weightedVacuum(Q(0n),8),()=>iteration(R,[]),()=>iteration(R,[4097]),()=>compressedGap(Q(0n),1n,Q(0n)),()=>nestedGeometry([4n,5n,5n],1),()=>freeObstruction(Q(1n),1n),()=>tileDisk([])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

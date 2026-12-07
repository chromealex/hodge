import { Q, add, sub, mul, div, cmp, pow, min, max, serialize } from "./two-plaquettes.mjs";
import { rational, positive, nonnegative, ratio, integer, precision, spatialRow, exactAlpha, bridgePower, doubling, spatialCertificate, verifySpatial, remoteInfluence, ratioFromInfluence, skeletonCertificate, verifySkeleton, orbitWasserstein, verifyWasserstein, tridiagonal, spatialAudit, binaryBridgeWasserstein, ladderAmplification, ladderAudit } from "./local-physical-mixing.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,x=Q(1n,20n);
 T("unweighted row recovers Stage 27",()=>{const c=spatialRow(x);return eq(c.spatial,Q(3n,5n))&&eq(c.initialBridgeInfluence,Q(1n,4n))});
 T("weighted spatial polynomial exact",()=>{const c=spatialRow(Q(1n,100n),Q(2n));return eq(c.spatialIncidencePolynomial,Q(26n))&&eq(c.total,Q(7n,25n))&&eq(c.initialBridgeInfluence,Q(1n,37n))});
 T("incidence histogram including periodic seams",()=>[[4,4,4],[4,5,6],[7,4,4]].every(s=>{const c=spatialAudit(s,Q(3n,2n));return c.histogramsMatch&&c.weightedRowsMatch&&eq(c.expectedWeightedRow,Q(37n,2n))}));
 T("exact Chebyshev and doubling formula",()=>{const a=Q(1n,2n),b=exactAlpha(a,2n);return eq(b,Q(1n,7n))&&eq(b,doubling(a))&&eq(exactAlpha(a,4n),doubling(b))&&eq(exactAlpha(a,3n),Q(1n,26n))});
 T("independent tridiagonal solves match scalar envelope",()=>[Q(1n,4n),Q(9n,10n)].every(a=>[1,2,3,7,16].every(B=>{const c=tridiagonal(a,B);return c.verified&&eq(c.midpoint,exactAlpha(a,BigInt(B)))})));
 T("one boundary equals half the midpoint response",()=>{const a=Q(3n,4n),B=5,c=tridiagonal(a,B,Q(1n),Q(0n));return c.verified&&eq(c.midpoint,div(exactAlpha(a,BigInt(B)),Q(2n)))});
 T("exact scalar envelope strictly decreases",()=>{const a=Q(9n,10n);return [1,2,3,4,5].every(j=>cmp(exactAlpha(a,BigInt(j+1)),exactAlpha(a,BigInt(j)))<0)});
 T("zero influence stays zero at symbolic time power",()=>eq(bridgePower(Q(0n),10n**100n).bridgeInfluenceUpper,Q(0n)));
 T("symbolic power guarded and outward rounding",()=>{const a=bridgePower(Q(1n,2n),10n**100n,64);return !a.exactScalarMajorant&&a.exponentialEnvelopeDyadicExponent===1n-10n**100n/2n&&eq(a.bridgeInfluenceUpper,Q(1n,1n<<64n))});
 T("finite larger power envelope valid",()=>{const a=Q(1n,2n),c=bridgePower(a,257n,128);return !c.exactScalarMajorant&&eq(c.bridgeInfluenceUpper,Q(1n,1n<<127n))&&cmp(c.bridgeInfluenceUpper,a)<0});
 T("weighted failure separated from unweighted physical success",()=>{const c=skeletonCertificate(Q(3n,20n),2n,Q(1n),Q(2n));return c.certified&&!c.weighted.certified&&c.unweighted.certified&&c.volumeUniformLatticeGapCertified});
 T("known strong-coupling endpoint and weak-coupling refusal",()=>skeletonCertificate(Q(1511n,10000n),2n).certified&&!skeletonCertificate(Q(189n,1250n),2n).certified&&!skeletonCertificate(Q(10n),2n).certified);
 T("actual decimated bridge witness and spatial localization",()=>{const b=Q(1n,10n),w=Q(5n,4n),c=spatialCertificate(b,4n,w),r=remoteInfluence(c,3n,true);return c.certified&&verifySpatial(b,4n,w,c)&&eq(r.mismatchProbabilityUpper,mul(c.power.oneSideInfluenceUpper,Q(64n,125n)))});
 T("spatial distance symbolic without huge power",()=>remoteInfluence(spatialCertificate(Q(1n,100n),4n,Q(2n)),10n**30n).mismatchProbabilityUpper===null);
 T("skeleton exact time and ratio bounds",()=>{const b=Q(1n,10n),a=Q(1n,16n),w=Q(5n,4n),c=skeletonCertificate(b,8n,a,w);return c.certified&&eq(c.physicalTimeStep,Q(1n,2n))&&cmp(c.coarse.excitedRatioUpper,Q(1n))<0&&cmp(c.physicalGapRationalLower,c.fine.physicalGapRationalLower)>=0&&verifySkeleton(b,8n,a,w,c)});
 T("conditional metric criterion yields exact half ratio",()=>{const c=orbitWasserstein(Q(2n,5n),Q(2n,5n),Q(2n));return c.certified&&c.conditional&&!c.volumeUniformLatticeGapCertified&&eq(c.sliceConstantUpper,Q(5n))&&eq(c.excitedRatioUpper,Q(1n,2n))&&eq(c.physicalGapRationalLower,Q(1n,4n))&&verifyWasserstein(Q(2n,5n),Q(2n,5n),Q(2n),c)});
 T("metric influence failure and zero case",()=>!orbitWasserstein(Q(1n,2n),Q(1n,2n)).certified&&eq(orbitWasserstein(Q(0n),Q(0n)).excitedRatioUpper,Q(0n)));
 T("binary metric response sharp with one changed bit",()=>{const c=binaryBridgeWasserstein(Q(1n,2n),[1,-1,1],[1,1,-1],[-1,-1,1],[1,1,-1]);return eq(c.exactWasserstein,Q(2n,5n))&&eq(c.exactWasserstein,c.upper)});
 T("binary opposite changes cancel",()=>{const c=binaryBridgeWasserstein(Q(1n,2n),[1,-1],[-1,1],[-1,-1],[1,1]);return eq(c.exactWasserstein,Q(0n))&&eq(c.upper,Q(4n,5n))});
 T("tree coordinate amplification on a bounded-degree ladder",()=>[2,3,4,5,6].every(n=>{const c=ladderAudit(n);return c.verified&&BigInt(c.changedNonTreeLinks.length)===ladderAmplification(BigInt(n)).changedTreeGaugeHolonomies}));
 T("symbolic ladder obstruction grows with graph",()=>ladderAmplification(10n**40n).changedTreeGaugeHolonomies===10n**40n-1n);
 T("tampered flags and bounds rejected",()=>{const c=orbitWasserstein(Q(1n,4n),Q(1n,4n));c.volumeUniformLatticeGapCertified=true;if(verifyWasserstein(Q(1n,4n),Q(1n,4n),Q(1n),c))return false;const b=skeletonCertificate(Q(1n,10n),2n);b.coarse.excitedRatioUpper=Q(0n);return !verifySkeleton(Q(1n,10n),2n,Q(1n),Q(1n),b)});
 T("invalid inputs rejected",()=>[()=>spatialRow(x,Q(1n,2n)),()=>exactAlpha(Q(1n),1n),()=>exactAlpha(x,257n),()=>bridgePower(x,0n),()=>remoteInfluence(spatialCertificate(Q(10n),1n),1n),()=>skeletonCertificate(Q(1n),1n,Q(0n)),()=>orbitWasserstein(Q(-1n),Q(0n)),()=>spatialAudit([3,4,4]),()=>ladderAudit(7)].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

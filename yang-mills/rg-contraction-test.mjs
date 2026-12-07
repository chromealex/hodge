import { Q, add, sub, mul, div, cmp, pow, min, serialize } from "./two-plaquettes.mjs";
import { shift, plaquetteEdges, plaquette, field, rng, qMul, qConj } from "./lattice.mjs";
import { geometry, patch, conditionalHaar, pathProduct } from "./blocking.mjs";
import { nonnegative, parameters, normBudget, wilsonNorm, certificate, verify, tailBound, marginalError, schedule, verifySchedule, connectedSets, clusterSupport } from "./rg-contraction.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,P=parameters();
 t("contraction constants exact",()=>eq(P.contraction,Q(512n,6561n))&&eq(P.lipschitz,Q(1024n,6561n))&&cmp(P.lipschitz,Q(1n))<0);
 t("strict KP at entire complex ball boundary",()=>{const c=certificate(P.radius);return c.certified&&eq(c.treeRatio,Q(384n,403n))&&eq(c.polymerKPPerFineSupport,Q(1n,16n))&&verify(P.radius,c)});
 t("small ball for stability and rejection outside complex ball",()=>certificate(P.stableRadius).stableLipschitzAvailable&&!certificate(P.radius).stableLipschitzAvailable&&!certificate(Q(1n,31n)).certified);
 t("Wilson norm normalization and sufficient radii",()=>eq(wilsonNorm(Q(1n,49152n)),P.radius)&&eq(wilsonNorm(Q(1n,98304n)),P.stableRadius));
 t("norm sums local weights with shared supports",()=>{const c=normBudget([{support:["a","b"],supNorm:Q(1n,100n)},{support:["a"],supNorm:Q(1n,100n)},{support:["b","a"],supNorm:Q(1n,200n)}]);return eq(c.normUpper,Q(7n,25n))&&eq(c.rows[1][1],Q(6n,25n))});
 t("empty interaction list stays Haar",()=>{const c=schedule(Q(0n),[8,16,32],5);return eq(normBudget([]).normUpper,Q(0n))&&c.certified&&eq(c.finalNormErrorUpper,Q(0n))});
 t("truncation below structural floor removes all nonconstant terms",()=>{const a=tailBound(P.stableRadius,0),b=tailBound(P.stableRadius,8);return eq(a.discardedNormUpper,b.discardedNormUpper)&&eq(a.retainedNormUpper,Q(0n))&&eq(b.retainedNormUpper,Q(0n))});
 t("tail decay in weighted support count",()=>{const a=tailBound(P.stableRadius,20),b=tailBound(P.stableRadius,21);return eq(b.discardedNormUpper,mul(P.gain,a.discardedNormUpper))&&eq(b.retainedNormUpper,mul(P.contraction,P.stableRadius))});
 t("reference marginal comparison exact",()=>{const x=marginalError(Q(1n,64n),Q(1n,64n),4);return eq(x.alpha,Q(1n,1024n))&&eq(x.eta,Q(1n,512n))&&eq(x.oneLinkTVUpper,Q(2n,1023n))&&eq(x.marginalTVUpper,Q(8n,1023n))});
 t("genuine iterative recurrence and replay",()=>{const rho=wilsonNorm(Q(1n,100000n)),c=schedule(rho,[12,16,20,24],4);return c.certified&&!c.requiresAdditionalStepCertificates&&verifySchedule(rho,c)&&c.steps.every((s,i)=>eq(s.exactNormUpper,mul(rho,pow(P.contraction,i+1)))&&eq(s.recurrenceUpper,add(mul(P.lipschitz,i===0?Q(0n):c.steps[i-1].normErrorUpper),s.tail.discardedNormUpper))&&cmp(s.approxNormUpper,P.stableRadius)<=0)});
 t("fixed cutoff errors decay on contracting ball",()=>{const c=schedule(P.stableRadius,[12,12,12,12,12,12],1);return c.steps.slice(1).every((s,i)=>cmp(s.normErrorUpper,c.steps[i].normErrorUpper)<0)});
 t("zero approximate action stays zero after full truncation",()=>{const c=schedule(P.stableRadius,[8,40,40],1);return c.steps.every(s=>eq(s.approxNormUpper,Q(0n)))&&c.steps.slice(1).every(s=>eq(s.tail.discardedNormUpper,Q(0n)))});
 t("fail honestly outside stability ball",()=>!schedule(P.radius,[12],4).certified&&!schedule(wilsonNorm(Q(1n,1000n)),[12],4).certified);
 const G=geometry([5,5,5,5],2),coarseLoop=plaquetteEdges(G.coarse,G.coarse.sites-1,0,1),fineLoop=coarseLoop.flatMap(e=>G.paths[e]),faces=patch(G,G.coarse.sites-1,0,1).map(([x,mu,nu])=>plaquetteEdges(G.fine,x,mu,nu));
 t("complete coarse loop linear interaction saturates eight-support floor",()=>{const a=clusterSupport(G,[[fineLoop]]);return a.nonconstantCandidate&&a.fineSupportOccurrences===8&&a.coarseSupport.length===4});
 t("incomplete path forces forest support",()=>{const a=clusterSupport(G,[[fineLoop.slice(1)]]);return a.connected&&a.constantByForest&&a.coarseSupport.length===3});
 t("four tiled plaquettes in one connected polymer",()=>{const a=clusterSupport(G,[faces]);return a.nonconstantCandidate&&a.fineSupportOccurrences===16&&a.coarseSupport.length===4});
 t("cannot complete a path across distinct polymers",()=>{const a=clusterSupport(G,faces.map(f=>[f]));return a.connected&&a.constantByForest&&a.coarseSupport.length===0});
 t("repeated polymers count multiplicity",()=>{const a=clusterSupport(G,[[fineLoop],[fineLoop]]);return a.nonconstantCandidate&&a.fineSupportOccurrences===16&&a.coarseSupport.length===4});
 t("disconnected factors and disconnected Mayer cluster detected",()=>{const a=clusterSupport(G,[[[fineLoop[0]],[fineLoop[4]]]]),b=clusterSupport(G,[[[fineLoop[0]]],[[fineLoop[4]]]]);return a.zeroMayerCandidate&&b.zeroMayerCandidate});
 t("exact full-path loop interaction unchanged as function of blocked loop",()=>{const r=rng(90),V=field(G.coarse,r),U=conditionalHaar(G,V,r),p=coarseLoop.map(e=>pathProduct(U,G.paths[e])),s=qMul(qMul(qMul(p[0],p[1]),qConj(p[2])),qConj(p[3]))[0],v=plaquette(G.coarse,V,G.coarse.sites-1,0,1)[0];return Math.abs(s-v)<1e-10&&eq(div(pow(P.R,4),pow(P.R,8)),Q(1n,256n))});
 t("tampered witness refused",()=>{const c=schedule(P.stableRadius,[12,16],3);c.steps[1].normErrorUpper=Q(0n);return !verifySchedule(P.stableRadius,c)});
 t("invalid inputs rejected",()=>[()=>certificate(Q(-1n)),()=>tailBound(P.radius,4097),()=>normBudget([{support:["a","a"],supNorm:Q(1n)}]),()=>schedule(P.radius,[]),()=>marginalError(Q(1n),Q(1n),1),()=>clusterSupport(G,[[fineLoop,fineLoop]]),()=>clusterSupport(G,[[[-1]]])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

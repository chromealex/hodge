import {Q,add,sub,mul,div,cmp,pow,serialize} from "./two-plaquettes.mjs";
import {face,edges,clusterCertificate} from "./clusters.mjs";
import { ceilPositive, markedCertificate, verify, correlationTail, mod, validTorus, canonicalFace, slabAudit, temporalCutAudit, tubeFaces } from "./marked-clusters.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000000n/a[1])/1e12;
 t("two-source KP certificate exact",()=>{const c=markedCertificate(1n,160n);return c.certified&&c.physicalGapCertified&&verify(1n,160n,c)&&eq(c.transferRatioUpper,Q(256n,625n))&&eq(c.dimensionlessGapLower,Q(4n,5n))});
 t("strict marked budgets",()=>{const c=markedCertificate(1n,160n);return cmp(c.faceKPUpper,c.ordinary.a)<0&&cmp(c.sourceKPUpper,Q(c.sourceBudgetA))<0&&eq(c.markedSumUpper,mul(Q(3n,4n),c.eta))});
 t("amplitude and prefactor exact reciprocal square",()=>{const c=markedCertificate(1n,200n),a=c.sourceAmplitude,P=c.correlationPrefactor;return eq(mul(mul(a.mantissa,a.mantissa),P.mantissa),Q(c.sourceBudgetA))&&P.dyadicNumeratorExponent===2n*a.dyadicDenominatorExponent});
 t("volume-independent transfer rate and volume-dependent source prefactor",()=>{const a=markedCertificate(1n,160n),b=markedCertificate(1n,160n,24,5n,4n,12288,12288);return eq(a.transferRatioUpper,b.transferRatioUpper)&&b.correlationPrefactor.dyadicNumeratorExponent>a.correlationPrefactor.dyadicNumeratorExponent});
 t("correlation tail weight four per step",()=>{const c=markedCertificate(1n,160n),a=correlationTail(c,1),b=correlationTail(c,2);return a.minimumFaceCount===4&&b.minimumFaceCount===8&&eq(b.mantissa,mul(a.mantissa,c.transferRatioUpper))});
 t("ordinary failure not promoted",()=>!markedCertificate(1n,50n).physicalGapCertified);
 t("weight one has no positive rate",()=>!markedCertificate(1n,250n,24,1n,1n).physicalGapCertified);
 t("larger weight at smaller beta",()=>{const c=markedCertificate(1n,10000n,24,60n,1n);return c.certified&&eq(c.transferRatioUpper,Q(1n,12960000n))&&num(c.dimensionlessGapLower)>3.9});
 t("single temporal face forces cancellation",()=>{const a=slabAudit([face([0,0,0,0],0,3)],[4,4,4],16);return !a.noSingletonTemporalLinks&&a.slabs[0].singletonTemporalLinks===2});
 t("one slab minimal cycle",()=>{const a=slabAudit(tubeFaces([0,0,0,0],0,1,1),[4,4,4],16);return a.noSingletonTemporalLinks&&a.cycleLengthBound&&a.temporalFaces===4});
 t("tube reaches exact four n lower count",()=>{for(const n of [1,2,5,8]){const a=temporalCutAudit([tubeFaces([0,0,0,0],0,1,n)],[4,4,4],16,0,n);if(!a.connectedTimeProjection||!a.necessaryTemporalCondition||a.minimumTemporalFaces!==4*n||a.totalTemporalFaces!==4*n)return false}return true});
 t("periodic time and spatial seam",()=>{const a=temporalCutAudit([tubeFaces([3,3,0,14],0,1,4)],[4,4,4],16,14,2);return a.connectedTimeProjection&&a.necessaryTemporalCondition&&a.distance===4&&a.minimumTemporalFaces===16&&a.activeSlabs.join(",")==="0,1,14,15"});
 t("multiple polymer and repeated polymer counts",()=>{const x=tubeFaces([0,0,0,0],0,1,2),y=tubeFaces([0,0,0,2],0,1,2),a=temporalCutAudit([x,y,x],[4,4,4],16,0,4);return a.necessaryTemporalCondition&&a.connectedTimeProjection&&a.minimumTemporalFaces===16&&a.totalTemporalFaces===24});
 t("disconnected time projection refused",()=>{const a=temporalCutAudit([tubeFaces([0,0,0,0],0,1,1),tubeFaces([0,0,0,2],0,1,1)],[4,4,4],16,0,3);return !a.connectedTimeProjection&&a.minimumTemporalFaces===null});
 t("different polymers cannot repair singleton cancellation",()=>{const x=tubeFaces([0,0,0,0],0,1,1),a=temporalCutAudit(x.map(f=>[f]),[4,4,4],16,0,1);return a.connectedTimeProjection&&!a.necessaryTemporalCondition&&a.minimumTemporalFaces===null});
 t("forged continuum and ratio claims rejected",()=>{const c=markedCertificate(1n,160n);c.continuumCertified=true;if(verify(1n,160n,c))return false;c.continuumCertified=false;c.transferRatioUpper=Q(0n);return !verify(1n,160n,c)});
 t("bad inputs and periodic duplicates refused",()=>[()=>markedCertificate(0n,1n),()=>markedCertificate(1n,200n,24,5n,4n,-1,4),()=>slabAudit([face([0,0,0,0],0,3),face([4,0,0,0],0,3)],[4,4,4],16),()=>slabAudit([],[3,4,4],16),()=>correlationTail(markedCertificate(1n,160n),0)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

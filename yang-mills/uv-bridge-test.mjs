import { Q, add, sub, mul, div, cmp, pow, neg, min, max, expUpper, serialize } from "./two-plaquettes.mjs";
import { rational, positive, nonnegative, ceilQ, atanBounds, piBounds, coefficients, logUnit, logBounds, uvCertificate, verifyUV, finiteSpectrumBridge, compressionBridge, powerError, requiredOneStepError, hiddenModeExample } from "./uv-bridge.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=x=>Number(x[0]*1000000000000n/x[1])/1e12;
 t("Machin exact interval and rational classical brackets",()=>{const p=piBounds();return cmp(p[0],Q(333n,106n))>0&&cmp(p[1],Q(355n,113n))<0&&cmp(p[0],p[1])<0});
 t("pi interval tightens",()=>{const a=piBounds(4),b=piBounds(12);return cmp(a[0],b[0])<=0&&cmp(b[1],a[1])<=0});
 t("SU(2) coefficient identities",()=>{const c=coefficients();return eq(c.scalingPower,Q(51n,121n))&&eq(mul(Q(8n),c.b0[0]),c.c0[0])&&eq(mul(Q(32n),c.b1[1]),c.c1[1])&&Math.abs(num(c.c0[0])-11/(3*Math.PI**2))<2e-12&&Math.abs(num(c.c1[0])-17/(3*Math.PI**4))<2e-12});
 t("log exact at unity and signed reciprocity",()=>{const a=logBounds(Q(7n,3n)),b=logBounds(Q(3n,7n));return logBounds(Q(1n)).every(x=>eq(x,Q(0n)))&&eq(a[0],neg(b[1]))&&eq(a[1],neg(b[0]))});
 t("log interval geometric tail",()=>{const a=logBounds(Q(123n,7n),4),b=logBounds(Q(123n,7n),24);return cmp(a[0],b[0])<=0&&cmp(b[1],a[1])<=0&&Math.abs(num(b[0])-Math.log(123/7))<2e-12});
 t("zero trajectory length exact",()=>{const c=uvCertificate(Q(10n),Q(10n),Q(1n));return c.certified&&c.logInverseSpacingRatio.every(x=>eq(x,Q(0n)))&&c.dyadicLevelInterval.every(x=>x===0n)});
 t("conditional flow enclosure and replay",()=>{const c=uvCertificate(Q(10n),Q(100n),Q(1n));return c.certified&&c.conditional&&!c.trajectoryCertified&&!c.physicalGapCertified&&verifyUV(Q(10n),Q(100n),Q(1n),c)&&c.dyadicLevelInterval[0]>300n});
 t("exact two-loop solution lies within conditional enclosure",()=>{const c=uvCertificate(Q(10n),Q(100n),Q(0n)),A=11/(3*Math.PI**2),B=17/(3*Math.PI**4),v=90/A-B/A**2*Math.log((100*A+B)/(10*A+B));return c.certified&&num(c.logInverseSpacingRatio[0])<=v&&v<=num(c.logInverseSpacingRatio[1])+2e-12});
 t("remainder uncertainty grows safely",()=>{const a=uvCertificate(Q(10n),Q(100n),Q(0n)),b=uvCertificate(Q(10n),Q(100n),Q(1n));return cmp(b.error,a.error)>0&&cmp(b.logInverseSpacingRatio[0],a.logInverseSpacingRatio[0])<=0&&cmp(a.logInverseSpacingRatio[1],b.logInverseSpacingRatio[1])<=0});
 t("uncertified derivative lower bound refused",()=>!uvCertificate(Q(1n),Q(10n),Q(1n)).certified);
 t("forged trajectory and continuum flags rejected",()=>{const c=uvCertificate(Q(10n),Q(20n),Q(1n));c.trajectoryCertified=true;if(verifyUV(Q(10n),Q(20n),Q(1n),c))return false;c.trajectoryCertified=false;c.continuumCertified=true;return !verifyUV(Q(10n),Q(20n),Q(1n),c)});
 t("full-space bridge exact rational",()=>{const c=finiteSpectrumBridge(Q(1n,4n),Q(1n,8n),Q(2n));return c.certified&&eq(c.ratioUpper,Q(3n,8n))&&eq(c.physicalGapLower,Q(5n,16n))&&c.requiresFullSpaceOperatorBound&&!c.physicalGapCertified});
 t("positive complement bridge distinguishes hypotheses",()=>{const c=compressionBridge(Q(1n,4n),Q(1n,8n),Q(2n));return c.certified&&c.requiresComplementCompressionBound&&!c.requiresFullSpaceOperatorBound&&eq(c.physicalGapLower,Q(5n,16n))});
 t("insufficient spectral error margin refused",()=>!finiteSpectrumBridge(Q(3n,4n),Q(1n,4n),Q(1n)).certified&&!compressionBridge(Q(1n,4n),Q(1n),Q(1n)).certified);
 t("time blocking amplifies one-step operator errors",()=>eq(powerError(Q(1n,100n),50n),Q(1n,2n))&&eq(powerError(Q(1n,10n),100n),Q(2n))&&eq(requiredOneStepError(100n,Q(1n,4n)),Q(1n,400n)));
 t("hidden excitation defeats spatial compression",()=>{const a=hiddenModeExample(16n),b=hiddenModeExample(128n);return cmp(a.compressedExcitedRatio,Q(1n,100n))<0&&cmp(b.fullExcitedRatio,a.fullExcitedRatio)>0&&cmp(b.physicalGapUpper,a.physicalGapUpper)<0&&!compressionBridge(b.compressedExcitedRatio,b.omittedNorm,Q(1n)).physicalGapCertified});
 t("invalid inputs rejected",()=>[()=>atanBounds(1n),()=>logBounds(Q(0n)),()=>uvCertificate(Q(10n),Q(9n),Q(0n)),()=>uvCertificate(Q(1n),Q(2n),Q(-1n)),()=>finiteSpectrumBridge(Q(2n),Q(0n),Q(1n)),()=>powerError(Q(0n),0n),()=>hiddenModeExample(1n)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

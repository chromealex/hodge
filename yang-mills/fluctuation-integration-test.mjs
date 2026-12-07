import { Q, add, sub, mul, div, cmp, pow, neg, min, max, serialize } from "./two-plaquettes.mjs";
import { geometryCounts,makeGraph,dot,norm,dStar,numeric } from "./gauge-chart.mjs";
import { rational, positive, nonnegative, derivativeCertificate, verifyDerivative, spectrumSplit, certificate, verify, zeroField, fieldDot, maxImag, imaginaryLinks, makeDiagnostic, localPotential, twoModes, combine, curlEnergy, plaquetteIds, twoModeDiagnostic, derivativeDiagnostic } from "./fluctuation-integration.mjs";

function runTests(){
 let passed=0;const T=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,shape=[2n,2n,2n,2n],t=Q(1n,10000n),r=Q(1n,20000n),beta=Q(100000n),mu=Q(5n);
 T("identity chart derivative constants exact",()=>{const c=derivativeCertificate(shape,Q(0n));return c.certified&&eq(c.eta,Q(0n))&&eq(c.bareHessianError,Q(0n))&&eq(c.haarHessianUpper,Q(1n))&&eq(c.fpHessianUpper,Q(73n))&&verifyDerivative(shape,Q(0n),c)});
 T("FP Hessian nonnegative and relative margin",()=>{const c=derivativeCertificate(shape,t);return c.certified&&eq(c.eta,Q(40001n,100000000n))&&eq(c.minusLogFPHessianInterval[0],Q(0n))&&cmp(c.fpHessianUpper,Q(73n))>0});
 T("large chart refused without claiming negative FP",()=>!derivativeCertificate([128n,128n,128n,128n],Q(1n,100n)).certified);
 T("open spectrum split at five",()=>{const c=spectrumSplit(shape,mu);return c.certified&&c.lowDimension===18n&&c.highDimension===33n&&c.ambiguousAssignedLow===0n&&cmp(c.highSpectralLower,mu)>=0&&c.lowDimension+c.highDimension===51n});
 T("uncertain eigenvalue assigned low safely",()=>{const c=spectrumSplit(shape,Q(4n));return c.lowDimension+c.highDimension===51n&&c.ambiguousAssignedLow<=c.lowDimension&&(c.highSpectralLower===null||cmp(c.highSpectralLower,Q(4n))>=0)});
 T("empty high sector recognized",()=>!spectrumSplit(shape,Q(16n)).certified);
 T("anisotropic split exhausts transverse dimension",()=>{const s=[2n,3n,2n,4n],c=spectrumSplit(s,Q(3n));return c.certified&&c.lowDimension+c.highDimension===geometryCounts(s).sliceDimension});
 const c=certificate(shape,beta,t,mu,r,r);
 T("strict high and low convexity certificate",()=>c.certified&&c.strictLowConvexity&&cmp(c.highConvexityLower,Q(0n))>0&&cmp(c.effectiveLowEigenvalueLower,Q(0n))>0&&verify(shape,beta,t,mu,r,r,c));
 T("bare Hessian normalization",()=>eq(c.bareError,Q(2400n))&&eq(c.downwardError,add(c.bareError,c.derivative.haarHessianUpper))&&eq(c.upwardError,add(c.bareError,c.derivative.fpHessianUpper)));
 T("mixed covariance bound and BL",()=>eq(c.brascampLiebCovarianceUpper,div(pow(c.mixedHessianNormUpper,2),c.highConvexityLower))&&eq(c.boundedDomainCovarianceUpper,mul(pow(c.mixedHessianNormUpper,2),pow(r,2)))&&eq(c.covarianceUpper,min(c.brascampLiebCovarianceUpper,c.boundedDomainCovarianceUpper)));
 T("effective Hessian asymmetric errors",()=>eq(c.effectiveHessianErrorInterval[0],neg(add(c.downwardError,c.covarianceUpper)))&&eq(c.effectiveHessianErrorInterval[1],c.upwardError));
 T("high-sector failure is honest",()=>{const a=certificate(shape,Q(1n,100n),t,mu,r,r);return !a.certified&&cmp(a.highConvexityLower,Q(0n))<=0&&!a.physicalGapCertified});
 T("high control need not control infrared",()=>{const s=Array(4).fill(128n),a=certificate(s,Q(1000000000n),t,Q(1n),r,r);return a.certified&&!a.strictLowConvexity&&cmp(a.effectiveLowEigenvalueLower,Q(0n))<0});
 T("relative low and high radii must fit orthogonally",()=>{try{certificate(shape,beta,t,mu,t,t);return false}catch{return true}});
 T("same Hessian budget with smaller high ball improves bounded covariance",()=>{const a=certificate(shape,beta,t,mu,r,div(r,Q(2n)));return eq(a.highConvexityLower,c.highConvexityLower)&&eq(a.boundedDomainCovarianceUpper,div(c.boundedDomainCovarianceUpper,Q(4n)))&&cmp(a.covarianceUpper,c.covarianceUpper)<=0});
 T("forged witness cannot promote to mass theorem",()=>{const a=certificate(shape,beta,t,mu,r,r);a.physicalGapCertified=true;return !verify(shape,beta,t,mu,r,r,a)});
 T("two analytic transverse modes independently checked",()=>{const G=makeGraph([2,2,2,2]),{low,high}=twoModes(G);return Math.abs(fieldDot(G,low,low)-1)<1e-12&&Math.abs(fieldDot(G,high,high)-1)<1e-12&&Math.abs(fieldDot(G,low,high))<1e-12&&norm(dStar(G,low))<1e-12&&norm(dStar(G,high))<1e-12&&Math.abs(curlEnergy(G,low,low)-4)<1e-12&&Math.abs(curlEnergy(G,high,high)-6)<1e-12&&Math.abs(curlEnergy(G,low,high))<1e-12});
 T("local potential at zero exactly zero",()=>{const D=makeDiagnostic([2,2,2,2]),v=localPotential(D,zeroField(D.G),1);return v.energy===0&&v.logFP===0&&v.logHaar===0&&v.W===0});
 T("nonlinear derivative smoke within analytic budgets",()=>{const a=derivativeDiagnostic(1000,.01),d=derivativeCertificate(shape,Q(1n,100n));return Math.abs(a.actionHessian-a.freeHessian)<=numeric(d.bareHessianError)+1e-5&&a.minusLogFPHessian>=-1e-4&&a.minusLogFPHessian<=numeric(d.fpHessianUpper)+1e-4&&a.logHaarHessian>=0&&a.logHaarHessian<=numeric(d.haarHessianUpper)+1e-5});
 T("actual restricted high-mode quadrature effective curvature",()=>{const a=twoModeDiagnostic(100000,.0001,.00005,16);return Math.abs(a.lowH0-4)<1e-12&&Math.abs(a.highH0-6)<1e-12&&a.effectiveSecondDerivative>=4*100000+numeric(c.effectiveHessianErrorInterval[0])-2&&a.effectiveSecondDerivative<=4*100000+numeric(c.effectiveHessianErrorInterval[1])+2});
 T("invalid inputs rejected",()=>[()=>derivativeCertificate(shape,Q(3n,4n)),()=>certificate(shape,Q(0n),t,mu,r,r),()=>certificate(shape,beta,t,Q(0n),r,r),()=>certificate(shape,beta,t,mu,r,Q(0n)),()=>spectrumSplit(Array(4).fill(20n),mu),()=>derivativeCertificate([1n,2n,2n,2n],t)].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

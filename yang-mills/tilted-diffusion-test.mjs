import { Q, add, sub, mul, div, cmp, pow, neg, min, max, expUpper, serialize } from "./two-plaquettes.mjs";
import { rat, nonnegative, positive, integer, precision, floorQ, ceilQ, round, feasibleSlope, tiltGap, verifyTilt, potentialAt, mixtureCertificate, verifyMixture, wilsonLocal, latentBudget, collectiveBudget, uvAudit, verifyUV, antipodalCertificate, tiltDiagnostic, antipodalDiagnostic } from "./tilted-diffusion.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,num=x=>Number(x[0]*1000000000n/x[1])/1e9;
 T("zero field exact round sphere gap",()=>{const c=tiltGap(Q(0n));return eq(c.gapLower,Q(3n))&&eq(c.poincareUpper,Q(1n,3n))&&eq(c.c,Q(0n))&&verifyTilt(Q(0n),c)});
 T("strict improvement for nonzero fields",()=>cmp(tiltGap(Q(1n,100n)).gapLower,Q(3n))>0);
 T("universal simple bound and large field asymptotics",()=>[Q(1n,10n),Q(3n),Q(10n),Q(100n),Q(10n**20n)].every(H=>{const c=tiltGap(H);return cmp(c.gapLower,c.simpleGapLower)>=0&&cmp(c.gapLower,add(Q(3n),H))<=0&&cmp(c.interiorPotentialLower,c.gapLower)>=0&&feasibleSlope(H,c.c)}));
 T("quarter-field improvement for H>=3",()=>[3n,5n,20n,1000n].every(H=>cmp(tiltGap(Q(H)).gapLower,add(Q(3n),Q(H,4n)))>=0));
 T("both ground-state supersolution potentials certify entire interval",()=>[Q(1n,10n),Q(3n),Q(100n)].every(H=>{const c=tiltGap(H);return ["radial-derivative","angular-l1"].every(mode=>Array.from({length:41},(_,i)=>Q(BigInt(i-20),20n)).every(x=>cmp(potentialAt(H,c.c,x,mode),c.gapLower)>=0))}));
 T("gap bound monotone on representative fields",()=>[1n,2n,3n,10n,100n].every((v,i,a)=>i===0||cmp(tiltGap(Q(v)).gapLower,tiltGap(Q(a[i-1])).gapLower)>=0));
 T("radial and angular trial quotients respect lower bound",()=>[0,1,3,10,100,1000,100000].every(H=>{const d=tiltDiagnostic(H),c=tiltGap(Q(BigInt(H)));return d.minimumTrialRayleigh>=num(c.gapLower)-1e-5}));
 T("zero radius mixture reduces to product tilted law",()=>{const c=mixtureCertificate(Q(10n),Q(0n),100n);return eq(c.materializedPoincareUpper,c.tilt.poincareUpper)&&c.exponentialDyadicExponent===0n&&eq(c.exponentialUpper,Q(1n))});
 T("single link mixture has expected exponential and prefactor",()=>{const c=mixtureCertificate(Q(0n),Q(2n));return eq(c.symbolicPoincareCoefficient,Q(1n))&&eq(c.interpolationLogDensityCostUpper,Q(2n))&&eq(c.linearScoreVarianceCoefficientUpper,Q(1n,4n))&&verifyMixture(Q(0n),Q(2n),1n,c)});
 T("strong aligned baseline improves local mixture",()=>{const a=mixtureCertificate(Q(0n),Q(2n)),b=mixtureCertificate(Q(100n),Q(2n));return eq(b.Hmin,Q(98n))&&cmp(b.materializedPoincareUpper,a.materializedPoincareUpper)<0&&cmp(b.linearScoreVarianceCoefficientUpper,Q(1n,4n))<0});
 T("product mixture retains explicit component count cost",()=>{const c=mixtureCertificate(Q(0n),Q(2n),3n);return eq(c.interpolationLogDensityCostUpper,Q(6n))&&eq(c.pairFieldDistanceSquaredUpper,Q(48n))&&eq(c.symbolicPoincareCoefficient,Q(7n,3n))});
 T("symbolic huge field radius no allocation",()=>{const c=mixtureCertificate(Q(0n),Q(10n**20n),10n**10n);return c.materializedPoincareUpper===null&&c.exponentialDyadicExponent>10n**29n&&c.logPoincareUpper[0]>0n});
 T("actual Wilson stationary and transition local radii",()=>{const b=Q(10n),a=wilsonLocal(b),c=wilsonLocal(b,"transition");return eq(a.mixture.R,Q(20n))&&eq(c.mixture.R,Q(10n))&&eq(a.baselineMagnitudeUpper,Q(40n))&&eq(c.baselineMagnitudeUpper,Q(50n))&&cmp(a.mixture.materializedPoincareUpper,c.mixture.materializedPoincareUpper)>0&&!a.volumeUniformFullGapCertified});
 T("multi-link Wilson condition explicitly requires independent group",()=>wilsonLocal(Q(1n),"stationary",Q(0n),20n).requiresPlaquetteIndependentGroup);
 T("latent conditional product estimate",()=>{const c=latentBudget(Q(0n),Q(4n));return eq(c.conditionalMixturePoincareUpper,Q(2n,3n))&&c.conditionalOnLatentPoincare});
 T("exact collective certificate uses actual supplied constants",()=>{const c=collectiveBudget(Q(1n,10n),Q(1n,100n),Q(2n),Q(3n));return eq(c.transitionScoreCovarianceUpper,Q(3n))&&c.physicalGapRationalLower[0]>0n&&c.conditionalOnActualApproximateTensorization&&!c.physicalGapCertified});
 T("collective log bound remains symbolic",()=>{const c=collectiveBudget(Q(10n**20n),Q(1n),Q(2n),Q(3n));return c.physicalGapRationalLower===null&&c.logPhysicalGapLower[0]<0n});
 T("UV both local bounds have positive decay slopes",()=>{const c=uvAudit(Q(8n),Q(1000n),Q(1n));return c.certified&&c.localBoundsScaleCompatible&&c.logSpacingTimesStationaryLocalPoincareUpper[0]<0n&&c.logSpacingTimesTransitionLocalPoincareUpper[0]<0n&&c.spacingBudgetCertified&&c.logSufficientCollectiveProductAllowanceLower[0]>0n&&verifyUV(Q(8n),Q(1000n),Q(1n),Q(1n),Q(1n),c)});
 T("UV remainder not inferred",()=>!uvAudit(Q(8n),Q(10n),Q(1000n)).certified);
 T("opposite field mixture demonstrates exponential lower",()=>[16n,20n,50n,100n].every(R=>{const c=antipodalCertificate(Q(R)),d=antipodalDiagnostic(Number(R));return c.logEquatorProbabilityUpper[0]<0n&&d.logTrialPoincareLower>=num(c.logPoincareLower)-1e-6&&Math.log(d.equatorProbability)<=num(c.logEquatorProbabilityUpper)+1e-6}));
 T("tampered local witness rejected",()=>{const a=tiltGap(Q(10n));a.gapLower=Q(1000n);if(verifyTilt(Q(10n),a))return false;const b=mixtureCertificate(Q(0n),Q(2n));b.logPoincareUpper=Q(0n);return !verifyMixture(Q(0n),Q(2n),1n,b)});
 T("invalid inputs rejected",()=>[()=>tiltGap(Q(-1n)),()=>tiltGap(Q(1n),8),()=>potentialAt(Q(1n),Q(1n,5n),Q(0n),"angular-l1"),()=>mixtureCertificate(Q(0n),Q(1n),0n),()=>wilsonLocal(Q(1n),"stationary",Q(5n)),()=>wilsonLocal(Q(1n),"bad"),()=>latentBudget(Q(0n),Q(-1n)),()=>collectiveBudget(Q(1n),Q(1n),Q(1n,2n),Q(1n)),()=>antipodalCertificate(Q(15n)),()=>uvAudit(Q(8n),Q(7n),Q(0n))].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

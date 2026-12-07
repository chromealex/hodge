import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,serialize} from "./two-plaquettes.mjs";
import {basisQuat,diagnosticField} from "./vacuum-renormalization.mjs";
import {spatialGeometry} from "./spatial-flow.mjs";
import { rat, nn, pos, integer, ceilQ, floorQ, sum, dyadic, expNegUpper, diffusionExponent, energyTail, weightedEnergyBudget, curvatureBudget, sensitivity, physicalBudget, verifyEnergy, verifySensitivity, verifyPhysical, zero4, qadd, qscale, norm2, dot, product, rationalField, faceJet, hessianAudit, weightedAudit, centerAudit } from "./flow-curvature.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0,G=spatialGeometry([2,2,2]),U=diagnosticField(G.L.edges),v=Array.from({length:G.L.edges},(_,i)=>[Q(BigInt(i%5-2),3n),Q(BigInt(i%3-1),2n),Q(BigInt(i%7-3),5n)]);
 T("zero time no remote transport",()=>eq(energyTail(Q(0n),1n).farEnergyUpper,Q(0n)));
 T("nonlinear diffusive tail exact exponent",()=>{const c=energyTail(Q(10n),64n,Q(3n));return eq(c.exponent,Q(8n,5n))&&cmp(c.farEnergyUpper,Q(3n))<0&&verifyEnergy(Q(10n),64n,Q(3n),c)});
 T("long distance linear tail",()=>eq(energyTail(Q(1n),1024n).exponent,Q(512n)));
 T("huge symbolic range conservative",()=>eq(energyTail(Q(1n),10n**20n).tailFractionUpper,Q(1n,1n<<256n)));
 T("near/far split zero time",()=>eq(weightedEnergyBudget(Q(0n),10n,Q(2n),Q(3n)).localEnergyUpper,Q(2n)));
 T("near/far split recovers energy tail without nearby energy",()=>{const c=weightedEnergyBudget(Q(1n),64n,Q(0n),Q(3n));return eq(c.localEnergyUpper,energyTail(Q(1n),64n,Q(3n)).farEnergyUpper)});
 T("large near growth still bounded by total",()=>cmp(weightedEnergyBudget(Q(100n),1n,Q(2n),Q(3n)).localEnergyUpper,Q(5n))<=0);
 T("flat curvature Hessian nonnegative",()=>eq(curvatureBudget(Q(0n)).negativeHessianMagnitudeUpper,Q(0n)));
 T("weak curvature sharpened coefficient",()=>eq(curvatureBudget(Q(1n,10n)).negativeHessianMagnitudeUpper,Q(6n,5n)));
 T("all field curvature bound valid at negative center",()=>eq(curvatureBudget(Q(2n)).negativeHessianMagnitudeUpper,Q(40n)));
 T("tangent diffusive exponent no curvature",()=>{const c=sensitivity(Q(1n),24n,Q(0n));return eq(c.exponent,Q(12n))&&eq(c.logOperatorNormUpper,Q(-12n))&&c.strictDecayCertified&&verifySensitivity(Q(1n),24n,Q(0n),c)});
 T("large curvature can remove contraction",()=>!sensitivity(Q(1n),24n,Q(1n)).strictDecayCertified);
 T("zero time tangent cross block vanishes",()=>eq(sensitivity(Q(0n),1n,Q(0n)).operatorNormUpper,Q(0n)));
 T("physical diffusive scale unchanged in cutoff limit",()=>{const x=physicalBudget(Q(1n,100n),Q(1n),Q(48n),Q(1n)),y=physicalBudget(Q(1n,1000n),Q(1n),Q(48n),Q(1n));return eq(x.energy.exponent,y.energy.exponent)&&eq(x.sensitivity.logOperatorNormUpper,Q(-20n))&&eq(x.sensitivity.logOperatorNormUpper,y.sensitivity.logOperatorNormUpper)&&verifyPhysical(Q(1n,100n),Q(1n),Q(48n),Q(1n),x)&&!x.actualQuantumCurvatureControlCertified});
 T("exact Hessian identity on noncommuting field",()=>hessianAudit([2,2,2],U,v).verified);
 T("exact flat Hessian is covariant curl square",()=>{const a=hessianAudit([2,2,2],Array(G.L.edges).fill(basisQuat(0)),v);return eq(a.H,a.transportedCurlEnergy)&&eq(a.maxChord2,Q(0n))});
 T("exact weighted energy inequality equal weights",()=>{const a=weightedAudit([2,2,2],U,G.faces.map(()=>Q(1n)),Q(0n));return a.verified&&eq(a.derivative,neg(a.dissipation))});
 T("exact weighted energy inequality nonuniform weights",()=>weightedAudit([2,2,2],U,G.faces.map((_,i)=>Q(BigInt(8+i%3),8n)),Q(1n,4n)).verified);
 T("reject incorrect weight ratio",()=>{try{weightedAudit([2,2,2],U,G.faces.map((_,i)=>i===0?Q(2n):Q(1n)),Q(0n));return false}catch{return true}});
 T("negative center instability even torus",()=>[[2,2,2],[4,2,6]].every(s=>{const c=centerAudit(s);return c.verified&&c.gaugeCurvatureVariationNonzero&&c.linearizedGrowthRate===12}));
 T("tampered flags rejected",()=>{const c=energyTail(Q(1n),16n);c.continuumCertified=true;if(verifyEnergy(Q(1n),16n,Q(1n),c))return false;const d=sensitivity(Q(1n),16n,Q(0n));d.logOperatorNormUpper=Q(-100n);return !verifySensitivity(Q(1n),16n,Q(0n),d)});
 T("invalid inputs rejected",()=>[()=>energyTail(Q(-1n),1n),()=>energyTail(Q(1n),0n),()=>curvatureBudget(Q(3n)),()=>sensitivity(Q(1n),1n,Q(-1n)),()=>physicalBudget(Q(0n),Q(1n),Q(1n),Q(1n)),()=>centerAudit([3,2,2]),()=>hessianAudit([2,2,2],[],v)].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

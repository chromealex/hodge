import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import { rat, nn, count, sum, unit, params, sourceBudget, verifySource, standardSource, renewal, schedule, verifySchedule, physicalPlan, qa, qs, scale, z4, dot, n2, equal, ad, imag, prod, hol, torus, cube, curvatureAudit, broadeningAudit, fluxWitness, fluxAudit } from "./curvature-renewal.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0,p=params();
 T("weighted constants and decay margin",()=>{const c=sourceBudget(1n,...standardSource(1n));return c.certified&&cmp(c.linearDecayLower,Q(1n,10n))>=0&&cmp(c.netDecayLower,Q(1n,20n))>=0&&verifySource(1n,...standardSource(1n),c)});
 T("source budgets scale as inverse square",()=>{const a=sourceBudget(1n,...standardSource(1n)),b=sourceBudget(8n,...standardSource(8n));return eq(a.netDecayLower,mul(Q(64n),b.netDecayLower))});
 T("low modes alone can defeat energy decay",()=>!sourceBudget(8n,Q(0n),Q(3n,2n),Q(0n),Q(0n)).certified);
 T("large-field fraction alone defeats source budget",()=>!sourceBudget(1n,Q(1n),Q(0n),Q(0n),Q(0n)).certified);
 T("nonlinear quartic source must be small",()=>!sourceBudget(16n,Q(0n),Q(0n),Q(0n),Q(1n,1000n)).certified);
 T("one-scale renewal exact factors",()=>{const r=renewal(2n,Q(1n,2n),Q(1n,288000000n),standardSource(2n));return r.certified&&eq(r.duration,Q(960n))&&eq(r.nextRequired,div(r.required,Q(8n)))&&cmp(r.nextEnergyUpper,r.nextRequired)<=0});
 T("insufficient initial energy budget rejected",()=>!renewal(1n,Q(1n,2n),Q(1n),standardSource(1n)).certified);
 T("schedule has summable Kato cost",()=>{const eta=Q(1n,7680n),E=div(pow(eta,2),p.katoEnergyDenominator),r=[1n,2n,4n,8n].map(standardSource),c=schedule(1n,eta,E,r);return c.certified&&eq(c.totalTime,Q(20400n))&&cmp(c.totalCostUpper,Q(1n,16n))<0&&c.nextScale===16n&&verifySchedule(1n,eta,E,r,c)});
 T("schedule halts at uncertified late source",()=>{const c=schedule(1n,Q(1n,2n),Q(0n),[standardSource(1n),[Q(0n),Q(2n),Q(0n),Q(0n)]]);return !c.certified&&c.rows.length===2&&eq(c.totalTime,Q(240n))});
 T("conditional physical-time arithmetic",()=>{const r=[1n,2n,4n,8n,16n].map(standardSource),c=physicalPlan(Q(1n,16n),1n,Q(1n,7680n),Q(0n),r);return eq(c.physicalDuration,Q(5115n,16n))&&!c.continuumCertified&&!c.certificate.actualQuantumSourceControlCertified});
 T("broadening factor enough to halve eta",()=>cmp(mul(p.weightBroadening,p.windowDecayUpper),Q(1n,8n))<0);
 T("exact cube and force identity noncommuting field",()=>{const c=curvatureAudit([2,2,2]);return c.verified&&c.forceSquared[0]>0n&&c.bianchiResidualSquared[0]>0n});
 T("exact rectangular weighted Hodge form",()=>curvatureAudit([2,3,2]).verified);
 T("unweighted nonlinear Hodge check",()=>curvatureAudit([2,2,2],false,false).verified);
 T("flat curvature exact zero",()=>{const c=curvatureAudit([2,2,2],true);return c.verified&&eq(c.forceSquared,Q(0n))&&eq(c.covariantGradient,Q(0n))&&eq(c.bianchiResidualSquared,Q(0n))});
 T("weight convolution on even torus",()=>broadeningAudit([4,4,4],Q(7n,8n)).verified);
 T("weight convolution on mixed extents",()=>broadeningAudit([3,5,4],Q(1n,2n)).verified);
 T("unit radial weight",()=>{const c=broadeningAudit([2,2,2],Q(1n));return eq(c.wideMaximum,c.narrowMaximum)});
 T("quantized minimal flux with exact seams",()=>[4,5,8,12].every(n=>fluxAudit(n).verified));
 T("stationary action tends to zero but low component persists",()=>{const c=fluxWitness(1000000n);return cmp(c.totalActionInterval[1],Q(1n,10000n))<0&&eq(c.scaledActionLower,Q(8n))&&c.nonzeroCovariantlyConstantCurvature});
 T("prior orthant estimate alone cannot exclude flux",()=>fluxWitness(10000n,Q(1000n)).compatibleWithStage53OrthantBoundsForBAtLeastOne);
 T("forgery rejected",()=>{const c=sourceBudget(1n,...standardSource(1n));c.continuumCertified=true;return !verifySource(1n,...standardSource(1n),c)});
 T("invalid inputs rejected",()=>[()=>sourceBudget(0n,Q(0n),Q(0n),Q(0n),Q(0n)),()=>sourceBudget(1n,Q(2n),Q(0n),Q(0n),Q(0n)),()=>renewal(1n,Q(2n),Q(0n),standardSource(1n)),()=>schedule(1n,Q(0n),Q(0n),[]),()=>curvatureAudit([1,2,2]),()=>broadeningAudit([2,2,2],Q(0n)),()=>fluxAudit(3)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

import {Q,add,sub,mul,div,cmp,pow,min,serialize} from "./two-plaquettes.mjs";
import {certificate,verify,scaleBound} from "./multiscale.mjs";
import { nonnegative, interactionBudget, discrepancyBound, marginalBound, referenceBudget, stepBound, scheduleBound, verifyStep } from "./rg-stability.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0;
 t("finite interaction norm with repeated support contribution",()=>{const r=interactionBudget([{support:["a","b","c"],oscillation:Q(1n,10n)},{support:["a","b"],oscillation:Q(1n,5n)},{support:["a"],oscillation:Q(1n,7n)}]);return eq(r.rowUpper,Q(1n,5n))&&eq(r.localOscillationUpper,Q(31n,70n))&&eq(r.pair.find(x=>x[0]==="a")[1].find(x=>x[0]==="b")[1],Q(3n,20n))});
 t("singleton terms cannot induce neighbor influence",()=>{const r=interactionBudget([{support:["a"],oscillation:Q(5n)}]);return eq(r.rowUpper,Q(0n))&&eq(r.localOscillationUpper,Q(5n))});
 t("reference discrepancy formula",()=>{const d=discrepancyBound(Q(1n,4n),Q(1n,10n));return d.certified&&eq(d.oneSite,Q(2n,15n))&&eq(d.amplification,Q(4n,3n))&&eq(marginalBound(d,3),Q(2n,5n))});
 t("strict row and cap",()=>!discrepancyBound(Q(1n),Q(0n)).certified&&eq(discrepancyBound(Q(9n,10n),Q(1n)).oneSite,Q(1n)));
 t("zero discrepancy",()=>eq(discrepancyBound(Q(1n,2n),Q(0n)).oneSite,Q(0n)));
 const c=certificate(1n,20000n);
 t("exact reference influence b=2,4,8",()=>[Q(3n,64n),Q(3n,8192n),Q(3n,268435456n)].every((a,i)=>eq(referenceBudget(c,i+1).alpha,a)));
 t("reference influence decreases under doubling",()=>[1,2,3,4,5].every(i=>cmp(referenceBudget(c,i+1).alpha,referenceBudget(c,i).alpha)<0));
 t("reference bound independent of truncation",()=>{const a=stepBound(c,2,0n),b=stepBound(c,2,20n);return eq(a.reference.alpha,b.reference.alpha)&&cmp(b.discrepancy.oneSite,a.discrepancy.oneSite)<0});
 t("reference bound handles slowly decaying weight",()=>{const d=certificate(1n,20000n,2,101n,100n);return d.certified&&!referenceBudget(d,1).monotoneFromMinimum&&cmp(referenceBudget(d,1).alpha,Q(0n))>0});
 t("single scale comparison matches exact amplification",()=>{const a=stepBound(c,1,4n);return a.discrepancy.certified&&eq(a.discrepancy.oneSite,Q(1n,122n))});
 t("schedule explicit recurrence and capped support",()=>{const s=scheduleBound(c,[8n,16n,32n],4);return s.certified&&s.requiresPerStepPerturbationCertificate&&eq(s.recurrence[2].accumulatedUncapped,add(mul(Q(2n),s.recurrence[1].accumulatedUncapped),s.steps[2].discrepancy.oneSite))&&eq(s.finalSupportUpper,mul(Q(4n),s.localUpper))});
 t("certificate replay and tampering",()=>{const x={disk:c,step:stepBound(c,2,20n)};if(!verifyStep(1n,20000n,x))return false;x.step.reference.alpha=Q(0n);return !verifyStep(1n,20000n,x)});
 t("materialized tail budget enforced",()=>{try{stepBound(c,2,4097n);return false}catch{return true}});
 t("invalid interaction supports rejected",()=>[()=>interactionBudget([{support:["a","a"],oscillation:Q(1n)}]),()=>interactionBudget([{support:[],oscillation:Q(1n)}]),()=>discrepancyBound(Q(-1n),Q(0n)),()=>scheduleBound(c,[]),()=>referenceBudget(c,11)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

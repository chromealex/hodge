import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,serialize} from "./two-plaquettes.mjs";
import { rat, nonnegative, positive, integer, ceilQ, strictUnit, expTaylorLower, geometricTail, kineticPlan, verifyKinetic, damping, weightedBudget, anisotropic, verifyAnisotropic, hamiltonian, verifyHamiltonian, sum, mm, binaryKernel, binaryLocal, coverFn } from "./propagated-blocks.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0;
 T("exact kinetic exponential witnesses",()=>cmp(expTaylorLower(Q(3n)),Q(20n))>0&&cmp(expTaylorLower(Q(59n,20n)),Q(19n))>0);
 T("all beta tail exact",()=>{const c=kineticPlan(Q(1n));return c.ell===6n&&eq(c.characterTailUpper,Q(1541n,6859n))&&verifyKinetic(Q(1n),c)});
 T("fast bound and switch",()=>{const c=kineticPlan(Q(100n));return c.ell===200n&&c.kind==="fast"&&cmp(c.characterTailUpper,Q(1n,4n))<0&&kineticPlan(Q(99n)).kind==="all-beta"});
 T("damping lower for every representative label and beta",()=>[1n,2n,99n,100n,1000n,10n**20n].every(b=>{const c=kineticPlan(Q(b));return [1n,2n,17n,10n**10n].every(n=>cmp(mul(Q(c.ell),damping(Q(b),n)),mul(Q(n),c.perLabelExponentLower))>=0)}));
 T("all-beta explicit stronger finite range",()=>{const c=anisotropic(Q(1n,320n),Q(1n));return c.certified&&cmp(c.physicalGapLower,Q(1n,44n))>=0&&verifyAnisotropic(Q(1n,320n),Q(1n),Q(1n),c)});
 T("fast finite regime product 1/100",()=>{const c=anisotropic(Q(1n,100000n),Q(1000n),Q(1n,1000n));return c.certified&&eq(c.combinedBudget,Q(81n,100n))&&cmp(c.physicalGapLower,Q(19n,200n))>=0});
 T("zero spatial coupling",()=>anisotropic(Q(0n),Q(100n)).certified);
 T("explicit strict weighted row",()=>{const c=anisotropic(Q(1n,100000n),Q(1000n));return c.exampleCover.certified&&cmp(c.exampleCover.weightedRowUpper,Q(1n))<0});
 T("failed condition not extrapolated",()=>!anisotropic(Q(1n,100n),Q(100n)).certified);
 T("symbolic huge beta and cover",()=>{const b=10n**30n,c=anisotropic(Q(1n,100n*b),Q(b),Q(1n,b));return c.certified&&c.ell===2n*b&&c.exampleCover.m>b&&eq(c.combinedBudget,Q(81n,100n))});
 T("explicit cover can fail",()=>!weightedBudget(Q(1n,100n),6n,Q(1n,4n),Q(1n,2n),1n).certified);
 T("Hamiltonian strict threshold",()=>{const a=hamiltonian(Q(1n),Q(1n,80n)),b=hamiltonian(Q(1n),Q(3n,224n));return a.certified&&eq(a.limitingBudget,Q(19n,20n))&&eq(a.linearGapLower,Q(1n,40n))&&!b.certified&&verifyHamiltonian(Q(1n),Q(1n,80n),a)});
 T("Hamiltonian scaling with kappa",()=>{const a=hamiltonian(Q(1n),Q(1n,100n)),b=hamiltonian(Q(2n),Q(1n,200n));return eq(a.spatialVolumeUniformGapLower,mul(Q(2n),b.spatialVolumeUniformGapLower))&&!b.fullSpacetimeContinuumCertified});
 T("Hamiltonian much larger sufficient product range",()=>cmp(div(Q(3n,224n),Q(1n,13312n)),Q(178n))>0);
 T("finite geometric response sums",()=>[1,2,5].every(e=>coverFn(e,11,Q(1n,4n),Q(3n,4n)).verified));
 const W=Array.from({length:15},(_,i)=>[Q(BigInt(i+1)),Q(BigInt(2*i+1))]);
 T("localized change in a nonuniform bridge",()=>binaryLocal(Q(3n,4n),W,3,7,Q(5n,2n)).verified);
 T("both endpoints and arbitrary sign of perturbation",()=>binaryLocal(Q(7n,8n),W,4,2,Q(1n,11n),1,0).verified&&binaryLocal(Q(1n,2n),W,2,13,Q(10n),0,0).verified);
 T("independent kinetic chain has exactly local response",()=>binaryLocal(Q(0n),W,1,7,Q(3n)).results.every(x=>x.t===7||eq(x.tv,Q(0n))));
 T("unchanged weight gives zero everywhere",()=>binaryLocal(Q(1n,2n),W,2,5,Q(1n)).results.every(x=>eq(x.tv,Q(0n))));
 T("tampering rejected",()=>{const c=hamiltonian(Q(1n),Q(1n,80n));c.fullSpacetimeContinuumCertified=true;if(verifyHamiltonian(Q(1n),Q(1n,80n),c))return false;const a=anisotropic(Q(0n),Q(1n));a.combinedBudget=Q(0n);return !verifyAnisotropic(Q(0n),Q(1n),Q(1n),a)});
 T("invalid inputs rejected",()=>[()=>kineticPlan(Q(1n,2n)),()=>kineticPlan(Q(10n),"fast"),()=>anisotropic(Q(-1n),Q(1n)),()=>hamiltonian(Q(0n),Q(1n)),()=>weightedBudget(Q(0n),0n,Q(1n,4n),Q(1n,2n),1n),()=>binaryLocal(Q(1n),W,2,2,Q(1n)),()=>coverFn(1,1,Q(1n,2n),Q(1n,2n))].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

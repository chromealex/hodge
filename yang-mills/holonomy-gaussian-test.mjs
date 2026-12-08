import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {rat,nn,pos,count,lengths,maskCheck,sum,tailBound,halfTwist,verifyHalf,rotorTrial,smallRotor,softModeBudget,thetaCheck,latticePotential,continuumPartial,walkAudit} from "./holonomy-gaussian.mjs";
function runTests(){
 let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++},eq=(x,y)=>cmp(x,y)===0,R=[Q(1n),Q(1n),Q(1n)];
 T("cubic tail",()=>eq(tailBound(R,10n).tailUpper,Q(13n,10n)));
 T("rectangular scale",()=>eq(tailBound([Q(2n),Q(4n),Q(6n)],10n).tailUpper,Q(39n,10n)));
 T("central minimum exactly zero",()=>{const c=halfTwist(R,0,3);return eq(c.lower,Q(0n))&&eq(c.upper,Q(0n))});
 T("noncentral lower positive",()=>{const c=halfTwist(R,1,3);return c.lower[0]>0n&&cmp(c.lower,c.upper)<0&&verifyHalf(R,1,3,c)});
 T("axis permutation",()=>eq(halfTwist(R,1,4).lower,halfTwist(R,4,4).lower));
 T("physical scaling exact",()=>{const a=halfTwist(R,3,3),b=halfTwist(R.map(x=>mul(x,Q(2n))),3,3);return eq(a.lower,mul(Q(2n),b.lower))&&eq(a.upper,mul(Q(2n),b.upper))});
 T("partial sums monotonically increasing",()=>cmp(halfTwist(R,7,5).lower,halfTwist(R,7,3).lower)>0);
 T("exact winding walk coefficients",()=>walkAudit([2,3,4],7,7).verified);
 T("untwisted path identity",()=>walkAudit([2,2,2],6,0).rows.every(x=>x.nonnegativeDifference===0n));
 T("twist invisible before first winding",()=>{const c=walkAudit([4,3,2],5,1);return c.rows.slice(0,4).every(x=>x.nonnegativeDifference===0n)&&c.rows[4].nonnegativeDifference>0n});
 T("central lattice symmetry",()=>Math.abs(latticePotential([8,6,4],[Math.PI,0,-Math.PI]).unitFrequencyPotential)<1e-10);
 T("positive finite lattice potential",()=>latticePotential([8,8,8],[.4,0,0]).unitFrequencyPotential>0);
 T("Weyl symmetry",()=>Math.abs(latticePotential([5,6,7],[.3,.5,-.4]).unitFrequencyPotential-latticePotential([5,6,7],[-.3,-.5,.4]).unitFrequencyPotential)<1e-10);
 T("periodic center symmetry",()=>Math.abs(latticePotential([5,6,7],[.3,.5,-.4]).unitFrequencyPotential-latticePotential([5,6,7],[.3+Math.PI,.5,-.4]).unitFrequencyPotential)<1e-10);
 T("numerical continuum partial within exact bounds",()=>{const c=halfTwist(R,1,5),d=continuumPartial([1,1,1],[Math.PI/2,0,0],5),val=x=>Number(x[0])/Number(x[1]);return Math.abs(d.partial-val(c.lower))<1e-9&&d.partial<=val(c.upper)});
 T("fixed-box lattice convergence diagnostic",()=>{const d=continuumPartial([1,1,1],[Math.PI/2,0,0],32),x=latticePotential([8,8,8],[Math.PI/2,0,0]).unitFrequencyPotential*8,y=latticePotential([32,32,32],[Math.PI/2,0,0]).unitFrequencyPotential*32;return y>=d.partial-0.2&&y<=d.partial+d.analyticTailUpper+0.2&&Math.abs(y-x)<.4});
 T("nonzero momentum uniform chart bound",()=>eq(softModeBudget([4n,8n,2n]).nonzeroMomentumHessianLower,Q(1n,16n)));
 T("rotor trial scaling",()=>{const c=smallRotor(Q(1n),1000n,1);return eq(c.gapAboveVacuumUpper,Q(126n,125n))&&!c.actualQuantumBound});
 T("all parity sectors have same trial budget",()=>[0,1,2,3,4,5,6,7].every(m=>eq(smallRotor(Q(1n),100n,m).sectorBottomUpper,Q(252n,25n))));
 T("rotor upper tends to zero",()=>cmp(smallRotor(Q(2n),1000000n,7).sectorBottomUpper,Q(1n,1000n))<0);
 T("forgery rejected",()=>{const c=halfTwist(R,1,3);c.quantumGapCertified=true;return !verifyHalf(R,1,3,c)});
 T("invalid input rejected",()=>[()=>tailBound(R,0n),()=>halfTwist(R,8,3),()=>halfTwist(R,1,17),()=>rotorTrial(Q(1n),Q(0n),Q(1n,4n),1),()=>rotorTrial(Q(1n),Q(1n),Q(1n),1),()=>walkAudit([1,2,2],2,1)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed:n}
}
console.log(JSON.stringify(runTests()));

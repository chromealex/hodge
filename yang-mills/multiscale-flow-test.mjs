import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import { rat, nn, pos, count, unit, sum, ceilQ, params, weightSum, window, locality, schedule, verifySchedule, probabilitySchedule, verifyProbability, fluxWitness, fluxAudit, qa, qs, n2, ad, dot, z4, hodgeAudit, resolventAudit } from "./multiscale-flow.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0,p=params();
 T("weighted resolvent constants",()=>eq(mul(p.weightedResolventConstant,p.weightedPotentialConstant),p.katoConstant)&&eq(mul(Q(4n),pow(p.katoConstant,2)),p.initialEnergyDenominator));
 T("weight shell polynomial envelope",()=>[1n,2n,64n,10n**20n].every(n=>cmp(weightSum(n).weightSumUpper,Q(2200n*n**3n))<=0));
 T("zero energy satisfies zero Kato budget",()=>window(4n,Q(0n),Q(0n)).certified);
 T("exact window budget",()=>{const c=window(2n,Q(1n,2n),Q(1n,1152000000n));return c.certified&&eq(c.katoSquaredUpper,Q(1n,4n))&&eq(c.duration,Q(1n,4n))});
 T("excess energy rejected",()=>!window(2n,Q(1n,2n),Q(1n,1000000000n)).certified);
 T("dyadic cumulative time and summable growth",()=>{const ells=[1n,2n,4n,8n],etas=ells.map(n=>Q(n,16n)),energies=ells.map((n,i)=>window(n,etas[i],Q(0n)).initialWeightedEnergyUpperRequired),c=schedule(ells,etas,energies,8n);return c.certified&&eq(c.totalTime,Q(85n,16n))&&eq(c.totalCostUpper,Q(15n,256n))&&verifySchedule(ells,etas,energies,8n,c)});
 T("schedule does not reset to Gibbs law",()=>{const c=schedule([2n,4n],[Q(1n,2n),Q(1n,2n)],[Q(0n),Q(1n)],10n);return !c.certified&&c.locality===null});
 T("diffusive tangent exponent",()=>eq(locality(Q(1n),Q(1n,32n),44n).exponent,Q(22n)));
 T("zero duration cross block",()=>locality(Q(0n),Q(0n),1n).logNormUpper===null);
 T("flat exact Hodge identity",()=>{const c=hodgeAudit([2,2,2],true);return c.verified&&eq(c.commutator,Q(0n))&&eq(c.fullCovariantEnergy,c.dampedHessian)});
 T("nonabelian Hodge identity",()=>hodgeAudit([2,2,2]).verified);
 T("rectangular nonabelian Hodge identity",()=>hodgeAudit([2,2,3]).verified);
 T("constant Kato exact",()=>eq(resolventAudit(4,Q(1n,16n),Q(1n,32n),Q(0n)).eta,Q(1n,2n)));
 T("alternating Kato exact",()=>{const c=resolventAudit(4,Q(1n),Q(1n,4n),Q(1n,4n));return c.verified&&eq(c.eta,Q(3n,10n))});
 T("stationary weak flux phase audit",()=>[4,5,8,12].every(n=>fluxAudit(n).verified));
 T("flux integrated curvature diverges",()=>{const c=fluxWitness(1000000n);return eq(c.integratedChordLower,Q(4000000n))&&eq(c.katoPotentialLower,Q(200000000n))&&cmp(c.plaquetteChordInterval[1],Q(1n,100000n))<0});
 T("probability schedule honest at small beta",()=>!probabilitySchedule(4n,[4n,4n,4n]).highProbabilityNontrivial);
 T("symbolic growing window actual union certificate",()=>{const N=1n<<60n,c=probabilitySchedule(N,[N,N,N],16);return c.highProbabilityNontrivial&&c.schedule.certified&&cmp(c.schedule.totalCostUpper,Q(1n,16n))<0&&c.failure.rateLower[0]>0n&&!c.fullPhysicalFlowCertified&&verifyProbability(N,[N,N,N],c)});
 T("exact scale beta and flow time",()=>{const c=probabilitySchedule(8n,[8n,12n,16n]);return eq(c.beta,Q(32768n))&&eq(c.schedule.totalTime,Q(85n,16n))});
 T("forgery rejected",()=>{const c=probabilitySchedule(4n,[4n,4n,4n]);c.fullPhysicalFlowCertified=true;return !verifyProbability(4n,[4n,4n,4n],c)});
 T("invalid input rejected",()=>[()=>weightSum(0n),()=>window(1n,Q(2n),Q(0n)),()=>schedule([1n,3n],[Q(0n),Q(0n)],[Q(0n),Q(0n)],1n),()=>locality(Q(-1n),Q(0n),1n),()=>probabilitySchedule(6n,[8n,8n,8n]),()=>fluxAudit(3),()=>resolventAudit(4,Q(0n),Q(1n),Q(0n))].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

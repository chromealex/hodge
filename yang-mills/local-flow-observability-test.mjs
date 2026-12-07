import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import { rat, nn, pos, count, ceilQ, ceilLog2, sum, expUpperSigned, buffer, momentBudget, localPlan, verifyLocalPlan, solve, ringAudit, geometryAudit } from "./local-flow-observability.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0;
 T("signed exponential safe at zero",()=>eq(expUpperSigned(Q(0n)),Q(1n)));
 T("signed positive exponential symbolic overflow",()=>expUpperSigned(Q(100000n))===null);
 T("signed negative exponential upper tends to zero",()=>cmp(expUpperSigned(Q(-100000n)),Q(1n,100000n))<0);
 T("zero time no leakage",()=>eq(buffer(Q(0n),Q(0n),10n).leakageUpper,Q(0n)));
 T("explicit buffer integer radius",()=>{const c=buffer(Q(1n),Q(1n,16n),10n);return c.R===39n&&cmp(c.leakageUpper,Q(1n,1024n))<=0});
 T("buffer scales linearly rather than diffusive",()=>buffer(Q(100n),Q(0n),40n).R===2445n);
 T("zero time disjoint derivative vanishes",()=>{const c=momentBudget(Q(0n),Q(0n),1n,Q(0n),Q(0n));return eq(c.goodMomentUpper,Q(0n))});
 T("rare event charge accounts for worst growth",()=>{const c=momentBudget(Q(10n),Q(1n,16n),10n,Q(0n),Q(400n));return eq(c.badMomentLogUpper,Q(-80n))&&c.rareContributionDecays});
 T("no false clipping of amplified bad event",()=>{const c=momentBudget(Q(10n),Q(0n),1n,Q(0n),Q(1n));return !c.rareContributionDecays&&cmp(c.badMomentUpper,Q(1n))>0});
 T("p moment cost scales with p",()=>{const c=momentBudget(Q(10n),Q(0n),1n,Q(0n),Q(400n),4);return eq(c.badMomentLogUpper,Q(240n))&&!c.rareContributionDecays});
 T("local resolvent maximum principle nontrivial exterior",()=>ringAudit(6,Q(1n,4n),[1n,2n,0n,10n,11n,1n].map(n=>Q(n)),[true,true,false,false,false,false]).verified);
 T("zero truncated potential",()=>eq(ringAudit(4,Q(1n),[Q(0n),Q(2n),Q(3n),Q(4n)],[true,false,false,false]).restrictedMaximum,Q(0n)));
 T("whole ring reproduces full resolvent",()=>{const c=ringAudit(4,Q(1n),[Q(1n),Q(2n),Q(3n),Q(4n)],[true,true,true,true]);return c.fullResolvent.every((x,i)=>eq(x,c.restrictedResolvent[i]))});
 T("local geometry boundary and union",()=>{const c=geometryAudit([8,8,8],[0],1);return c.verified&&c.boundaryDistanceLower===1&&c.localBases<=27});
 T("zero-radius boundary",()=>geometryAudit([4,4,4],[0,2],0).boundaryDistanceLower===0);
 T("wrapped whole graph no boundary",()=>geometryAudit([4,4,4],[0],64).boundaryLinks===0);
 T("actual beta and schedule formulas",()=>{const c=localPlan(4n);return eq(c.beta,Q(256n*10n**18n))&&eq(c.time,Q(21n,16n))&&eq(c.cost,Q(7n,128n))&&c.highProbabilityNontrivial&&verifyLocalPlan(4n,1n,4n,4n,2,c)});
 T("probability and annealed budget for large symbolic scale",()=>{const c=localPlan(1n<<80n);return c.volumeFactorAbsent&&c.moment.rareContributionDecays&&cmp(c.minimumRateLower,Q(10n**8n*c.N*c.N))>=0&&!c.physicalTimeRegularityCertified});
 T("local moment does not require full volume",()=>{const a=localPlan(16n,1n),b=localPlan(16n,1000n);return cmp(a.minimumRateLower,b.minimumRateLower)===0&&cmp(a.failure.rateLower,b.failure.rateLower)>0&&b.localBaseCountUpper===1000n*a.localBaseCountUpper});
 T("distance decay for far input",()=>{const a=localPlan(16n,1n,16n),b=localPlan(16n,1n,160n);return cmp(b.moment.localDistanceExponent,a.moment.localDistanceExponent)>0&&cmp(b.moment.goodMomentUpper,a.moment.goodMomentUpper)<0});
 T("all-input second moment bounded",()=>{const c=localPlan(64n);return c.globalDerivative.rareContributionDecays&&cmp(c.globalDerivative.totalMomentUpper,Q(2n))<0});
 T("tampering rejected",()=>{const c=localPlan(4n);c.physicalGapCertified=true;return !verifyLocalPlan(4n,1n,4n,4n,2,c)});
 T("invalid input rejected",()=>[()=>localPlan(3n),()=>localPlan(6n),()=>localPlan(4n,0n),()=>localPlan(4n,1n,4n,4n,65),()=>buffer(Q(1n),Q(1n),1n),()=>momentBudget(Q(1n),Q(1n),1n,Q(0n),Q(1n)),()=>ringAudit(4,Q(0n),[],[]),()=>geometryAudit([4,4,4],[99999],1)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

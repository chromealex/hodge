import { Q, add, sub, mul, div, cmp, pow, neg, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import { rat, positive, nonnegative, unit, integer, precision, floorQ, ceilQ, round, ceilLog2, dyadic, sqrtBound, floorShift, separatorAt, separatorPlan, verifyPlan, separatorVariance, verifyVariance, referenceBridge, uvPlan, verifyUV, sum, matrix, binaryKernel, odds, bridgeTable, wordKey, finiteLaw, marginal, markovAudit, noisyLaw, boundaryObstruction } from "./separator-mixing.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,b=Q(1n,2n);
 T("one-link separator arithmetic",()=>{const c=separatorPlan(b,1n,3n,4n,12n);return c.k===2n&&c.h===20n&&c.separatorBonds===81n&&c.perSeparatorLogOddsDyadicExponent===16n&&verifyPlan(b,1n,3n,4n,12n,c)});
 T("direct separator checks logarithmic bound",()=>{const c=separatorAt(b,1n,3n,81n);return c.dampingFloor===20n&&c.logOddsDyadicExponent=== -16n&&eq(c.logOddsUpper,Q(1n,65536n))});
 T("zero-length gap rejected",()=>{try{separatorAt(b,1n,3n,0n);return false}catch{return true}});
 T("block count costs only logarithmic length",()=>{const a=separatorPlan(b,1n,3n,0n,12n),c=separatorPlan(b,1n,3n,100n,12n);return c.h-a.h===100n&&c.separatorBonds-a.separatorBonds===400n&&c.aggregateLogDensityAbsoluteDyadicExponent===12n});
 T("larger component costs effective beta",()=>separatorPlan(b,2n,3n).k===3n);
 T("huge beta symbolic not allocated",()=>{const c=separatorPlan(Q(10n**20n),1n,10n**20n,10n**20n);return c.separatorBonds===null&&c.k>10n**20n&&c.actualConditionalMemoryCertified&&!c.actualUnconditionalMixingCertified});
 T("huge target and finite precision safe",()=>{const c=separatorPlan(b,1n,3n,0n,5000n);return c.perSeparatorLogOddsUpper===null&&c.perSeparatorLogOddsDyadicExponent===5000n&&c.separatorBonds!==null});
 T("two-sided variance coefficient exact",()=>{const c=separatorVariance(Q(1n,4n),b,b);return eq(c.bothSideUpper,Q(7n,16n))&&eq(c.unconditionalCorrelationUpper,Q(7n,16n))&&verifyVariance(Q(1n,4n),b,b,c)});
 T("one-sided explained variance gives nonzero deficit",()=>{const c=separatorVariance(Q(1n,2n),Q(1n,10n),Q(1n));return cmp(pow(c.unconditionalCorrelationUpper,2),Q(103n,400n))>=0&&cmp(c.unconditionalCorrelationUpper,Q(3n,5n))<0});
 T("conditional independence not enough alone",()=>eq(separatorVariance(Q(0n),Q(1n),Q(1n)).unconditionalCorrelationUpper,Q(1n))&&eq(boundaryObstruction(Q(999n,1000n)).unconditionalCorrelation,Q(998001n,1000000n)));
 T("reference comparison uses relative density and stage 38",()=>{const c=referenceBridge(b,10n,2n,Q(1n,4n),10n,Q(1n,10n));return cmp(c.comparison.trueCorrelationUpper,b)>=0&&c.bridge.physicalGapLower[0]>0n&&!c.physicalGapCertified});
 T("arbitrary positive endpoint tilts leave odds unchanged",()=>{const a=bridgeTable(Q(2n),[[Q(1n),Q(3n)],[Q(2n),Q(7n)]]),c=bridgeTable(Q(2n),[[Q(1n),Q(3n)],[Q(2n),Q(7n)]],[Q(1n),Q(999n)],[Q(77n),Q(1n)]);return a.verified&&c.verified&&eq(a.crossOdds,c.crossOdds)});
 T("longer homogeneous bridge has smaller odds",()=>{const f=n=>bridgeTable(Q(2n),Array(n).fill([Q(1n),Q(1n)]));return cmp(f(8).crossOdds,f(2).crossOdds)<0});
 T("zero coupling eliminates conditional memory",()=>eq(bridgeTable(Q(1n),[[Q(2n),Q(3n)]]).crossOdds,Q(1n)));
 T("actual Markov binary observations exact",()=>{const r=[];for(let i=0;i<16;i++){const w=Array.from({length:4},(_,j)=>(i>>j)&1),K=binaryKernel(Q(2n));r.push({word:w,p:mul(Q(1n,2n),w.slice(1).reduce((s,v,j)=>mul(s,K[w[j]][v]),Q(1n)))})}const c=markovAudit(r);return c.verified&&c.sameAdjacent&&eq(c.localProduct,Q(1n))});
 T("noisy hidden chain not exactly Markov",()=>{const c=markovAudit(noisyLaw(Q(2n),Q(1n,10n),5));return c.verified&&c.sameAdjacent&&cmp(c.localProduct,Q(1n))>0&&cmp(c.densityRatioInterval[1],Q(1n))>0});
 T("structural zeros never silently compare unequal support",()=>!markovAudit([{word:[0,0,0],p:Q(1n)},{word:[1,0,1],p:Q(1n)}]).verified);
 T("one-component UV separator vanishes",()=>{const c=uvPlan(Q(8n),Q(1000n),Q(1n),1n);return c.certified&&c.logPhysicalSeparatorUpper[0]<0n&&c.vanishingPhysicalSeparatorAsymptotically&&verifyUV(Q(8n),Q(1000n),Q(1n),1n,Q(1n),40n,Q(1n),c)});
 T("two-component UV sufficient range fails",()=>{const c=uvPlan(Q(8n),Q(1000n),Q(1n),2n);return c.certified&&!c.vanishingPhysicalSeparatorAsymptotically&&c.logPhysicalSeparatorUpper[0]>0n});
 T("UV remainder not established",()=>!uvPlan(Q(8n),Q(10n),Q(1000n),1n).certified);
 T("forged mixing flag rejected",()=>{const c=separatorPlan(b,1n,3n);c.actualUnconditionalMixingCertified=true;return !verifyPlan(b,1n,3n,0n,40n,c)});
 T("invalid data rejected",()=>[()=>separatorPlan(Q(0n),1n,0n),()=>separatorPlan(b,0n,0n),()=>separatorPlan(b,1n,0n,0n,0n),()=>separatorVariance(Q(2n),b,b),()=>uvPlan(Q(8n),Q(7n),Q(0n),1n),()=>bridgeTable(Q(1n,2n),[]),()=>noisyLaw(Q(2n),Q(0n),3),()=>markovAudit([{word:[0,0],p:Q(0n)}])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

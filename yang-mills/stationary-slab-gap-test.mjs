import {Q,cmp,div,mul} from "./two-plaquettes.mjs";
import {bridgeCov} from "./physical-slab-criterion.mjs";
import {rat,nn,pos,unit,count,ceilQ,sum,shapeCheck,ratio,budget,target,wilson,verifyWilson,finiteTaper,enumerate} from "./stationary-slab-gap.mjs";
function runTests(){
 let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++},eq=(x,y)=>cmp(x,y)===0,o=Q(1n),z=Q(0n),s=[2n,2n,2n];
 T("independent taper",()=>eq(ratio(z,5).taperRatio,o));
 T("independent linear bridge",()=>eq(ratio(z,5).linearBridgeRatio,o));
 T("single site exact linear bridge",()=>eq(ratio(Q(1n,2n),1).linearBridgeRatio,Q(1n,5n)));
 T("linear bridge less than taper",()=>cmp(ratio(Q(3n,4n),8).linearBridgeRatio,ratio(Q(3n,4n),8).taperRatio)<0);
 T("exact linear bridge covariance",()=>{const r=Q(3n,4n),m=5,x=ratio(r,m);return eq(x.linearBridgeRatio,div(bridgeCov(r,m).linearResidualVariance,mul(Q(BigInt(m)),x.susceptibility)))});
 T("finite taper all windows",()=>[1,2,5,16].every(m=>[1,3,7,32].every(M=>finiteTaper(Q(9n,10n),m,M).verified)));
 T("one step minorization lower",()=>eq(budget(Q(1n,2n),Q(1n,2n),Q(2n),1n).minorizationLower,Q(1n,12n)));
 T("long block lower",()=>{const c=budget(Q(1n,2n),Q(1n,2n),Q(2n),1000n);return eq(c.longBlockLower,Q(399n,500n))});
 T("target exact",()=>{const t=target(Q(1n,2n),Q(1n,2n),Q(2n),Q(1n,10n));return t.sufficientLength===2020n&&eq(budget(t.d,t.l,t.u,t.sufficientLength).longBlockLower,Q(9n,10n))});
 T("large volume symbolic",()=>wilson(Q(8n),[100n,100n,100n],10n).budget===null);
 T("actual finite Wilson positive",()=>{const c=wilson(Q(1n,10n),s,100n);return c.actualFiniteSpatialWilsonBound&&!c.uniformInSpatialVolume&&c.budget.stationaryAdditiveSlabLower[0]>0n&&verifyWilson(Q(1n,10n),s,100n,c)});
 T("zero beta finite",()=>eq(wilson(z,s,1n).budget.stationaryAdditiveSlabLower,o));
 T("binary short sum",()=>enumerate(Q(3n,4n),5,2).verified);
 T("binary long sum",()=>enumerate(Q(3n,4n),3,10).verified);
 T("binary independent",()=>eq(enumerate(z,3,8).actualRatio,o));
 T("binary slow",()=>enumerate(Q(999n,1000n),3,5).verified);
 T("tampering rejected",()=>{const c=wilson(Q(1n,10n),s,100n);c.uniformInSpatialVolume=true;return !verifyWilson(Q(1n,10n),s,100n,c)});
 T("invalid inputs",()=>[()=>ratio(o,1),()=>budget(z,o,o,1n),()=>budget(o,o,Q(1n,2n),1n),()=>target(o,o,o,o),()=>wilson(o,[1n,2n,2n],1n)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed:n}
}
console.log(JSON.stringify(runTests()));

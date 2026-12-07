import {gcd,frac,validBeta,layerCertificate,verifyLayer,spatialGraph,walkCertificate} from "./layer.mjs";
function runTests(){let passed=0;const test=(name,f)=>{if(!f())throw Error(name);passed++};const num=r=>Number(r.num)/Number(r.den),eq=(a,b)=>BigInt(a.num)*BigInt(b.den)===BigInt(b.num)*BigInt(a.den);
test("spatial graph degree and symmetry",()=>[[2,2,2],[2,3,4],[3,3,3]].every(s=>{const g=spatialGraph(s);return g.every((row,i)=>[...row.values()].reduce((a,b)=>a+b,0)===12&&[...row].every(([j,n])=>g[j].get(i)===n))}));
test("new threshold",()=>layerCertificate(1n,7n).certified===false&&layerCertificate(142857n,1000000n).certified);
test("beta .1 previously excluded",()=>{const c=layerCertificate(1n,10n);return verifyLayer(1n,10n,c)&&eq(c.layerInfluenceUpper,frac(1n,8n))&&num(c.ratioUpper)<.128});
test("beta .14",()=>{const c=layerCertificate(7n,50n);return verifyLayer(7n,50n,c)&&num(c.ratioUpper)<.6});
test("positive grid bound",()=>[8,32,64,128,256].every(b=>{const c=layerCertificate(1n,10n,b);return verifyLayer(1n,10n,c)&&c.positive}));
test("coarse grid honest zero",()=>{const c=layerCertificate(142857n,1000000n,1);return verifyLayer(142857n,1000000n,c)&&!c.positive&&c.dimensionlessGapLower.num==="0"});
test("forged witness",()=>{const c=layerCertificate(1n,10n);c.ratioUpper.num="0";return !verifyLayer(1n,10n,c)});
test("reject continuum claim",()=>{const c=layerCertificate(1n,10n);c.continuumCertified=true;return !verifyLayer(1n,10n,c)});
test("walk order zero",()=>{const c=walkCertificate([2,2,2],7,1n,10n,0);return eq(c.partialByLink[7],frac(1n,20n))&&c.partialByLink.filter(x=>x.num!=="0").length===1});
test("walk exact sum plus tail equals full bound",()=>[0,1,2,8,20].every(K=>{const c=walkCertificate([2,3,2],7,1n,10n,K),a=c.partialTotal,b=c.tailL1Upper;return eq(frac(BigInt(a.num)*BigInt(b.den)+BigInt(b.num)*BigInt(a.den),BigInt(a.den)*BigInt(b.den)),c.fullL1Upper)}));
test("walk partial monotonically increases",()=>{const a=walkCertificate([2,2,2],0,1n,10n,3),b=walkCertificate([2,2,2],0,1n,10n,4);return a.partialByLink.every((x,i)=>BigInt(x.num)*BigInt(b.partialByLink[i].den)<=BigInt(b.partialByLink[i].num)*BigInt(x.den))});
test("block local estimate beyond global threshold",()=>eq(walkCertificate([2,2,2],0,3n,20n,3).fullL1Upper,frac(3n,4n))&&!layerCertificate(3n,20n).certified);
test("invalid inputs",()=>[()=>layerCertificate(0n,1n),()=>layerCertificate(1n,1n,257),()=>walkCertificate([1,2,2],0,1n,20n),()=>walkCertificate([2,2,2],24,1n,20n),()=>walkCertificate([2,2,2],0,1n,6n)].every(f=>{try{f();return false}catch{return true}}));
return {status:"PASS",passed}}
console.log(JSON.stringify(runTests(),null,2));

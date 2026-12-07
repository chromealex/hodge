import {gcd,rat,tanhUpper,admissible,weightedCertificate,checkCertificate} from "./weighted.mjs";
function tests(){let count=0;const test=(name,f)=>{if(!f())throw Error(name);count++};const val=r=>Number(r.num)/Number(r.den);
test("rational reduction",()=>gcd(12n,18n)===6n&&rat(12n,18n).n===2n);
test("tanh upper sanity samples",()=>[.001,.025,.05,.0715,.1,1,2,10].every(x=>{const t=tanhUpper(BigInt(Math.round(x*1000)),1000n);return Number(t.n)/Number(t.d)>=Math.tanh(x)-1e-15}));
test("certificate at beta=1/20",()=>{const c=weightedCertificate(1n,20n);return checkCertificate(1n,20n,c)&&val(c.ratioUpper)<.13&&-Math.log(val(c.ratioUpper))>2});
test("certificate at previous strict threshold",()=>checkCertificate(1n,14n,weightedCertificate(1n,14n)));
test("expanded range",()=>checkCertificate(143n,2000n,weightedCertificate(143n,2000n)));
test("near true threshold",()=>checkCertificate(7155n,100000n,weightedCertificate(7155n,100000n)));
test("reject outside threshold",()=>!weightedCertificate(9n,125n).certified&&!weightedCertificate(1n,1n).certified);
test("grid optimum and exact arithmetic at multiple bit widths",()=>[1,8,32,64,128,256].every(b=>checkCertificate(1n,20n,weightedCertificate(1n,20n,b))));
test("improves unweighted bound",()=>[1n,2n,3n,4n,5n,6n,7n].every(n=>{const c=weightedCertificate(n,100n);return checkCertificate(n,100n,c)&&val(c.ratioUpper)<14*Number(n)/100}));
test("forged certificate rejected",()=>{const c=weightedCertificate(1n,20n);c.ratioUpper.num="0";return !checkCertificate(1n,20n,c)});
test("false continuum assertion rejected",()=>{const c=weightedCertificate(1n,20n);c.continuumCertified=true;return !checkCertificate(1n,20n,c)});
test("invalid inputs rejected",()=>[[0n,1n,40],[1n,0n,40],[1n,20n,0],[1n,20n,257]].every(x=>{try{weightedCertificate(...x);return false}catch{return true}}));
test("tiny positive beta exact",()=>checkCertificate(1n,10n**80n,weightedCertificate(1n,10n**80n,256)));
return {status:"PASS",passed:count}}
console.log(JSON.stringify(tests(),null,2));

import {gcd,Q,add,mul,div,sub,cmp,pow,fact,json,series,characterCertificate,characterTail,girth,kineticCertificate,fullCertificate,verify} from "./characters.mjs";
function runTests(){let passed=0;const test=(name,f)=>{if(!f())throw Error(name);passed++},read=a=>Q(BigInt(a.num),BigInt(a.den)),v=a=>{const [n,d]=read(a);return Number((n*1000000000000n)/d)/1e12};
test("rational arithmetic",()=>cmp(add(Q(1n,3n),Q(1n,6n)),Q(1n,2n))===0);
test("trivial representation exactly one",()=>{const c=characterCertificate(4n,1n,0);return cmp(read(c.ratioLower),Q(1n))===0&&cmp(read(c.ratioUpper),Q(1n))===0});
test("Bessel reference beta=1",()=>{const c=characterCertificate(1n,1n);return Math.abs(v(c.ratioUpper)-.24019372387009)<2e-12});
test("Bessel reference beta=10",()=>{const c=characterCertificate(10n,1n);return Math.abs(v(c.ratioUpper)-.85418530832368)<2e-12});
test("interval shrinks",()=>{const a=characterCertificate(2n,1n,1,1),b=characterCertificate(2n,1n,1,8);return cmp(read(a.ratioLower),read(b.ratioLower))<=0&&cmp(read(b.ratioUpper),read(a.ratioUpper))<=0});
test("representation order",()=>{const cs=Array.from({length:8},(_,n)=>characterCertificate(3n,1n,n));return cs.slice(1).every((c,i)=>cmp(read(c.ratioUpper),read(cs[i].ratioLower))<0)});
test("tail decreases",()=>{const a=characterTail(2n,1n,4),b=characterTail(2n,1n,8);return a.certified&&b.certified&&cmp(read(b.supNormTailUpper),read(a.supNormTailUpper))<0});
test("invalid geometric tail refused",()=>!characterTail(100n,1n,1).certified);
test("girth all extent cases",()=>girth([2,4,4])===2&&girth([3,5,5])===3&&girth([4,4,5])===4);
test("kinetic gap exact power",()=>{const c=kineticCertificate(1n,1n,[4,4,4]),a=characterCertificate(1n,1n);return verify(1n,1n,[4,4,4],c)&&cmp(read(c.ratioUpper),pow(read(a.ratioUpper),4))===0});
test("kinetic large beta",()=>{const c=kineticCertificate(100n,1n,[4,4,4],128);return c.positive&&v(c.ratioUpper)>.9&&v(c.ratioUpper)<1});
test("forged continuum rejected",()=>{const c=kineticCertificate(1n,1n,[4,4,4]);c.continuumCertified=true;return !verify(1n,1n,[4,4,4],c)});
test("full finite volume positive at sufficiently strong coupling",()=>{const c=fullCertificate(1n,100n,[2,2,2],8);return c.certified&&c.volumeDependent&&c.kinetic.kineticOnly});
test("full comparison fails honestly",()=>!fullCertificate(1n,1n,[4,4,4],8).certified);
test("invalid inputs",()=>[()=>characterCertificate(0n,1n),()=>characterCertificate(100n,1n,1,0),()=>girth([1,4,4])].every(f=>{try{f();return false}catch{return true}}));
return {status:"PASS",passed}}
console.log(JSON.stringify(runTests(),null,2));

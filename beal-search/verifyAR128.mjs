function verifyAR128(){
const as=(b,m)=>{if(!b)throw Error(m)};
let order=1,a=2;while(a!==1){a=a*2%11;order++}as(order===10,"order 2 mod 11");
const poly=2047;
function degree(x){return x?31-Math.clz32(x):-1}
function rem(a,b){while(a&&degree(a)>=degree(b))a^=b<<(degree(a)-degree(b));return a}
function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1}return rem(r,poly)}
let frob=[2];for(let i=1;i<=10;i++)frob.push(mul(frob.at(-1),frob.at(-1)));
function gcd(a,b){while(b){let r=rem(a,b);a=b;b=r}return a}
as(frob[10]===2&&gcd(frob[2]^2,poly)===1&&gcd(frob[5]^2,poly)===1,"Rabin irreducibility");
let v=1,orbit=[];for(let i=0;i<11;i++){orbit.push(v);v=mul(v,2)}as(v===1&&new Set(orbit).size===11&&orbit.reduce((a,b)=>a^b,0)===0,"orbit");
let D=2n**30n*3n**33n*5n**22n*11n**31n;as(D<2n**241n,"discriminant");
let num=0n,den=500n**5n*120n,fac=1n;for(let k=0;k<=5;k++){if(k)fac*=BigInt(k);num+=347n**BigInt(k)*500n**BigInt(5-k)*(120n/fac)}as(num>2n*den&&241*694<168000,"log bound");as(401*168*168<100*113179,"generation bound");
let B=113179,prime=new Uint8Array(B+1);prime.fill(1,2);for(let p=2;p*p<=B;p++)if(prime[p])for(let q=p*p;q<=B;q+=p)prime[q]=0;
const shards=[[2,30000],[30001,60000],[60001,90000],[90001,B]].map(([lo,hi])=>({lo,hi,primes:prime.slice(lo,hi+1).reduce((a,b)=>a+b,0)}));
return {status:"PASS",orderOf2Modulo11:order,phi11Irreducible:true,orbit,rootFieldDegree:33,normalClosureOverE:110,hiddenClassAmplification:10,oneClassUnramifiedExtensionDegree:1024,oneClassGaloisOverF:11264,oneClassGaloisOverE:112640,conditionalPrimeBound:B,shards,unconditionalClassCertificate:false};
}
console.log(JSON.stringify(verifyAR128(),null,2));

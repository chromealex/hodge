function auditF61(){
 const assert=(v,msg)=>{if(!v)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function factor(n){let out=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++;}if(e)out.push([p,e]);}if(n>1)out.push([n,1]);return out}
 function prime(n){return n>1&&factor(n).length===1&&factor(n)[0][0]===n}
 function choose(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x}
 let primorial=1n,primorialChecks=0,dyadicChecks=0,triples=0,valuationChecks=0,thresholdChecks=0;
 for(let p=2;p<=1024;p++){if(prime(p))primorial*=BigInt(p);assert(primorial<=2n**BigInt(4*p),"Chebyshev envelope");primorialChecks++}
 for(let k=1;k<=10;k++){let n=2**k,prod=1n;for(let p=n/2+1;p<=n;p++)if(prime(p))prod*=BigInt(p);let bin=choose(n,n/2);assert(bin%prod===0n&&bin<=2n**BigInt(n),"dyadic binomial");dyadicChecks++}
 for(let Z=2;Z<=100;Z++)for(let X=1;X<=Z/2;X++){let Y=Z-X;if(gcd(X,Y)!==1)continue;let vals=[...factor(X),...factor(Y),...factor(Z)];assert(new Set(vals.map(v=>v[0])).size===vals.length,"primitive support");let R=1n,D=1n,prod=1n;for(let [p,e] of vals){R*=BigInt(p);D*=BigInt(e+1);prod*=BigInt(p)**BigInt(e);assert(2n**BigInt(e)<=BigInt(Z),"height valuation");valuationChecks++}assert(prod===BigInt(X*Y*Z),"factor product");assert(R<=prod,"radical");for(let B=1;B<=6;B++){let k=vals.filter(v=>v[1]>=B).length;assert(BigInt(B+1)**BigInt(k)<=D,"valuation count");thresholdChecks++}triples++}
 // Exact finite fixtures for the optimization step using x=log R and L=log(M log 2)/kappa as arbitrary reals.
 // Integer rational surrogates y <= x/log x are checked with directed inequalities using x=2^k, log_2 x=k.
 // This is the base-2 analogue; it is not a test of Pasten's theorem or a natural-log approximation.
 let inversionFixtures=0;
 for(let k=2;k<=20;k++){let x=2**k;for(let y of [2,3,4,Math.floor(x/k)]){if(y*k>x)continue;let l=0;while(2**(l+1)<=y)l++;assert(y<=x&&y*l<=x,"inverse inequality");inversionFixtures++}}
 return {status:"PASS",primorialChecks,dyadicChecks,triples,valuationChecks,thresholdChecks,inversionFixtures,scope:"elementary consequences only; no computational verification of Pasten's analytic theorem"};
}
console.log(JSON.stringify(auditF61(),null,2));

// AR10 exact BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function val(n,p){let v=0;while(n%p===0n){n/=p;v++}return v}
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function pow(a,e,m){let r=1n;a%=m;while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r}
 function factors(n){let out=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n)){if(n%p===0n){out.push(p);while(n%p===0n)n/=p}}if(n>1n)out.push(n);return out}
 const primes=[5n,7n,11n,13n,17n,19n,23n,29n,31n];
 let dyadic=0,coupled=0,orders=0,size=0,lteOdd=0,lteEven=0;
 for(const k of primes)for(let S=2n;S<=200n;S+=2n){
 const U=S-1n,V=S+1n,D=(V**k-U**k)/2n,Q=(V**k+U**k)/(2n*S),t=val(S,2n);
 assert(val(Q-k,2n)===2*t+val(k-1n,2n)-1,"dyadic");dyadic++;
 if(S%k===0n){const b=val(S,k);assert(val(D-1n,k)===2*b+1&&Q%k===0n&&val(Q/k-1n,k)===2*b,"coupled valuations");coupled++;assert(Q<k*S**(k-1n),"size");size++}
 if(k<=7n&&S<=24n){for(const p of factors(D)){assert((p-1n)%(2n*k)===0n&&pow(V,k,p)===pow(U,k,p),"D order");orders++}
 for(const p of factors(Q)){if(p===k)continue;assert((p-1n)%(2n*k)===0n&&(pow(V,k,p)+pow(U,k,p))%p===0n&&gcd(p,S)===1n,"Q order");orders++}}
 }
 for(const k of primes)for(let b=1;b<=3;b++)for(let t=3;t<=7;t++)for(const L of [5n,7n,15n,21n,35n,4n,10n,14n]){
 if(L%k===0n)continue;const G=1n+2n**BigInt(2*t)*k**BigInt(2*b);
 const a=G**L-1n;assert(val(a,k)===2*b,"odd prime LTE");if(L%2n){assert(val(a,2n)===2*t,"odd LTE");lteOdd++}else{assert(val(a,2n)===val(G-1n,2n)+val(G+1n,2n)+val(L,2n)-1,"even LTE");lteEven++}
 }
 return {status:"PASS",dyadic,coupled,orders,size,lteOdd,lteEven};
}
console.log(JSON.stringify(verify(),null,2));

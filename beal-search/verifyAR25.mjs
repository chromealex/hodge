// AR25 exact arithmetic regression, not proofs of literature theorems.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function prime(n){if(n<2n)return false;for(let p=2n;p*p<=n;p++)if(n%p===0n)return false;return true}
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function bits(n){let b=0n;while(n){n>>=1n;b++}return b}
 let exceptions=0,primeRoots=0,oddLabels=0,radicalBounds=0,integerBounds=0;
 for(const [x,B,m,r,sign] of [[13n,7n,3n,9n,1n],[71n,17n,3n,7n,-1n]]){assert(x*x+sign*B**m===2n**r,"Bennett-Skinner exception");exceptions++;assert(prime(x),"square root prime");primeRoots++}
 for(const [x,B,r,q] of [[5n,3n,1n,3n],[7n,3n,5n,4n],[11n,5n,2n,3n]]){assert(x*x+2n**r===B**q,"Cohn-Le exception");exceptions++;assert(prime(x),"square root prime");primeRoots++}
 for(let p=3n;p<=51n;p+=2n)for(let q=3n;q<=51n;q+=2n){if(gcd(p,q)!==1n)continue;assert(15n*(p+q)<=8n*p*q,"sum reciprocal bound");oddLabels++;
 for(const [A,B] of [[3n,5n],[7n,11n],[9n,25n]]){const X=A**p,Y=B**q,H=X>Y?X:Y;assert((A*B)**15n<=H**8n,"radical majorant");radicalBounds++}}
 for(const R of [2n,6n,30n,210n,2310n,30030n,10n**20n,10n**100n]){const n=128n*R,b=bits(n),U=3n*b*b+130n;assert(2n**(b-1n)<=n&&n<2n**b&&U>130n,"integer upper-bound arithmetic");integerBounds++}
 return {status:"PASS",exceptions,primeRoots,oddLabels,radicalBounds,integerBounds};
}
console.log(JSON.stringify(verify(),null,2));

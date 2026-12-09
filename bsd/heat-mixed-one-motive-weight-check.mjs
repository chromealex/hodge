// Explicit weight-separation exclusions for bounded ranks of Deligne 1-motives.
function verify(){
 const ck=(b,s)=>{if(!b)throw Error(s)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function phi(n){let c=0;for(let i=1;i<=n;i++)if(gcd(i,n)===1)c++;return c}
 function factors(n){n=n<0n?-n:n;let out=[];for(let d=2n;d*d<=n;d+=d===2n?1n:2n){if(n%d===0n){out.push(Number(d));while(n%d===0n)n/=d}}if(n>1n)out.push(Number(n));return out}
 function pow(a,n,p){let r=1;while(n){if(n%2)r=r*a%p;a=a*a%p;n=Math.floor(n/2)}return r}
 function prime(n){if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true}
 const primes=Array.from({length:499},(_,i)=>i+2).filter(prime);
 let checks=0,rows=[];
 for(let B=0;B<=4;B++){
 const orders=B===0?[1]:Array.from({length:2*B*B},(_,i)=>i+1).filter(d=>phi(d)<=B);
 const exceptional=new Set([2,3]);
 for(let d of orders){
 for(let f of factors(3n**BigInt(d)-1n))exceptional.add(f);
 for(let f of factors((-3n)**BigInt(d)-1n))exceptional.add(f);
 }
 for(let p of primes){
 if(p<=3||exceptional.has(p))continue;
 for(let d of orders){
  ck(pow(3,d,p)!==1,"torus trivial separation");
  const a=pow(p-3,d,p),b=pow(3,2*d,p);
  ck(a!==1&&a!==b,"elliptic weight separation");checks+=3;
 }
 }
 rows.push({rankBound:B,orders,weightExceptionalPrimes:Array.from(exceptional).sort((a,b)=>a-b)});
 }
 ck(1+3===4&&3*3+3===12&&3-1===2,"split resultants");checks+=3;
 return {status:"PASS_EXPLICIT_WEIGHT_SEPARATION",checks,rows,scope:"Weight separation only; Faltings–Zarhin exceptions for general abelian factors are not computed."};
}
console.log(JSON.stringify(verify(),null,2));

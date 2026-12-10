function cert(){
const p=61, M=p*p,mod=(a,m)=>(a%m+m)%m,ck=(b,s)=>{if(!b)throw Error(s)};
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function pow(a,n,m){let r=1;a=mod(a,m);while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r}
function canon(c,d){let k=1024;for(let u=1;u<32;u+=2)k=Math.min(k,32*mod(c*u,32)+mod(d*u,32));return k}
const P=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(i>>5,i%32)))].sort((a,b)=>a-b);
const vec=[-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1];
const I=new Map(P.map((x,i)=>[x,vec[i]])),tab=Array.from({length:1024},(_,i)=>I.get(canon(i>>5,i%32))||0);
function sym(a,b){a=mod(a,b);let g=gcd(a,b);a/=g;b/=g;let k0=1,k1=0,out=0,s=1;while(b){let q=Math.floor(a/b),k=q*k1+k0;out+=tab[32*((s*k)&31)+(k1&31)];[a,b]=[b,a%b];[k0,k1]=[k1,k];s=-s}return out}
function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
const chi=Array.from({length:136},(_,u)=>u).filter(u=>gcd(u,136)===1).map(u=>[u,jac(136,u)]);
function twist(a,b){let r=0;for(let [u,v] of chi)r+=v*sym(a*136+u*b,b*136);return r}
ck(twist(0,1)===0&&sym(0,1)===1,"symbol normal");
let ap=0;for(let x=0;x<p;x++){let v=mod(x*x*x-1156*x,p);if(v)ap-=pow(v,(p-1)/2,p)===1?1:-1}
ck(ap===-10,"trace");
const ai=pow(ap,p-2,p), bins=Array(p).fill(0),low=Array.from({length:p},(_,a)=>twist(a,p));
for(let a=1;a<M;a++)if(a%p){let j=mod(-(pow(a,p-1,M)-1)/p,p);bins[j]=mod(bins[j]+ai**2*twist(a,M)-ai**3*low[a%p],p)}
const coeff=Array(p).fill(0);
for(let j=0;j<p;j++){let b=1;for(let k=0;k<=j;k++){coeff[k]=mod(coeff[k]+bins[j]*b,p);b=mod(b*(j-k)*pow(k+1,p-2,p),p)}}
let lambda=coeff.findIndex(x=>x!==0);ck(lambda===4&&coeff[4]===46,"lambda certificate");return {p,ap,bins,coeff,lambda,mu:0}
}
function checkNorm(){
let p=61n,checks=0;
for(let a of [-2n,0n,1n,7n])for(let b of [1n,2n,60n,62n])for(let n=1;n<=6;n++){
let m=p**BigInt(n+1),q=p**BigInt(n),mod=x=>(x%m+m)%m,I=[1n,0n,0n,1n],Z=[0n,0n,0n,0n],T=[0n,-p*b,1n,-p*a],G=T.map((x,i)=>mod(x+I[i]));
const add=(A,B)=>A.map((v,i)=>mod(v+B[i])),mul=(A,B)=>[0,1,2,3].map(i=>mod(A[i&2]*B[i&1]+A[(i&2)+1]*B[(i&1)+2]));
function gp(k){if(!k)return [I,Z];let [A,S]=gp(k>>1n);let B=mul(A,A),U=add(S,mul(A,S));return k&1n?[mul(B,G),add(U,B)]:[B,U]}
let [_,V]=gp(q);if(!V.every(x=>x%q===0n))throw Error("norm divisibility");let [x,y,z,w]=V.map(v=>v/q);if((x*w-y*z)%p===0n)throw Error("norm unit");checks++}
return checks
}
console.log(JSON.stringify({status:'PASS_EXACT_61_LAMBDA_AND_NORM',analytic:cert(),syntheticNormChecks:checkNorm()},null,2));

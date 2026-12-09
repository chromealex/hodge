// AR26 exact BigInt regression; synthetic conics only.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function sqrt(n){let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){const m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a}
 function sf(n){for(let p=2n;p*p<=n;p++)if(n%(p*p)===0n)return false;return true}
 function power2(n){return n>0n&&(n&(n-1n))===0n}
 function log2(n){let r=0n;while(n>1n){n>>=1n;r++}return r}
 function prime(n){if(n<2)return false;for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true}
 function normExists(a,b,m){const T=4n*2n**m;for(let w=1n;a*b*w*w<T;w+=2n){const z2=T-a*b*w*w,z=sqrt(z2);if(z*z===z2&&z%2n===1n)return true}return false}
 function primitivePart(n,s){n=abs(n);while(true){const g=gcd(n,s);if(g===1n)return n;n/=g}}
 function seq(S,P,max){let l=[0n,1n,1n,S-P,S-2n*P];for(let j=5;j<=max;j++)l.push((S-2n*P)*l[j-2]-P*P*l[j-4]);return l}
 let conic=0,orders=0,normSearches=0,recurrence=0,eligible=0,divisibility=0,budgetChecks=0,exceptions=0;
 const seeds=new Map();
 for(let a=3n;a<=31n;a+=2n)for(let b=a+2n;b<=35n;b+=2n){
 if(!sf(a)||!sf(b)||gcd(a,b)!==1n||(a*b)%8n!==7n)continue;
 for(let x=1n;x<=17n;x+=2n)for(let y=1n;y<=17n;y+=2n){
 const H=a*x*x+b*y*y;if(!power2(H)||gcd(a*x,b*y)!==1n)continue;
 const n=log2(H)-2n,k0=a+","+b;conic++;
 const old=seeds.get(k0);if(!old||n<old.n)seeds.set(k0,{a,b,x,y,n});
 }}
 for(const {a,b,x,y,n} of seeds.values()){
 // Since these seeds are from a bounded grid, determine actual least norm by exact norm search.
 let m=0n;for(let d=1n;d<=2n*n;d++){if(2n*n%d!==0n)continue;normSearches++;if(normExists(a,b,d)){m=d;break}}
 assert(m>0n&&m%2n===0n&&n%(m)===m/2n,"ideal order norm criterion");orders++;
 const n0=m/2n;if(n!==n0)continue;
 const P=2n**n,S=a*x*x,T=-b*y*y,disc=a*b*x*x*y*y;
 const max=105, l=seq(S,P,max),h=seq(T,-P,max);
 let X=x,Y=y;
 for(let k=1;k<=max;k+=2){
 assert(abs(X)===abs(x*h[k])&&abs(Y)===abs(y*l[k]),"paired recurrences");
 assert(a*X*X+b*Y*Y===2n**(n*BigInt(k)+2n)&&gcd(a*X,b*Y)===1n,"primitive norm");recurrence++;
 const f=a*x*x-b*y*y;
 const nx=f*X-2n*b*x*y*Y,ny=f*Y+2n*a*x*y*X;
 assert(nx%4n===0n&&ny%4n===0n,"integral recurrence");X=nx/4n;Y=ny/4n;
 }
 for(const v of [l,h]){
 let previous=disc;const fresh=new Map();
 for(let j=1;j<=max;j++){assert(v[j]!==0n,"nonzero Lehmer term");
 if(j%2===1&&(j>30||(j>13&&prime(j)))){const p=primitivePart(v[j],previous);assert(p>1n&&gcd(p,disc)===1n,"primitive part");fresh.set(j,p);eligible++}
 previous*=abs(v[j]);
 }
 for(let k=1;k<=max;k+=2){let product=1n,count=0;
 for(const [j,p] of fresh){if(k%j!==0)continue;assert(v[k]%v[j]===0n,"divisor sequence");divisibility++;assert(gcd(product,p)===1n,"distinct primitive support");product*=p;count++}
 assert(v[k]%product===0n,"simultaneous budget divisor");if(count>0)budgetChecks++;
 }
 }
 }
 for(const [a,b,x,M,n] of [[5n,3n,19n,5n,9n],[3n,5n,1n,3n,5n],[11n,5n,19n,3n,10n],[13n,3n,1n,5n,6n]]){assert(a*x*x+b**M===2n**(n+2n)&&x%a!==0n,"Li exception and valuation one");exceptions++}
 assert(orders>0&&eligible>0&&budgetChecks>0,"branch coverage");
 return {status:"PASS",conic,orders,normSearches,recurrence,eligible,divisibility,budgetChecks,exceptions};
}
console.log(JSON.stringify(verify(),null,2));

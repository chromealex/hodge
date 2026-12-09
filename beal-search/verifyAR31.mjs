// AR31 exact BigInt regression and bounded branch resolution.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function lcm(a,b){return a/gcd(a,b)*b}
 function frac(a,b){if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
 function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
 function mul(a,b){return frac(a[0]*b[0],a[1]*b[1])}
 function pmul(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
 function ppow(a,n){let r=[1n];while(n){if(n&1n)r=pmul(r,a);n>>=1n;if(n)a=pmul(a,a)}return r}
 function peval(a,x){let s=0n;for(let i=a.length-1;i>=0;i--)s=s*x+a[i];return s}
 function root(n,e){let lo=0n,hi=1n;while(hi**e<=n)hi*=2n;while(hi-lo>1n){let m=(hi+lo)/2n;if(m**e<=n)lo=m;else hi=m}return lo}
 function mod(a,m){return (a%m+m)%m}
 function powmod(a,e,m){let r=1n;a=mod(a,m);while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r}
 function bits(n){let b=0;while(n){n>>=1n;b++}return b}
 const primes=[3n,5n,7n,11n,13n,17n,19n,23n,29n,31n];
 let pairs=0,coefficients=0,formalChecks=0,congruence=0,finiteChecks=0,perfectHits=0,maxS=0,maxBoundBits=0,upperBoundChecks=0;
 const summaries=[];
 for(const p of primes)for(const q of primes){
 if(p<=q)continue;
 const d=Number(p/q),k=d+1,coef=[[1n,1n]];let C=1n;
 for(let i=1;i<=d;i++){
 const j=BigInt(i);
 const a=mul(coef[i-1],frac(-(p-q*(j-1n)),q*j));
 assert(a[1]%2n===1n,"odd denominator");C=lcm(C,a[1]);coef.push(a);coefficients++;
 }
 const P=coef.map(([a,b])=>a*(C/b)),S=C+P.reduce((a,b)=>a+abs(b),0n),Cq=C**q;
 const T=ppow([1n,-1n],p),Pq=ppow(P,q);
 for(let i=0;i<k;i++){assert((Pq[i]||0n)===Cq*T[i],"formal root coefficient");formalChecks++}
 // F_p(t) = t^p + (1-t)^p for odd p.
 const F=[...T];F[Number(p)]+=1n;
 while(F.length>1&&F[F.length-1]===0n)F.pop();
 const G=Array(Math.max(F.length,Pq.length)).fill(0n).map((_,i)=>Cq*(F[i]||0n)-(Pq[i]||0n));
 while(G.length>1&&G[G.length-1]===0n)G.pop();
 assert(G.some(x=>x!==0n)&&F.length===Number(p)&&F[F.length-1]===p,"nonzero polynomial");
 const R=1n+G.slice(0,-1).reduce((a,b)=>a+abs(b),0n),V=S**q,W=V>R?V:R,lim=bits(W)-1;
 maxS=Math.max(maxS,lim);maxBoundBits=Math.max(maxBoundBits,bits(W));
 for(const U of [2n,4n,8n,16n,32n,64n,2n**BigInt(lim+1)]){
 const M=U**BigInt(k),Pval=peval(P,U),fval=U**p-(U-1n)**p;
 assert(mod(Pval**q-Cq*fval,M)===0n,"modular root identity");congruence++;
 if(U>W){assert(peval(G,U)!==0n,"polynomial root bound");assert(S**q*U**p<U**(BigInt(k)*q),"size threshold");upperBoundChecks++}
 }
 let checked=0;
 for(let s=2;s<=lim;s++){
 const U=2n**BigInt(s),Fval=U**p-(U-1n)**p,B=root(Fval,q);
 assert(U<=W&&B**q<=Fval&&(B+1n)**q>Fval,"exact root check");
 if(B**q===Fval)perfectHits++;
 checked++;finiteChecks++;
 }
 summaries.push({p:Number(p),q:Number(q),maxS:lim,checked});pairs++;
 }
 assert(perfectHits===0,"finite branch hit");
 let smallerPairs=0,smallerFixtures=0;
 for(const p of primes)for(const q of primes){if(p>=q)continue;smallerPairs++;
 for(let s=2n;s<=7n;s++){const U=2n**s,F=U**p-(U-1n)**p;assert(F%U===1n&&F<U**q,"smaller exponent bound");
 for(let B=1n;B<U;B+=2n)if(powmod(B,q,U)===1n)assert(B===1n,"odd-power injectivity");
 smallerFixtures++}}
 return {status:"PASS",pairs,smallerPairs,coefficients,formalChecks,congruence,finiteChecks,perfectHits,maxS,maxBoundBits,upperBoundChecks,smallerFixtures,summaries};
}
console.log(JSON.stringify(verify(),null,2));

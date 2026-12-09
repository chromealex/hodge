// AR29 exact bounded regression; ordinary dyadic sums only.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function val(n,p){if(n<0n)n=-n;assert(n!==0n,"zero valuation");let e=0n;while(n%p===0n){n/=p;e++}return e}
 function sqrt(n){let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){let c=(a+b)/2n;if(c*c<=n)a=c;else b=c}return a}
 function factor(n){let f=[];for(let p=2n;p*p<=n;p++){let e=0n;while(n%p===0n){n/=p;e++}if(e)f.push([p,e])}if(n>1n)f.push([n,1n]);return f}
 function mul(a,b,D){const z=a[0]*b[0]-D*a[1]*b[1],w=a[0]*b[1]+a[1]*b[0];assert(z%2n===0n&&w%2n===0n,"integral product");return [z/2n,w/2n]}
 function pow(a,n,D){let v=[2n,0n];while(n){if(n&1n)v=mul(v,a,D);a=mul(a,a,D);n>>=1n}return v}
 function normSearch(D,n,f){const T=4n*2n**n;for(let w=f;D*w*w<T;w+=2n*f){const z=sqrt(T-D*w*w);if(z%2n===1n&&z*z+D*w*w===T)return [z,w]}return null}
 function firstNorm(D,N,f){for(let j=1n;j<=N;j++)if(N%j===0n){const a=normSearch(D,j,f);if(a)return [j,a]}return null}
 function chi(D,p){if(D%p===0n)return 0n;let a=(((-D)%p)+p)%p,n=(p-1n)/2n,x=1n;while(n){if(n&1n)x=x*a%p;a=a*a%p;n>>=1n}return x===1n?1n:-1n}
 let sums=0,orderChecks=0,nonleast=0,plateauChecks=0,periods=0,lifting=0,ramified=0,split=0,inert=0,powerChecks=0,least=0;
 const seeds=new Map();
 for(let r=3n;r<=11n;r++){const H=2n**r,N=2n*(r-2n);
 for(let X=3n;2n*X<H;X+=2n){const Y=H-X;const fs=factor(X*Y);let D=1n,w=1n;for(const [p,e] of fs){if(e%2n)D*=p;w*=p**(e/2n)}
 const z=(Y-X)/2n;assert(D%8n===7n&&z*z+D*w*w===2n**(N+2n)&&gcd(X,Y)===1n,"norm construction");sums++;
 const order=firstNorm(D,N,w);assert(order&&order[0]===N,"exact conductor order");orderChecks++;
 const max=firstNorm(D,N,1n);assert(max,"maximal order");const [m,gamma]=max;
 if(m!==N)nonleast++;else least++;
 if(!seeds.has(String(D)))seeds.set(String(D),{D,m,gamma});
 for(const [p,e] of fs){const a=val(w,p),d=D%p===0n?1n:0n;assert(e===d+2n*a,"valuation reconstruction");assert((X%p===0n)!==(Y%p===0n),"unique leg");powerChecks++}
 // Check plateau for a divisor of the actual conductor against powers of the maximal generator.
 if(w>1n){const [l,s]=factor(w)[0],f=l**s;const found=firstNorm(D,N,f);assert(found,"subconductor order");const n=found[0];assert(n%m===0n,"projection");const c=pow(gamma,n/m,D);assert(c[1]%f===0n,"scalar at order");if(n===m)assert(gamma[1]%f===0n,"plateau");plateauChecks++}
 }}
 // Sample seed fields from ordinary sums, not a separate discriminant sweep.
 for(const {D,m,gamma} of [...seeds.values()].slice(0,40)){
 for(const l of [3n,5n,7n,11n,13n]){
 const q=l-chi(D,l);let e=0n;
 for(let j=1n;j<=q;j++){if(pow(gamma,j,D)[1]%l===0n){e=j;break}}
 assert(e>0n&&q%e===0n,"residue quotient order");periods++;
 const ch=chi(D,l);if(ch===0n)ramified++;else if(ch===1n)split++;else inert++;
 const h=val(pow(gamma,e,D)[1],l);
 for(const n of [1n,2n,3n,l,l*l]){assert(val(pow(gamma,e*n,D)[1],l)===h+val(n,l),"local lifting");lifting++}
 // Direct period at l^2, checked independently by sequential multiplication modulo l^2
 // with denominator 2 invertible; use numerator representation.
 const M=l*l,inv2=(M+1n)/2n;const mod=x=>(x%M+M)%M;
 let cur=[2n,0n],direct=0n;for(let j=1n;j<=q*l;j++){
 const z=mod((cur[0]*gamma[0]-D*cur[1]*gamma[1])*inv2),w=mod((cur[0]*gamma[1]+cur[1]*gamma[0])*inv2);cur=[z,w];if(w===0n){direct=j;break}}
 assert(direct===e*l**(h<2n?2n-h:0n),"direct local order");lifting++;
 }}
 assert(nonleast>0&&least>0&&ramified>0&&split>0&&inert>0&&plateauChecks>0,"branch coverage");
 return {status:"PASS",sums,orderChecks,least,nonleast,plateauChecks,periods,lifting,ramified,split,inert,powerChecks};
}
console.log(JSON.stringify(verify(),null,2));

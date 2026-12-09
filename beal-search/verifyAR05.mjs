// Exact bounded integer regression for AR05. No approximate roots.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function factors(n){const f=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++}if(e)f.push([p,e])}if(n>1)f.push([n,1]);return f}
function depth(n){return factors(n).reduce((a,[p,e])=>gcd(a,e),0)}
function full(N){const out=[];for(let d=3;d<N;d+=2)if(N%d===0&&depth(d)>=3)out.push(d);return out}
function compressed(N){const f=factors(N).filter(([p,e])=>p%2&&e>=3), out=new Set();
for(const [p,e] of f)if(e>=4)out.add(p**4);
function walk(start,root,left){if(root>1)out.add(root**3);if(!left)return;for(let i=start;i<f.length;i++){const [p,e]=f[i];if(N%(root*p)**3===0)walk(i,root*p,left-1)}}
walk(0,1,3);return [...out].filter(d=>d<N)}
function minimum(x,N,ds,cap){let h=Infinity;for(const d of ds){const limit=Math.min(cap,Math.floor((2*x+N-2*d-1)/x));for(let m=1;m<=limit;m++){if(gcd(m,d)!==1)continue;const b=m*x+d,c=b+d;if((m%2?b:c)%8===0){h=Math.min(h,c);break}}}return h}
let inputs=0,positive=0,divisors=0,covered=0,representatives=0;
for(let N=1;N<=5000;N++){const a=full(N),b=compressed(N);for(const d of a){divisors++;assert(b.some(D=>d%D===0&&D%8===d%8),'divisor coverage '+N+' '+d);covered++}
for(let x=1;x<=31;x++){if(gcd(x,N)!==1)continue;const y=x+N,H=x+y,even=x%2===0?x:y%2===0?y:H;if(even%8)continue;inputs++;
const h=x%2?minimum(x,N,a,Infinity):Infinity,k=x%2?minimum(x,N,b,63):Infinity;
assert(h===k,'minimum '+[x,N,h,k]);if(h<Infinity)positive++}}
for(const ps of [[3],[5],[3,5],[3,5,7],[3,7,11],[5,7,11],[11,13,17]])for(const r of [1,2,3,5,6,7]){let m=r;while(gcd(m,ps.reduce((a,b)=>a*b,1))!==1)m+=8;assert(m<=63,'representative');representatives++}
const sharp=3**3*5**3*7**3;assert(compressed(2*sharp).includes(sharp),'three factors necessary for this residue');
console.log(JSON.stringify({status:'PASS',inputs,positive,divisors,covered,representatives,threeFactorFixture:sharp},null,2));

// Exact modular replay; no dependencies.
function check(){
const A=-1156n, ck=(v,s)=>{if(!v)throw Error(s)};
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2}
function count(p){const sq=new Set();for(let x=1;x<p;x++)sq.add(x*x%p);let n=p+1;for(let x=0;x<p;x++){let v=((x*x*x-1156*x)%p+p)%p;if(v)n+=sq.has(v)?1:-1}return n}
function psi(n,x,y,m){const mod=a=>(a%m+m)%m;function pow(a,k){let r=1n;for(;k>0n;k>>=1n,a=mod(a*a))if(k&1n)r=mod(r*a);return r}function inv(a){let b=m,u=1n,v=0n; a=mod(a);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"nonunit");return mod(u)}
const d=inv(2n*y),cache=new Map([[0,0n],[1,1n],[2,mod(2n*y)],[3,mod(3n*x**4n+6n*A*x*x-A*A)],[4,mod(4n*y*(x**6n+5n*A*x**4n-5n*A*A*x*x-A**3n))]]);
function f(n){if(cache.has(n))return cache.get(n);let k=Math.floor(n/2),r=n%2?f(k+2)*f(k)**3n-f(k-1)*f(k+1)**3n:f(k)*d*(f(k+2)*f(k-1)**2n-f(k-2)*f(k+1)**2n);r=mod(r);cache.set(n,r);return r}return f(n)}
let tested=0,ordinary=0,inert=0,one=[],two=[],both=[],five=null;
for(let p=5;p<=5000;p++){if(!prime(p)||p===17)continue;const N=count(p),P=BigInt(p),m=P*P;ck(N%4===0&&N%p!==0,"point count");if(p%4===3)ck(N===p+1,"inert trace");let b=psi(N,-2n,48n,m);ck(b%P===0n,"P2 reduction");tested++;if(p%4===1)ordinary++;else inert++;if(p===5){five=Number(b);ck(b!==0n,"P2 at 5");continue}let a=psi(N,-16n,120n,m);ck(a%P===0n,"P1 reduction");if(a===0n)one.push([p,N,Number(b/P)]);if(b===0n)two.push([p,N,Number(a/P)]);if(a===0n&&b===0n)both.push(p)}
ck(tested===666&&ordinary===328&&inert===338&&five===20&&JSON.stringify(one)==="[[109,104,77]]"&&JSON.stringify(two)==="[[13,20,7]]"&&both.length===0,"regression");return {status:"PASS_LOCAL_PRIMITIVITY",tested,ordinary,inert,five,one,two,both};
}
console.log(JSON.stringify(check(),null,2));

function run() {
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 function inverse(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}assert(a===1n,"nonunit");return mod(u,m)}
 function pointCount(p){const sq=new Set();for(let x=0;x<p;x++)sq.add(x*x%p);let n=1;for(let x=0;x<p;x++){const y=Number(mod(BigInt(x)**3n-1156n*BigInt(x),BigInt(p)));n+=y===0?1:sq.has(y)?2:0}return n}
 function normalizedLog(p,n,x,y){
  p=BigInt(p);x=BigInt(x);y=BigInt(y);const m=p*p,A=-1156n, psi2=mod(2n*y,m), h=mod(psi2**4n,m);
  const a=new Map([[0,0n],[1,1n],[2,1n],[3,mod(3n*x**4n+6n*A*x*x-A*A,m)],[4,mod(2n*(x**6n+5n*A*x**4n-5n*A*A*x*x-A**3n),m)]]);
  function q(j){if(a.has(j))return a.get(j);let k=Math.floor(j/2),r;if(j%2){const left=q(k+2)*q(k)**3n,right=q(k-1)*q(k+1)**3n;r=k%2?left-h*right:h*left-right}else{r=q(k)*(q(k+2)*q(k-1)**2n-q(k-2)*q(k+1)**2n)}r=mod(r,m);a.set(j,r);return r}
  const psi=j=>mod(q(j)*(j%2?1n:psi2),m);
  assert(n%2===0&&n>=4,"even n");
  const w=mod((q(n+2)*q(n-1)**2n-q(n-2)*q(n+1)**2n)*inverse(2n,m),m);
  const z=psi(n),f=mod(x*z*z-psi(n+1)*psi(n-1),m);
  assert(z%p===0n&&f%p!==0n&&w%p!==0n,"projective coordinates");
  const t=mod(-f*z*inverse(w,m),m);assert(t%p===0n,"formal parameter");
  return Number(mod((t/p)*inverse(BigInt(n),p),p));
 }
 let rows=[];for(let p=5;p<=2000;p+=4){if(p===17)continue;let prime=true;for(let q=2;q*q<=p;q++)if(p%q===0){prime=false;break}if(!prime)continue;const n=pointCount(p);assert(n%4===0&&n%p!==0,"point count");let a=normalizedLog(p,n,-2,48),b=normalizedLog(p,n,-16,120);rows.push({p,n,a,b,rank:a||b?1:0})}
 assert(rows.length===146,"coverage");
 return {status:"PASS_EXACT_MOD_P2",rows,primeCount:rows.length,rankZero:rows.filter(r=>!r.rank).map(r=>r.p),rankOne:rows.filter(r=>r.rank).length};
}
console.log(JSON.stringify(run(), null, 2));

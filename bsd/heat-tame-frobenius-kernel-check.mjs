// Exact finite-field derivative comparison; not a theta computation.
function verify(){
 const rows=[];let checks=0;const ok=(b,msg)=>{if(!b)throw Error(msg);checks++};
 for(const q0 of [5,13,29,41,53,61,89,113,157,197,241,281,353,401,421,521,541]){
  const q=BigInt(q0),m=x=>(x%q+q)%q,A=m(-1156n);
  const c=x=>[m(x),0n],add=(a,b)=>[m(a[0]+b[0]),m(a[1]+b[1])],sub=(a,b)=>[m(a[0]-b[0]),m(a[1]-b[1])],mul=(a,b)=>[m(a[0]*b[0]),m(a[0]*b[1]+a[1]*b[0])];
  const pow=(a,n)=>{let r=1n;a=m(a);while(n){if(n&1n)r=m(r*a);a=m(a*a);n>>=1n}return r};
  const power=(a,n)=>{let r=c(1n);while(n){if(n&1n)r=mul(r,a);a=mul(a,a);n>>=1n}return r};
  const f=x=>m(x*x*x+A*x);
  const ys=new Map();for(let y=0n;y<q;y++){const v=m(y*y);if(!ys.has(v))ys.set(v,[]);ys.get(v).push(y)}
  const roots=[],points=[];for(let x=0n;x<q;x++){const y=ys.get(f(x))||[];if(y.length===2)roots.push(x);for(const v of y)points.push([x,v]);}
  const N=BigInt(points.length+1);ok(N%4n===0n&&N%q!==0n&&BigInt(roots.length)===(N-4n)/2n,"degree");
  function psi(P,n){const [x0,y0]=P,x=[x0,m(2n*y0)],y=[y0,m(3n*x0*x0+A)],yy=mul(c(2n),y),w=power(yy,4n),x2=power(x,2n),x4=power(x,4n),x6=power(x,6n),a2=A*A;
   const memo=new Map([[0n,c(0n)],[1n,c(1n)],[2n,c(1n)],[3n,sub(add(mul(c(3n),x4),mul(c(6n*A),x2)),c(a2))],[4n,mul(c(2n),sub(sub(add(x6,mul(c(5n*A),x4)),mul(c(5n*a2),x2)),c(a2*A)))]]);
   function g(k){if(memo.has(k))return memo.get(k);const t=k/2n;let r;if(k%2n){let L=mul(g(t+2n),power(g(t),3n)),R=mul(g(t-1n),power(g(t+1n),3n));if(t%2n)R=mul(R,w);else L=mul(L,w);r=sub(L,R)}else r=mul(g(t),sub(mul(g(t+2n),power(g(t-1n),2n)),mul(g(t-2n),power(g(t+1n),2n))));memo.set(k,r);return r}
   return n%2n?g(n):mul(yy,g(n));
  }
  let two=0;
  for(const [x,y] of points){
   let H=[1n,0n];for(const u of roots)H=mul(H,[m(x-u),m(2n*y)]);
   const F=mul([m(-y),m(-3n*x*x-A)],H);
   ok(F[0]===0n&&F[1]!==0n,"simple rational kernel root");
   const [v,d]=psi([x,y],N);
   ok(v===0n&&d===m(-N*pow(F[1],N)),"exact signed derivative identity");
   if(y===0n)two++;
   const inv=pow(F[1],q-2n);
   ok(m(N*pow(d,q-2n))===m(-pow(inv,N)),"unit identity");
  }
  rows.push({q:q0,N:Number(N),roots:roots.length,points:points.length,two});
 }
 return {status:"PASS",checks,points:rows.reduce((s,r)=>s+r.points,0),rows};
}
console.log(JSON.stringify(verify(),null,2));

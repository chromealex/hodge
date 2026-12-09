// Exact finite-field checks, not a theta evaluation.
function verify(){
 const rows=[];let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const mod=(a,q)=>(a%q+q)%q;
 const pow=(a,n,q)=>{let r=1n;a=mod(a,q);while(n){if(n&1n)r=r*a%q;a=a*a%q;n>>=1n}return r};
 const inv=(a,q)=>{ok(mod(a,q)!==0n,"inverse");return pow(a,q-2n,q)};
 const fixtures=[[5,41],[5,61],[5,241],[5,281],[5,401],[5,421],[5,541],[7,29],[7,113],[7,197],[7,281],[7,337],[7,421],[7,449],[11,89],[11,353],[11,397],[13,53],[13,157],[13,313],[13,521],[5,101],[5,181]];
 for(const [p0,q0] of fixtures){
  const p=BigInt(p0),q=BigInt(q0),m=a=>mod(a,q),A=m(-1156n);
  let N=1n;const ys=new Map();for(let y=0n;y<q;y++){const v=m(y*y);if(!ys.has(v))ys.set(v,[]);ys.get(v).push(y)}
  for(let x=0n;x<q;x++)N+=BigInt((ys.get(m(x*x*x+A*x))||[]).length);
  if(N%p===0n)continue;
  ok((q-1n)%p===0n&&N%q!==0n&&N%2n===0n,"admissibility");
  function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&m(y+v)===0n)return null;let s=x===u?m((3n*x*x+A)*inv(2n*y,q)):m((v-y)*inv(u-x,q));let xx=m(s*s-x-u);return [xx,m(s*(x-xx)-y)]}
  function mul(P,n){let R=null;while(n){if(n&1n)R=add(R,P);n>>=1n;if(n)P=add(P,P)}return R}
  const C=x=>[m(x),0n],plus=(a,b)=>[m(a[0]+b[0]),m(a[1]+b[1])],sub=(a,b)=>[m(a[0]-b[0]),m(a[1]-b[1])],times=(a,b)=>[m(a[0]*b[0]),m(a[0]*b[1]+a[1]*b[0])],power=(a,n)=>{let r=C(1n);while(n){if(n&1n)r=times(r,a);a=times(a,a);n>>=1n}return r};
  function psi(P,n){const [x0,y0]=P,x=[x0,m(2n*y0)],y=[y0,m(3n*x0*x0+A)],yy=times(C(2n),y),w=power(yy,4n),x2=power(x,2n),x4=power(x,4n),x6=power(x,6n),a2=A*A;
   const memo=new Map([[0n,C(0n)],[1n,C(1n)],[2n,C(1n)],[3n,sub(plus(times(C(3n),x4),times(C(6n*A),x2)),C(a2))],[4n,times(C(2n),sub(sub(plus(x6,times(C(5n*A),x4)),times(C(5n*a2),x2)),C(a2*A)))]]);
   function f(k){if(memo.has(k))return memo.get(k);const t=k/2n;let r;if(k%2n){let L=times(f(t+2n),power(f(t),3n)),R=times(f(t-1n),power(f(t+1n),3n));if(t%2n)R=times(R,w);else L=times(L,w);r=sub(L,R)}else r=times(f(t),sub(times(f(t+2n),power(f(t-1n),2n)),times(f(t-2n),power(f(t+1n),2n))));memo.set(k,r);return r}
   return n%2n?f(n):times(yy,f(n));
  }
  let done=0,twos=0;
  function euclid(a,n){let b=n,u=1n,v=0n;while(b){let k=a/b;[a,b]=[b,a%b];[u,v]=[v,u-k*v]}ok(a===1n,"coprime");return mod(u,n)}
  for(let x=0n;x<q;x++)for(const y of ys.get(m(x*x*x+A*x))||[]){if(done>=24&&y!==0n)continue;
   const X=[x,y],Y=mul(X,euclid(p,N));ok(Y!==null&&mul(X,N)===null,"torsion");
   const back=mul(Y,p);ok(back&&back[0]===x&&back[1]===y,"division");
   const [f,d]=psi(X,N);ok(f===0n&&d!==0n,"simple zero");
   const W=m(N*inv(d,q)),u=psi(Y,p)[0];ok(u!==0n,"unit");
   const k=(q-1n)/p;ok(pow(W,k,q)===pow(u,N*N*k,q),"prime-independent local unit");done++;if(!y)twos++;
  }
  rows.push({p:p0,q:q0,N:Number(N),points:done,twoTorsion:twos});
 }
 return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(verify(),null,2));

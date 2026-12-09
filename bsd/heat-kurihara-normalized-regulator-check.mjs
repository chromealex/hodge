// Exact finite-field identities, not global modular-symbol or Sha tests.
function verify(){
 let checks=0; const ok=(v,s)=>{if(!v)throw Error(s);checks++};
 const prime=q=>{for(let d=2;d*d<=q;d++)if(q%d===0)return false;return q>=2};
 const rows=[];
 for(const p of [5,7,11,13]){
  let q=1+2*p**3;while(!prime(q))q+=2*p**3;
  const Q=BigInt(q),m=x=>(x%Q+Q)%Q,pow=(a,n)=>{let r=1n;a=m(a);while(n){if(n&1n)r=m(r*a);a=m(a*a);n>>=1n}return r},inv=a=>{ok(m(a)!==0n,"inverse");return pow(a,Q-2n)};
  const sq=new Map();for(let y=0n;y<Q;y++){let x=m(y*y);if(!sq.has(x))sq.set(x,[]);sq.get(x).push(y)}
  let fixtures=0;
  for(let a=-4;a<=4&&fixtures<3;a++)for(let b=1;b<=8&&fixtures<3;b++){
   let A=BigInt(a),B=BigInt(b);if(!m(4n*A**3n+27n*B*B))continue;
   const f=x=>m(x*x*x+A*x+B);let N=1;
   for(let x=0n;x<Q;x++)N+=(sq.get(f(x))||[]).length;
   if(N%p||N%(p*p)===0)continue;
   function add(P,R){if(!P)return R;if(!R)return P;let [x,y]=P,[u,v]=R;if(x===u&&m(y+v)===0n)return null;let s=x===u?m((3n*x*x+A)*inv(2n*y)):m((v-y)*inv(u-x));let t=m(s*s-x-u);return [t,m(s*(x-t)-y)]}
   function mul(P,n){let R=null;while(n){if(n&1n)R=add(R,P);n>>=1n;if(n)P=add(P,P)}return R}
   let T=null,aux=null;
   for(let x=0n;x<Q&&(!T||!aux);x++)for(const y of sq.get(f(x))||[]){const P=[x,y];const C=mul(P,BigInt(N/p));if(!T&&C)T=C;if(!aux&&mul(P,BigInt(p)))aux=P;}
   ok(T&&aux&&mul(T,BigInt(p))===null,"cyclic kernel");
   const roots=[];for(let j=1;j<=(p-1)/2;j++)roots.push(mul(T,BigInt(j))[0]);
   const F=P=>roots.reduce((v,u)=>m(v*(P[0]-u)),1n);
   function D(P){let x=P[0],y=P[1],v=1n,d=0n;for(const u of roots){d=m(d*(x-u)+v);v=m(v*(x-u))}ok(v===0n,"kernel root");return m(2n*y*d)}
   const c=x=>[m(x),0n],plus=(a,b)=>[m(a[0]+b[0]),m(a[1]+b[1])],sub=(a,b)=>[m(a[0]-b[0]),m(a[1]-b[1])],times=(a,b)=>[m(a[0]*b[0]),m(a[0]*b[1]+a[1]*b[0])],power=(a,n)=>{let r=c(1n);while(n){if(n&1n)r=times(r,a);a=times(a,a);n>>=1n}return r},inverse=a=>{const z=inv(a[0]);return [z,m(-a[1]*z*z)]};
   function psi(P,n){let x=[P[0],m(2n*P[1])],y=[P[1],m(3n*P[0]*P[0]+A)],yy=times(c(2n),y),iy=inverse(yy);
    let x2=power(x,2n),x3=power(x,3n),x4=power(x,4n),x6=power(x,6n);
    let M=new Map([[0n,c(0n)],[1n,c(1n)],[2n,yy],[3n,sub(plus(plus(times(c(3n),x4),times(c(6n*A),x2)),times(c(12n*B),x)),c(A*A))],[4n,times(times(c(4n),y),sub(sub(plus(plus(x6,times(c(5n*A),x4)),times(c(20n*B),x3)),times(c(5n*A*A),x2)),plus(times(c(4n*A*B),x),c(8n*B*B+A**3n))))]]);
    function v(k){if(M.has(k))return M.get(k);let t=k/2n,r;if(k%2n)r=sub(times(v(t+2n),power(v(t),3n)),times(v(t-1n),power(v(t+1n),3n)));else r=times(times(v(t),iy),sub(times(v(t+2n),power(v(t-1n),2n)),times(v(t-2n),power(v(t+1n),2n))));M.set(k,r);return r}return v(n);
   }
   function miller(R,S){let V=R,r=1n;for(let j=1;j<p;j++){
      const W=add(V,R);let line;
      if(!W)line=m(S[0]-V[0]);else {let slope=V[0]===R[0]?m((3n*V[0]**2n+A)*inv(2n*V[1])):m((R[1]-V[1])*inv(R[0]-V[0]));line=m((S[1]-V[1]-slope*(S[0]-V[0]))*inv(S[0]-W[0]));}
      ok(line!==0n,"Miller evaluation");r=m(r*line);V=W;
   }ok(!V,"Miller endpoint");return r}
   for(let j=1;j<p;j++){
     let R=mul(T,BigInt(j)),S=aux,Splus=add(S,R),Sminus=add(S,[R[0],m(-R[1])]);
     let d=D(R),[v,dpsi]=psi(R,BigInt(p));ok(v===0n&&dpsi===m(BigInt(p)*pow(d,BigInt(p))),"isogeny derivative");
     const raw=m(F(Splus)*F(Sminus)*inv(F(S)**2n)),cross=m(-d*d*inv(pow(S[0]-R[0],BigInt(p))));ok(raw===cross,"Miller quotient function");
     const independent=m(miller(R,Splus)*inv(miller(R,S)));
     const e=BigInt((q-1)/p),tate=pow(independent,e);ok(tate===pow(d,2n*e)&&tate!==1n,"nondegenerate self Tate");
   }
   rows.push({p,q,a,b,N,points:p-1});fixtures++;
  }
  ok(fixtures===3,"three examples");
 }
 return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(verify(),null,2));

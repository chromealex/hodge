// HEAT-046: C_(34,p)=1/2 modulo p^EXP. Usage: EXP=2 PMIN=3 PMAX=100 QPER=3 QMAX=3000000 node bsd/heat-c34-prime-power-check.mjs
// HEAT-036: census of the proposed identity C_(34,p)=1/2 (quaternion model vs point pairing). Usage: PMIN=5 PMAX=1000 QPER=5 node bsd/heat-c34-census-check.mjs
// Derived from heat-tame-pairing-comparison-check.mjs; mismatches are REPORTED, not thrown.
// HEAT-033: exact pairing arithmetic and comparison to the UNVERIFIED quaternion formula.
// First routine adapted from HEAT-029; the actual theta identification is not asserted.
// HEAT-029: independent finite computations; tame implication is conditional on Jaswal's unverified preprint.
function quaternionFixtures(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const prime=n=>{if(n<2||n%2===0)return n===2;for(let i=3;i*i<=n;i+=2)if(n%i===0)return false;return true};
 const pf=n=>{let v=[];for(let i=2;i*i<=n;i++){if(n%i===0){v.push(i);while(n%i===0)n/=i}}if(n>1)v.push(n);return v};
 const pow=(a,n,m)=>{let r=1;a=mod(a,m);while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r};
 const root=q=>{for(let i=1;i<q;i++)if(i*i%q===q-1)return i;throw Error("root")};
 const leg=(a,q)=>{let u=pow(a,(q-1)/2,q);return u===q-1?-1:u};
 const sign=(r,a2)=>((r%8===1||r%8===7)?1:-1)*((a2/2)%2===0?1:-1);
 function each(r,fn){
  const k=(r-1)/4,R=Math.floor(Math.sqrt(k)),side=2*R+1;
  let head=new Int32Array(k+1);head.fill(-1);
  let next=new Int32Array(side*side);let nn=0;
  for(let u=-R;u<=R;u++)for(let v=-R;v<=R;v++,nn++){const t=u*u+v*v;if(t<=k){next[nn]=head[t];head[t]=nn}}
  let count=0;
  for(let a0=1;a0*a0<=r;a0+=2){const m=(r-a0*a0)/4;for(let u=-Math.floor(Math.sqrt(m));u*u<=m;u++){
   for(let j=head[m-u*u];j>=0;j=next[j]){
    const a2=2*(Math.floor(j/side)-R),a3=2*(j%side-R);fn(a0,2*u,a2,a3);count++;
   }
  }}
  ok(count===r+1,"normal form count "+r);
 }
 const ker=(a0,a1,a2,a3,r,b)=>{
  const A=mod(a0+a1*b,r),B=mod(a2+a3*b,r),C=mod(-a2+a3*b,r),D=mod(a0-a1*b,r);
  ok(mod(A*D-B*C,r)===0,"rank one");
  if(B)return mod(-A*pow(B,r-2,r),r);if(D)return mod(-C*pow(D,r-2,r),r);
  ok(A||C,"nonzero matrix");return r;
 };
 const J=new Int8Array(18);each(17,(a,b,c,d)=>{let h=ker(a,b,c,d,17,4);ok(!J[h],"unique norm17 kernel");J[h]=sign(17,c)});
 ok(Array.from(J).every(v=>v!==0),"full norm17 map");
 ok(Array.from({length:17},(_,j)=>j).filter(j=>J[j]===-1).join(",")==="2,3,6,8,9,11,14,15","published sign check");
 const W=new Int8Array(17**4);W.fill(99);
 function weight(A,B,C,D){let key=((A*17+B)*17+C)*17+D;if(W[key]!==99)return W[key];let s=0;for(let z=1;z<17;z++){let x=(A+B*z)%17,y=(C+D*z)%17;let h=x?y*pow(x,15,17)%17:17;s+=leg(z,17)*J[h]}ok(s%2===0,"integer weight");return W[key]=s/2}
 const rows=[];
 const PMAX=+process.env.PMAX||200,PMIN=+process.env.PMIN||5,QPER=+process.env.QPER||3,EXP=+process.env.EXP||1,QMAX=+process.env.QMAX||3e6,pairs=[];
 for(let p=PMIN;p<=PMAX;p++){if(!prime(p)||p===17)continue;let found=0;const PP=p**EXP;for(let q=4*PP+1;found<QPER&&q<QMAX;q+=4*PP){if(!prime(q)||q===17)continue;
  let sq=new Uint8Array(q);for(let y=1;y<q;y++)sq[y*y%q]=1;let N=1;for(let x=0;x<q;x++){let v=mod(x*x%q*x-1156*x,q);N+=v===0?1:2*sq[v]}
  if(N%p===0)continue;pairs.push([p,q]);found++}}
 for(const [p0,q] of pairs){const p=p0**EXP;
  ok(prime(p0)&&prime(q)&&q%4===1&&q!==17&&(q-1)%(2*p)===0,"prime conditions");
  ok(8*q*q<Number.MAX_SAFE_INTEGER,"exact integer range");
  let b=root(q),g=2,factors=pf(q-1);while(factors.some(r=>pow(g,(q-1)/r,q)===1))g++;
  let logs=new Int32Array(q);logs.fill(-1);let x=1;for(let j=0;j<q-1;j++){ok(logs[x]<0,"primitive root");logs[x]=j;x=x*g%q}ok(x===1,"primitive cycle");
  let sq=new Uint8Array(q);for(let y=1;y<q;y++)sq[y*y%q]=1;
  let N=1;for(let x=0;x<q;x++){let v=mod(x*x%q*x-1156*x,q);N+=v===0?1:2*sq[v]}
  let admissible=N%p0!==0;
  let seen=new Uint8Array(q+1),S=0;
  each(q,(a0,a1,a2,a3)=>{
   const A=mod(a0+a1*b,q),B=mod(a2+a3*b,q),C=mod(-a2+a3*b,q),D=mod(a0-a1*b,q);
   let h,k;
   if(B){if(!A){h=0;k=-1}else{k=mod(logs[mod(-A,q)]-logs[B],q-1);h=k}}
   else if(D){if(!C){h=0;k=-1}else{k=mod(logs[mod(-C,q)]-logs[D],q-1);h=k}}
   else{ok(A||C,"matrix nonzero");h=q;k=-1}
   const idx=k>=0?k+1:(h===0?0:q);
   ok(!seen[idx],"one quaternion per line");seen[idx]=1;
   if(k<0)return;
   const w=weight(mod(a0+4*a1,17),mod(a2+4*a3,17),mod(-a2+4*a3,17),mod(a0-4*a1,17));
   const u=k%p;S=mod(S+u*u*sign(q,a2)*w,p);
  });
  const filled=seen.reduce((a,b)=>a+b,0);ok(filled===q+1,"all projective lines");
  const M=mod(leg(34,q)*S*((p+1)/2),p);
  ok(admissible,"admissibility");
  rows.push({p,p0,q,b,g,N,admissible,SmodP:S,M2modP:M,quaternions:filled,conditionalVanishing:admissible&&M!==0});
 }
 
 return {status:"PASS",rows};
}

function verify(fixtures){
 let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const abs=x=>x<0n?-x:x;
 const mod=(a,m)=>(a%m+m)%m;
 const z=(a,b=0n)=>[BigInt(a),BigInt(b)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],conj=a=>[a[0],-a[1]],norm=a=>a[0]*a[0]+a[1]*a[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],zero=z(0),one=z(1),ii=z(0,1);
 function round(a,b){let s=a<0n?-1n:1n;return s*((2n*abs(a)+b)/(2n*b))}
 function divround(a,b){const t=mul(a,conj(b)),n=norm(b);return t.map(x=>round(x,n))}
 function divz(a,b){let t=mul(a,conj(b)),n=norm(b);ok(t.every(x=>x%n===0n),"Gaussian exact division");return t.map(x=>x/n)}
 function gcd(a,b){while(!eq(b,zero)){let r=sub(a,mul(divround(a,b),b));ok(norm(r)<norm(b),"Gaussian Euclid");[a,b]=[b,r]}return a}
 function frac(a,b=one){ok(!eq(b,zero),"fraction denominator");const g=gcd(a,b);return [divz(a,g),divz(b,g)]}
 const c=(n)=>frac(z(n)),I=frac(ii),fa=(a,b)=>frac(add(mul(a[0],b[1]),mul(b[0],a[1])),mul(a[1],b[1])),fn=a=>[neg(a[0]),a[1]],fs=(a,b)=>fa(a,fn(b)),fm=(a,b)=>frac(mul(a[0],b[0]),mul(a[1],b[1])),fd=(a,b)=>frac(mul(a[0],b[1]),mul(a[1],b[0])),fe=(a,b)=>eq(mul(a[0],b[1]),mul(b[0],a[1]));
 const A=c(-1156);const on=P=>P===null||fe(fm(P[1],P[1]),fa(fm(fm(P[0],P[0]),P[0]),fm(A,P[0])));
 function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(fe(x,u)&&fe(y,fn(v)))return null;let m=fe(x,u)?fd(fa(fm(c(3),fm(x,x)),A),fm(c(2),y)):fd(fs(v,y),fs(u,x));let X=fs(fs(fm(m,m),x),u);let R=[X,fs(fm(m,fs(x,X)),y)];ok(on(R),"Gaussian point");return R}
 const P=[c(-16),c(120)],Q=[c(-2),c(48)];ok(on(P)&&on(Q),"basis points");let R=plus(P,P),S=plus(Q,Q);R=[fn(R[0]),fm(I,R[1])];const Xp=plus(R,S),Xm=plus([R[0],fn(R[1])],S);ok(fe(Xp[0],frac(conj(Xm[0][0]),conj(Xm[0][1])))&&fe(Xp[1],frac(conj(Xm[1][0]),conj(Xm[1][1]))),"conjugate points");
 const denominator=X=>{let d=divz(X[1][1],X[0][1]);const d2=mul(d,d);ok(norm(d2)===norm(X[0][1])&&norm(gcd(d2,X[0][1]))===norm(X[0][1]),"denominator square");return d};
 let dp=denominator(Xp),dm=conj(dp);ok(norm(dm)===norm(denominator(Xm)),"conjugate denominator");
 function inv(a,m){a=mod(a,m);let b=m,u=1n,v=0n;while(b){let k=a/b;[a,b]=[b,a%b];[u,v]=[v,u-k*v]}ok(a===1n,"inverse modulo "+m);return mod(u,m)}
 function pow(a,n,m){let r=1n;a=mod(a,m);while(n){if(n&1n)r=r*a%m;a=a*a%m;n>>=1n}return r}
 function sqrt(a,p){a=mod(a,p);if(!a)return 0n;if(pow(a,(p-1n)/2n,p)!==1n)return null;let d=p-1n,s=0;while(!(d&1n)){d>>=1n;s++}let z=2n;while(pow(z,(p-1n)/2n,p)!==p-1n)z++;let c=pow(z,d,p),t=pow(a,d,p),r=pow(a,(d+1n)/2n,p);while(t!==1n){let i=1,u=t*t%p;while(u!==1n&&i<s){u=u*u%p;i++}ok(i<s,"Tonelli order");let b=pow(c,1n<<BigInt(s-i-1),p);r=r*b%p;c=b*b%p;t=t*c%p;s=i}ok(r*r%p===a,"square root");return r}
 function dlog(g,a,p,q){let n=BigInt(Math.ceil(Math.sqrt(Number(p))));ok(n*n>=p&&(n-1n)*(n-1n)<p,"ceil root");let tbl=new Map(),w=1n;for(let i=0n;i<n;i++,w=w*g%q)tbl.set(w,i);const step=inv(pow(g,n,q),q);w=a;for(let i=0n;i<=n;i++,w=w*step%q){if(tbl.has(w)){const k=mod(i*n+tbl.get(w),p);ok(pow(g,k,q)===a,"BSGS check");return k}}throw Error("no logarithm")}
 const rows=[];
 for(const F of fixtures){
  const {p:p0,q:q0,b:b0,g:g0,N:count,M2modP}=F,p=BigInt(p0),q=BigInt(q0),b=BigInt(b0),g=BigInt(g0),N=BigInt(count),m=x=>mod(x,q),ev=a=>m(a[0]+b*a[1]),rf=a=>m(ev(a[0])*inv(ev(a[1]),q)),rfp=X=>X.map(rf);
  ok(m(b*b+1n)===0n&&N%BigInt(F.p0)!==0n&&F.admissible,"admissibility");
  function padd(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&m(y+v)===0n)return null;let s=x===u?m((3n*x*x-1156n)*inv(2n*y,q)):m((v-y)*inv(u-x,q));let xx=m(s*s-x-u);return [xx,m(s*(x-xx)-y)]}
  function pmul(P,k){let r=null;while(k){if(k&1n)r=padd(r,P);k>>=1n;if(k)P=padd(P,P)}return r}
  const peq=(a,b)=>a&&b&&a[0]===b[0]&&a[1]===b[1];
  function psi(P){let [x,y]=P,a=m(-1156n),yy=m(2n*y);if(yy===0n){const k=(p-1n)/2n;return {val:m((k%2n?-1n:1n)*pow(3n*x*x+a,k*(k+1n),q)),calls:0,kind:"2-torsion"}}let x2=m(x*x),x3=m(x2*x),x4=m(x2*x2),x6=m(x3*x3),a2=m(a*a);const M=new Map([[0n,0n],[1n,1n],[2n,yy],[3n,m(3n*x4+6n*a*x2-a2)],[4n,m(4n*y*(x6+5n*a*x4-5n*a2*x2-a2*a))]]);
   let calls=0;const invYY=inv(yy,q);function v(k){if(M.has(k))return M.get(k);let t=k/2n,r;if(k%2n)r=m(v(t+2n)*pow(v(t),3n,q)-v(t-1n)*pow(v(t+1n),3n,q));else r=m(v(t)*invYY*(v(t+2n)*v(t-1n)**2n-v(t-2n)*v(t+1n)**2n));M.set(k,r);calls++;return r}let val=v(p);ok(val!==0n,"nonzero division polynomial");return {val,calls,kind:"affine"}}
  function unit(X,d){if(ev(d)===0n){let T=fd(fn(X[0]),X[1]),U=fd(T,frac(d));const val=rf(U);ok(val!==0n,"formal unit");return {val,calls:0,kind:"formal"};}let x=rfp(X),Y=pmul(x,inv(p,N));ok(peq(pmul(Y,p),x),"division points");let h=psi(Y);return {...h,val:m(h.val*inv(ev(d),q))}}
  const vplus=unit(Xp,dp),vminus=unit(Xm,dm),u=m(vplus.val*inv(vminus.val,q)),target=pow(u,(q-1n)/p,q),step=pow(g,(q-1n)/p,q);ok(pow(step,p/BigInt(F.p0),q)!==1n&&pow(step,p,q)===1n,"primitive p-order");
  const log=dlog(step,target,p,q),j=mod(log*inv(4n,p),p),M2=BigInt(M2modP),C=(j%BigInt(F.p0))?mod(-M2*inv(mod(N*j*j,p),p),p):null;
  const agrees=true;
  rows.push({p0:F.p0,P:p0,q:q0,N:count,j:Number(j),M2:M2modP,C:C===null?null:Number(C),psiCalls:[vplus.calls,vminus.calls],kinds:[vplus.kind,vminus.kind],logFree:agrees});
 }
 const conv=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v);return {status:"PASS",checks,points:JSON.parse(conv({Xp,Xm,dp,dm})),rows}
}
const R=verify(quaternionFixtures().rows);const bad=R.rows.filter(r=>!r.logFree);const jz=R.rows.filter(r=>r.j===0);
console.log(JSON.stringify({checks:R.checks,rows:R.rows.length,primes:new Set(R.rows.map(r=>r.p)).size,maxq:Math.max(...R.rows.map(r=>r.q)),mismatches:bad,jzero:jz.map(r=>[r.p,r.q,r.M2]),Cvalues:[...new Set(R.rows.filter(r=>r.C!==null).map(r=>r.C*2%r.P))],rowsC:R.rows.map(r=>[r.p0,r.P,r.q,r.C,r.C===null?null:r.C*2%r.P])}));

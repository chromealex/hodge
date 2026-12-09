// Exact composite-modulus comparison, not a proof of the quaternion identity.
function verify(){
 const mod=(a,m)=>(a%m+m)%m, pow=(a,n,m)=>{let r=1n;a=mod(a,m);while(n){if(n&1n)r=r*a%m;a=a*a%m;n>>=1n}return r};
 const prime=q=>{for(let i=2;i*i<=q;i++)if(q%i===0)return false;return q>=2};
 const pf=n=>{let v=[];for(let i=2;i*i<=n;i++)if(n%i===0){v.push(i);while(n%i===0)n/=i;}if(n>1)v.push(n);return v};
 const pm=(a,n,q)=>Number(pow(BigInt(a),BigInt(n),BigInt(q)));
 const leg=(a,q)=>{const u=pm(a,(q-1)/2,q);return u===q-1?-1:u};
 const sign=(r,a2)=>((r%8===1||r%8===7)?1:-1)*((a2/2)%2===0?1:-1);
 const md=(a,q)=>(a%q+q)%q;
 function each(r,fn){const k=(r-1)/4,R=Math.floor(Math.sqrt(k));const v=Array.from({length:k+1},()=>[]);for(let u=-R;u<=R;u++)for(let w=-R;w<=R;w++)if(u*u+w*w<=k)v[u*u+w*w].push([u,w]);let count=0;for(let a0=1;a0*a0<=r;a0+=2){const m=(r-a0*a0)/4;for(let u=-Math.floor(Math.sqrt(m));u*u<=m;u++)for(const [w,z] of v[m-u*u]){fn(a0,2*u,2*w,2*z);count++}}if(count!==r+1)throw Error("quaternion count")}
 function ker(a0,a1,a2,a3,r,b){const A=md(a0+a1*b,r),B=md(a2+a3*b,r),C=md(-a2+a3*b,r),D=md(a0-a1*b,r);if(B)return md(-A*pm(B,r-2,r),r);if(D)return md(-C*pm(D,r-2,r),r);return r}
 const J=Array(18).fill(0);each(17,(a,b,c,d)=>J[ker(a,b,c,d,17,4)]=sign(17,c));
 const cache=new Map();function weight(A,B,C,D){let key=[A,B,C,D].join();if(cache.has(key))return cache.get(key);let s=0;for(let z=1;z<17;z++){const x=md(A+B*z,17),y=md(C+D*z,17),h=x?y*pm(x,15,17)%17:17;s+=leg(z,17)*J[h]}if(s%2)throw Error("weight");cache.set(key,s/2);return s/2}
 const rows=[];let checks=0,skippedFormal=0,skippedInadmissible=0,composite=0;const ok=(b,msg)=>{if(!b)throw Error(msg);checks++};
 ok(J.every(x=>x===1||x===-1),"norm17 coverage");
 const Xp=[[[711449375n,-1891243200n],[-48698496n,79973280n]],[[-114489383611680n,-6554694894895n],[905485461120n,31747165056n]]];
 const d=[-4740n,-8436n];
 for(let q=29;q<=2500;q+=4){if(!prime(q))continue;const ps=pf((q-1)/2).filter(p=>p>=5&&p!==17);if(!ps.some(p=>(q-1)%(p*p)===0))continue;
  const Q=BigInt(q),m=x=>mod(x,Q),inv=x=>{ok(m(x)!==0n,"inverse");return pow(x,Q-2n,Q)};
  let b=1;while(b*b%q!==q-1)b++;
  let g=2;const factors=pf(q-1);while(factors.some(p=>pm(g,(q-1)/p,q)===1))g++;
  const logs=Array(q).fill(-1);let k=1;for(let i=0;i<q-1;i++){ok(logs[k]===-1,"log");logs[k]=i;k=k*g%q}
  let roots=[],N=1;for(let x=0;x<q;x++){const f=md(x*x%q*x-1156*x,q),s=leg(f,q);if(s===1)roots.push(BigInt(x));N+=1+s}
  const good=ps.filter(p=>N%p!==0);if(!good.some(p=>(q-1)%(p*p)===0)){skippedInadmissible++;continue;}
  let S=0n;const seen=new Set();each(q,(a0,a1,a2,a3)=>{const h=ker(a0,a1,a2,a3,q,b);ok(!seen.has(h),"kernel unique");seen.add(h);if(!h||h===q)return;const w=weight(md(a0+4*a1,17),md(a2+4*a3,17),md(-a2+4*a3,17),md(a0-4*a1,17));S+=BigInt(sign(q,a2)*w)*BigInt(logs[h])**2n});
  function V(b0){const ev=a=>m(a[0]+BigInt(b0)*a[1]);const frac=f=>m(ev(f[0])*inv(ev(f[1])));const dd=ev(d);
   if(!dd)return null;const [x,y]=Xp.map(frac);ok(m(y*y-x*x*x+1156n*x)===0n,"point");
   let H=1n,DH=0n;for(const u of roots){DH=m(DH*(x-u)+H);H=m(H*(x-u))}
   const DF=m(-(3n*x*x-1156n)*H-2n*y*y*DH);ok(DF!==0n,"kernel derivative");
   return {value:inv(m(DF*pow(dd,BigInt(N),Q))),point:[x,y],dd};
  }
  const v1=V(b),v2=V(q-b);if(v1===null||v2===null){skippedFormal++;continue;}const Vq=m(v1.value*inv(v2.value)),L=BigInt(logs[Number(Vq)]);ok(L>=0n,"log unit");
  const delta=16n*BigInt(N*leg(34,q))*S+L*L;
  function euclid(a,n){let b=n,u=1n,v=0n;while(b){let k=a/b;[a,b]=[b,a%b];[u,v]=[v,u-k*v]}ok(a===1n,"coprime");return mod(u,n)}
  function add(P,R){if(!P)return R;if(!R)return P;let [x,y]=P,[u,v]=R;if(x===u&&m(y+v)===0n)return null;let s=x===u?m((3n*x*x-1156n)*inv(2n*y)):m((v-y)*inv(u-x));let xx=m(s*s-x-u);return [xx,m(s*(x-xx)-y)]}
  function mul(P,n){let R=null;while(n){if(n&1n)R=add(R,P);n>>=1n;if(n)P=add(P,P)}return R}
  function psi(P,n){let [x,y]=P,A=m(-1156n),yy=m(2n*y);
   if(!yy){const k=(n-1n)/2n;return m((k%2n?-1n:1n)*pow(3n*x*x+A,k*(k+1n),Q))}
   const x2=m(x*x),x4=m(x2*x2),x6=m(x4*x2),a2=m(A*A),iy=inv(yy);
   const M=new Map([[0n,0n],[1n,1n],[2n,yy],[3n,m(3n*x4+6n*A*x2-a2)],[4n,m(4n*y*(x6+5n*A*x4-5n*a2*x2-a2*A))]]);
   function f(k){if(M.has(k))return M.get(k);const t=k/2n;const r=k%2n?m(f(t+2n)*f(t)**3n-f(t-1n)*f(t+1n)**3n):m(f(t)*iy*(f(t+2n)*f(t-1n)**2n-f(t-2n)*f(t+1n)**2n));M.set(k,r);return r}return f(n);
  }
  function direct(v,ord){const Y=mul(v.point,euclid(ord,BigInt(N)));const back=mul(Y,ord);ok(back&&back[0]===v.point[0]&&back[1]===v.point[1],"composite division");return m(psi(Y,ord)*inv(v.dd))}
  let M=1n;
  for(const p of good){let e=0,t=q-1;while(t%p===0){e++;t/=p}let modulus=BigInt(p)**BigInt(e);M*=modulus;let residue=mod(delta,modulus);ok(residue%BigInt(p)===0n,"base congruence");if(e>=2)rows.push({p,q,N,e,deltaModPower:Number(residue),SmodPower:Number(mod(S,modulus)),LmodPower:Number(mod(L,modulus))});}
  const U=m(direct(v1,M)*inv(direct(v2,M)));
  const logU=BigInt(logs[Number(U)]);ok(logU>=0n&&mod(BigInt(N)*logU-L,M)===0n,"direct composite pairing");
  composite++;
 }
 return {checks,rows,composite,skippedFormal,skippedInadmissible};
}
console.log(JSON.stringify(verify(),null,2));

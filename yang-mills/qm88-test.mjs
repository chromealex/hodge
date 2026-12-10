/* QM-88 auxiliary deterministic quaternion and angular-integral tests. */
function run(){
 let seed=0x881234ab,checks=0,maxResidual=0;
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;}
 function check(b){checks++;if(!b)throw Error("check "+checks);}
 function eq(a,b){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<2e-12);}
 const id=[1,0,0,0],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a),conj=a=>[a[0],-a[1],-a[2],-a[3]];
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
 const act=(a,b)=>mul(mul(a,b),conj(a)),eqQ=(a,b)=>a.forEach((v,i)=>eq(v,b[i]));
 function q(){let a;do{a=Array.from({length:4},()=>2*rand()-1);}while(norm(a)>1||norm(a)<1e-8);const n=norm(a);return a.map(v=>v/n);}
 const S=(p,h)=>[act(h,p[1]),act(conj(h),p[0])], D=(p,h)=>S(S(p,id),h),eqP=(a,b)=>{eqQ(a[0],b[0]);eqQ(a[1],b[1]);};
 function squareRoot(c){const t=Math.acos(Math.max(-1,Math.min(1,c[0])))/2;const n=norm(c.slice(1));return [Math.cos(t),...(n>1e-15?c.slice(1).map(x=>x*Math.sin(t)/n):[Math.sin(t),0,0])];}
 function perpendicular(b){const v=b.slice(1);const n=norm(v);if(n<1e-15)return [0,1,0,0];const a=v.map(x=>x/n);const j=a.map(Math.abs).indexOf(Math.min(...a.map(Math.abs)));const e=[0,0,0];e[j]=1;const d=dot(e,a),u=e.map((x,i)=>x-d*a[i]);return [0,...u.map(x=>x/norm(u))];}
 for(let i=0;i<10000;i++){
  const p=[q(),q()],h=q(),k=q(),c=i%100===0?[i%200===0?1:-1,0,0,0]:q(),b=squareRoot(c),a=perpendicular(b);
  eqP(S(S(p,h),h),p);
  eqP(S(S(p,k),h),[act(mul(h,conj(k)),p[0]),act(mul(conj(h),k),p[1])]);
  eqQ(mul(b,b),c);
  const x=D(D(D(p,conj(mul(a,b))),b),a);
  eqP(x,[p[0],act(c,p[1])]);
  const z=S(x,id);
  eqP(S(D(D(D(S(p,id),conj(mul(a,b))),b),a),id),[act(c,p[0]),p[1]]);
  eq(z[0][0]+z[1][0],p[0][0]+p[1][0]);
  eq(z[0][0]*z[1][0],p[0][0]*p[1][0]);
 }
 for(let trial=0;trial<1000;trial++){
  const n=8,p=Array.from({length:n},()=>[q(),q()]),out=p.map(x=>x.slice()),par=Array(n).fill(1);
  for(let t=0;t<20;t++){const h=q();for(let i=0;i<n;i++)if(rand()<.4){out[i]=S(out[i],h);par[i]*=-1;}}
  for(let i=0;i<n;i++){
   eq(out[i][0][0]+out[i][1][0],p[i][0][0]+p[i][1][0]);
   eq(out[i][0][0]-out[i][1][0],par[i]*(p[i][0][0]-p[i][1][0]));
  }
  eq((out[0][0][0]-out[0][1][0])*(out[7][0][0]-out[7][1][0]),par[0]*par[7]*(p[0][0][0]-p[0][1][0])*(p[7][0][0]-p[7][1][0]));
 }
 // Angular Haar integral vs elementary quadrature, normalized sphere coordinate uniform on [-1,1].
 const sinhc=x=>Math.abs(x)<1e-8?1:Math.sinh(x)/x;
 for(let i=0;i<200;i++){
  const r=2*rand()-1,A=q(),beta=8*rand(),x=beta*Math.sqrt(1-r*r)*norm(A.slice(1));
  const M=4096,dx=2/M;let avg=0;
  for(let j=0;j<M;j++)avg+=Math.exp(x*(-1+(j+.5)*dx))/M;
  check(Math.abs(avg/sinhc(x)-1)<1e-6);
  const C=Math.exp(beta*r*A[0])*sinhc(x);
  check(C>0);
 }
 // Explicit angular commutator changes a physical two-chord word but not radii.
 const i=[0,1,0,0],j=[0,0,1,0],rot=[Math.SQRT1_2,0,0,Math.SQRT1_2];
 eq(mul(i,i)[0],-1);eqQ(act(rot,i),j);eq(mul(j,i)[0],0);
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(run(), null, 2));

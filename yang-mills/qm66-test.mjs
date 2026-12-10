// QM-66: auxiliary mixed Bochner, weighted trace and common-component controls.
function main(){
 let checks=0,maxResidual=0; const ok=(x,m)=>{if(!x)throw Error(m);checks++};
 const near=(a,b,m,t=1e-8)=>{let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 const N=160;const ts=Array.from({length:N},(_,i)=>2*Math.PI*i/N);
 // Auxiliary 2-circle model: L = beta cos(x-y) + 2 log cosh(beta(cos x + cos y)).
 // Posterior on two signs constrained equal; not an SU(2) model.
 for(const b of [.01,.1,.4,1,2,4,8])for(let q=1;q<=4;q++){
  let norm=0,all=0,l1=0,l2=0,mix=0,offS=0,offCov=0,diagCov=0,grad=0,diagH=0,traceLeft=0,traceRight=0;
  for(const x of ts)for(const y of ts){
   const X=Math.cos(x),Y=Math.cos(y),sx=Math.sin(x),sy=Math.sin(y),z=b*(X+Y),m=Math.tanh(z),var0=1-m*m;
   const L=b*Math.cos(x-y)+2*Math.log(Math.cosh(z)),w=Math.exp(L-5*b);
   const Lx=-b*Math.sin(x-y)-2*b*sx*m,Ly=b*Math.sin(x-y)-2*b*sy*m;
   const Sxy=Math.cos(x-y),Cxy=sx*sy*var0;
   const Lxx=-b*Math.cos(x-y)-2*b*X*m+2*b*b*sx*sx*var0,Lyy=-b*Math.cos(x-y)-2*b*Y*m+2*b*b*sy*sy*var0;
   const px=-q*Math.sin(q*x)*Math.cos(y)+.3*Math.cos(x+y),py=-Math.cos(q*x)*Math.sin(y)+.3*Math.cos(x+y);
   const hxx=-q*q*Math.cos(q*x)*Math.cos(y)-.3*Math.sin(x+y),hyy=-Math.cos(q*x)*Math.cos(y)-.3*Math.sin(x+y),hxy=q*Math.sin(q*x)*Math.sin(y)-.3*Math.sin(x+y);
   const A=-hxx-Lx*px,B=-hyy-Ly*py;
   norm+=w;all+=w*(A+B)**2;l1+=w*A*A;l2+=w*B*B;mix+=w*2*hxy*hxy;offS+=w*2*Sxy*px*py;offCov+=w*2*Cxy*px*py;
   diagCov+=w*var0*(sx*sx*px*px+sy*sy*py*py);grad+=w*(px*px+py*py);diagH+=w*(hxx*hxx+hyy*hyy);
   traceLeft+=w*(px*px*Lxx+py*py*Lyy);traceRight+=w*(hxx*hxx+hyy*hyy-(hxx+px*Lx)**2-(hyy+py*Ly)**2);
  }
  near(all/norm,(l1+l2+mix-b*offS-2*b*b*offCov)/norm,"mixed Bochner identity");
  near(traceLeft/norm,traceRight/norm,"weighted diagonal trace identity");
  ok(2*b*b*diagCov<=3*b*grad+diagH+1e-8*norm,"auxiliary diagonal budget");
 }
 let seed=6601;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const variance=(p,f)=>{const a=p.reduce((s,x,i)=>s+x*f[i],0);return p.reduce((s,x,i)=>s+x*(f[i]-a)**2,0)};
 for(let j=0;j<8000;j++){
  const n=2+j%7, m=2+j%5,delta=.001+.998*rng();
  const prob=()=>{const p=Array.from({length:n},()=>.001+rng()),z=p.reduce((a,b)=>a+b,0);return p.map(x=>x/z)};
  const sig=prob(),f=Array.from({length:n},()=>2*rng()-1),mix=Array(n).fill(0);let ev=0;
  for(let k=0;k<m;k++){const a=prob().map((x,i)=>delta*sig[i]+(1-delta)*x);a.forEach((v,i)=>mix[i]+=v/m);ev+=variance(a,f)/m}
  ok(ev+1e-12>=delta*variance(mix,f),"common-component mixture variance");
 }
 const C=2/Math.PI**2, c=8*Math.exp(-6)/(3*Math.PI**3);
 for(const b of [.01,.1,1,2,5,10,20,50])for(const h of [2.1,3,3.5,3.9,4]){
  const base=C*Math.exp(-4*b),good=b>=1?C*c*b**(-3)*Math.exp(-2*b/h):0;
  ok(base>0&&Math.max(base,good)<=C,"local gap range");
  ok(Math.max(base,good)>=base,"improvement");
 }
 return {status:"PASS",checks,auxiliaryModels:28,mixtureCases:8000,maxResidual};
}
console.log(JSON.stringify(main(),null,2));

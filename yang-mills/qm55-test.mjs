// QM-55 bounded-incidence and physical-direction controls.
function main(){
 let checks=0; const ok=(v,m)=>{if(!v)throw Error(m);checks++};
 let seed=5501; const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const q=(a,b,c,d)=>[a,b,c,d], I=q(1,0,0,0),Z=q(0,0,0,0);
 const add=(a,b)=>a.map((v,i)=>v+b[i]), sc=(s,a)=>a.map(v=>s*v), norm=a=>Math.hypot(...a), conj=([a,b,c,d])=>q(a,-b,-c,-d), im=a=>q(0,a[1],a[2],a[3]);
 const mul=([a,b,c,d],[e,f,g,h])=>q(a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e);
 const unit=()=>{const v=Array.from({length:4},()=>2*rnd()-1);return sc(1/norm(v),v)};
 const close=(a,b,t=1e-9)=>norm(add(a,sc(-1,b)))<=t;
 function lattice(n){
  const shift=(x,d)=>{let a=[x%n,Math.floor(x/n)%n,Math.floor(x/n**2)];a[d]=(a[d]+1)%n;return a[0]+n*a[1]+n*n*a[2]};
  const p=(x,i,j)=>[[3*x+i,1],[3*shift(x,i)+j,1],[3*shift(x,j)+i,-1],[3*x+j,-1]];
  const M=3*n**3, D=Array.from({length:M},(_,l)=>{let i=l%3;const [j,k]=[0,1,2].filter(v=>v!==i);return p(Math.floor(l/3),j,k)});
  const P=Array.from({length:n**3},(_,x)=>[p(x,0,1),p(x,0,2),p(x,1,2)]).flat();
  return {M,D,P,shift,p};
 }
 function jet(p,U,V,W){
  let a=I,b=Z,c=Z;
  for(const [i,s] of p){
   const f=s===1?U[i]:conj(U[i]),g=s===1?V[i]:conj(V[i]),h=s===1?W[i]:conj(W[i]);
   [a,b,c]=[mul(a,f),add(mul(b,f),mul(a,g)),add(add(mul(c,f),sc(2,mul(b,g))),mul(a,h))];
  }return [a,b,c];
 }
 function data(L,U,c){
  const {D,M}=L,zero=Array(M).fill(Z);
  const a=D.map(p=>im(jet(p,U,zero,zero)[0]));
  const V=U.map((u,i)=>sc(c[i],mul(a[i],u)));
  const W=U.map((u,i)=>sc(c[i],add(mul(im(jet(D[i],U,V,zero)[1]),u),mul(a[i],V[i]))));
  return {V,W};
 }
 for(const n of [3,4,5]){
  const L=lattice(n), {M,D,P,shift}=L;
  const degree=Array(M).fill(0);for(let l=0;l<M;l++){ok(!D[l].some(([j])=>j===l),"own-link independence");for(const [j] of D[l])degree[j]++}
  ok(Math.max(...degree)<=12,"dependency degree");
  for(let t=0;t<60;t++){
   const U=Array.from({length:M},unit), c=Array.from({length:M},()=>2*rnd()-1), C=c.reduce((a,b)=>a+b*b,0), {V,W}=data(L,U,c);
   ok(W.reduce((a,b)=>a+norm(b),0)<=9*C+1e-9,"acceleration");
   const S2=P.reduce((s,p)=>s+jet(p,U,V,W)[2][0],0);
   ok(Math.abs(S2)<=48*C+1e-9,"spatial Hessian");
   const g=Array.from({length:M/3},unit);
   const trans=(u,l)=>mul(mul(g[Math.floor(l/3)],u),conj(g[shift(Math.floor(l/3),l%3)]));
   const Y=U.map(trans), yy=data(L,Y,c);
   ok(yy.V.every((v,i)=>close(v,trans(V[i],i))),"gauge covariance velocity");
   ok(yy.W.every((v,i)=>close(v,trans(W[i],i))),"gauge covariance acceleration");
   const e=1e-5, perturb=s=>U.map((u,i)=>{const a=add(u,sc(s,V[i]));return sc(1/norm(a),a)});
   const vp=data(L,perturb(e),c).V,vm=data(L,perturb(-e),c).V;
   ok(W.every((w,i)=>close(w,sc(1/(2*e),add(vp[i],sc(-1,vm[i]))),2e-8)),"acceleration finite difference");
  }
 }
 const L=lattice(3),U=Array(L.M).fill(I),c=Array(L.M).fill(0),th=.4,ph=.7;
 U[1]=q(Math.cos(th),Math.sin(th),0,0);
 U[3*L.shift(0,2)]=q(Math.cos(ph),Math.sin(ph),0,0);c[0]=1;
 const {V,W}=data(L,U,c);
 ok(Math.abs(jet(L.p(0,0,2),U,V,W)[1][0]-Math.sin(th)*Math.sin(ph))<1e-12,"physical Wilson-loop derivative");
 return {status:"PASS",checks,randomConfigurations:180,latticeSizes:[3,4,5]};
}
console.log(JSON.stringify(main(),null,2));

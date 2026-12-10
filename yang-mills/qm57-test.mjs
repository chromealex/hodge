// QM-57 deterministic frame and bounded-incidence controls.
function main(){
 let checks=0; const ok=(v,m)=>{if(!v)throw Error(m);checks++};
 let seed=5701;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), norm=a=>Math.hypot(...a),sc=(s,a)=>a.map(v=>s*v),add=(a,b)=>a.map((v,i)=>v+b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d],I=[1,0,0,0],Z=[0,0,0,0];
 const unit=()=>{const a=Array.from({length:4},()=>2*rng()-1);return sc(1/norm(a),a)},vec=()=>sc(rng(),unit().slice(1)),close=(a,b,t=1e-9)=>norm(add(a,sc(-1,b)))<=t;
 const frame=(a,b,d)=>sc(1/Math.sqrt(dot(a,a)+dot(b,b)+d*d),cross(a,b));
 const dframe=(a,b,da,db,d)=>{const r=Math.sqrt(dot(a,a)+dot(b,b)+d*d);return add(sc(1/r,add(cross(da,b),cross(a,db))),sc(-(dot(a,da)+dot(b,db))/r**3,cross(a,b)))};
 for(let j=0;j<8000;j++){
  const a=vec(),b=j%3===0?sc(rng(),add(a,sc(1e-6,vec()))):vec(),da=vec(),db=vec(),w=vec(),d=10**(-8+8*rng()),S=dot(a,a)+dot(b,b),r=frame(a,b,d),sigma=dot(r,r),c=cross(a,b);
  ok(dot(a,w)**2+dot(b,w)**2+dot(r,w)**2+1e-12>=sigma*dot(w,w),"frame lower");
  ok(dot(c,c)/S-sigma<=d*d/4+1e-12,"regularization loss");
  ok(norm(dframe(a,b,da,db,d))<=2*(norm(da)+norm(db))+1e-12,"uniform derivative");
  const e=1e-7;
  ok(close(dframe(a,b,da,db,d),sc(1/(2*e),add(frame(add(a,sc(e,da)),add(b,sc(e,db)),d),sc(-1,frame(add(a,sc(-e,da)),add(b,sc(-e,db)),d)))),2e-6),"finite difference");
  const q=unit(),rot=v=>mul(mul(q,[0,...v]),conj(q)).slice(1);
  ok(close(rot(r),frame(rot(a),rot(b),d)),"adjoint covariance");
  ok(close(add(mul([0,...b],[0,...a]),sc(-1,mul([0,...a],[0,...b]))),[0,...sc(-2,c)]),"bracket sign");
 }
 for(const n of [4,5,6]){
  const M=3*n**3;
  const shift=(x,d,s)=>{let a=[x%n,Math.floor(x/n)%n,Math.floor(x/n**2)];a[d]=(a[d]+s+n)%n;return a[0]+n*a[1]+n*n*a[2]};
  const path=(x,dirs)=>{let out=[];for(const [d,s] of dirs){if(s===1){out.push([3*x+d,1]);x=shift(x,d,1)}else{x=shift(x,d,-1);out.push([3*x+d,-1])}}return out};
  const deps=Array.from({length:M},(_,l)=>{const [j,k]=[0,1,2].filter(v=>v!==l%3),x=Math.floor(l/3);return [path(x,[[j,1],[k,1],[j,-1],[k,-1]]),path(x,[[j,-1],[k,-1],[j,1],[k,1]])]});
  const degree=Array(M).fill(0);
  for(let l=0;l<M;l++){const [p,q]=deps[l];ok(!p.concat(q).some(([i])=>i===l),"own-link independence");ok(new Set(p.concat(q).map(([i])=>i)).size===8,"private links");for(const [i] of p.concat(q))degree[i]++}
  ok(Math.max(...degree)<=24,"degree");
  const jet=(p,U,V,W)=>{let a=I,b=Z,c=Z;for(const [i,s] of p){const f=s===1?U[i]:conj(U[i]),g=s===1?V[i]:conj(V[i]),h=s===1?W[i]:conj(W[i]);[a,b,c]=[mul(a,f),add(mul(b,f),mul(a,g)),add(add(mul(c,f),sc(2,mul(b,g))),mul(a,h))]}return [a,b,c]};
  const P=Array.from({length:n**3},(_,x)=>[[0,1],[0,2],[1,2]].map(([j,k])=>path(x,[[j,1],[k,1],[j,-1],[k,-1]]))).flat();
  for(let j=0;j<25;j++){
   const U=Array.from({length:M},unit),zero=Array(M).fill(Z),d=10**(-6+6*rng()),c=Array.from({length:M},()=>2*rng()-1),C=dot(c,c);
   const ab=deps.map(ps=>ps.map(p=>jet(p,U,zero,zero)[0].slice(1))),r=ab.map(([a,b])=>frame(a,b,d));
   const V=U.map((u,i)=>sc(c[i],mul([0,...r[i]],u)));
   const W=U.map((u,i)=>{const [a,b]=ab[i],[da,db]=deps[i].map(p=>jet(p,U,V,zero)[1].slice(1)),dr=dframe(a,b,da,db,d);return sc(c[i],add(mul([0,...dr],u),mul([0,...r[i]],V[i])))});
   ok(W.reduce((s,x)=>s+norm(x),0)<=33*C+1e-9,"acceleration");
   ok(Math.abs(P.reduce((s,p)=>s+jet(p,U,V,W)[2][0],0))<=144*C+1e-9,"action curvature");
  }
 }
 return {status:"PASS",checks,algebraCases:8000,latticeCases:75,latticeSizes:[4,5,6]};
}
console.log(JSON.stringify(main(),null,2));

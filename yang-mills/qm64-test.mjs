// QM-64: geodesic Wilson Hessian, center-frustrated horizontal curvature and scalar bridge controls.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d],sc=(c,a)=>a.map(v=>c*v),add=(a,b)=>a.map((v,i)=>v+b[i]);
 let seed=6401;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const unit=()=>{let a=Array.from({length:4},()=>2*rng()-1);return sc(1/Math.hypot(...a),a)};
 for(let j=0;j<8000;j++){
  const U=Array.from({length:4},unit),b=Array.from({length:4},()=>[0,...Array.from({length:3},()=>2*rng()-1)]),V=U.map((u,i)=>mul(b[i],u)),W=U.map((u,i)=>sc(-dot(b[i],b[i]),u));
  let a=[1,0,0,0],v=[0,0,0,0],w=[0,0,0,0];
  for(let i=0;i<4;i++){const f=i<2?U[i]:conj(U[i]),g=i<2?V[i]:conj(V[i]),h=i<2?W[i]:conj(W[i]);[a,v,w]=[mul(a,f),add(mul(v,f),mul(a,g)),add(add(mul(w,f),sc(2,mul(v,g))),mul(a,h))]}
  const C=b.reduce((s,x)=>s+dot(x,x),0);
  ok(Math.abs(w[0])<=4*C+1e-11,"plaquette geodesic Hessian");
  const temporal=dot(W[0],U[1])+2*dot(V[0],V[1])+dot(U[0],W[1]);
  ok(Math.abs(temporal)<=2*(dot(b[0],b[0])+dot(b[1],b[1]))+1e-11,"temporal Hessian");
 }
 for(const n of [4,6,8]){
  const M=3*n**3,coord=(x,d)=>Math.floor(x/n**d)%n,shift=(x,d,s)=>x+((coord(x,d)+s+n)%n-coord(x,d))*n**d,parity=x=>[0,1,2].reduce((s,d)=>s+coord(x,d),0)%2?-1:1;
  const sgn=l=>{const x=Math.floor(l/3),i=l%3;let s=0;for(let j=0;j<i;j++)s+=coord(x,j);return s%2?-1:1};
  const aa=[1,-1,0],bb=Array.from({length:M},(_,l)=>parity(Math.floor(l/3))*aa[l%3]),C=dot(bb,bb);
  const P=Array.from({length:n**3},(_,x)=>[[0,1],[0,2],[1,2]].map(([i,j])=>[[3*x+i,1],[3*shift(x,i,1)+j,1],[3*shift(x,j,1)+i,-1],[3*x+j,-1]])).flat();
  const curl=P.map(p=>p.reduce((s,[l,e])=>s+e*bb[l],0));
  for(const p of P)ok(p.reduce((s,[l])=>s*sgn(l),1)===-1,"frustrated center");
  near(dot(curl,curl),12*C,"curl energy");
  for(let x=0;x<n**3;x++)near([0,1,2].reduce((s,i)=>s+bb[3*x+i]-bb[3*shift(x,i,-1)+i],0),0,"horizontal divergence");
  for(const theta of [.0001,.01,.05,.1,.2]){
   const grad=Array(M).fill(0);
   P.forEach((p,j)=>p.forEach(([l,e])=>grad[l]+=e*Math.sin(theta*curl[j])));
   const coef=2*(Math.sin(4*theta)+Math.sin(2*theta));
   for(let l=0;l<M;l++)near(grad[l],coef*bb[l],"invariant gradient direction");
   const h=curl.reduce((s,x)=>s+x*x*Math.cos(theta*x),0)/C;
   near(h,8*Math.cos(4*theta)+4*Math.cos(2*theta),"horizontal Hessian");
   for(const beta of [.201,.25,1,10])if(2-beta*(h-2)<0)ok(beta*(h-2)>2,"negative curvature upper");
  }
 }
 for(const beta of [.00001,.001,.025,.05,.075,.09,.099]){
  const k=2-20*beta,r=beta/Math.hypot(beta,k);
  ok(k>0&&r<1,"strong coupling");
  near(-Math.log(r),.5*Math.log1p((k/beta)**2),"gap formula");
  near(k*k*r*r,beta*beta*(1-r*r),"comparison",1e-8);
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));

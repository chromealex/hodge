// QM-65: gauge Hessian Casimir identity and Wilson plaquette defect algebra.
function main(){
 let checks=0,maxResidual=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m)=>{let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<1e-10,m)};
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(s,a)=>a.map(x=>s*x),norm=a=>Math.hypot(...a);
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d],I=[1,0,0,0],Z=[0,0,0,0];
 const im=q=>q.slice(1),alg=x=>[0,...x],ad=(u,x)=>im(mul(mul(u,alg(x)),conj(u))),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 let seed=6501;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const unit=()=>{let a=Array.from({length:4},()=>2*rng()-1);return sc(1/norm(a),a)};
 const vec=()=>Array.from({length:3},()=>2*rng()-1),basis=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>+(i===j))),zero3=[0,0,0];
 const edges=[[0,1],[1,2],[3,2],[0,3]],sg=[1,1,-1,-1];
 function jet(U,b){
  let a=I,v=Z,w=Z;let transported=[];
  for(let l=0;l<4;l++){
   let f=U[l],g=mul(alg(b[l]),f),h=sc(-dot(b[l],b[l]),f);
   if(sg[l]===-1){f=conj(f);g=conj(g);h=conj(h)}
   const al=sg[l]===1?b[l]:sc(-1,ad(conj(U[l]),b[l]));transported.push(ad(a,al));
   [a,v,w]=[mul(a,f),add(mul(v,f),mul(a,g)),add(add(mul(w,f),sc(2,mul(v,g))),mul(a,h))];
  }return {a,v,w,transported};
 }
 const B=Array.from({length:12},(_,i)=>Array.from({length:4},(_,l)=>Math.floor(i/3)===l?basis[i%3]:zero3));
 for(let j=0;j<6000;j++){
  const U=Array.from({length:4},unit),b=Array.from({length:4},vec);
  const {a,w,transported:A}=jet(U,b),sum=A.reduce(add,zero3),p0=a[0],C=b.reduce((s,x)=>s+dot(x,x),0);
  let brackets=zero3;for(let i=0;i<4;i++)for(let k=i+1;k<4;k++)brackets=add(brackets,cross(A[i],A[k]));
  near(w[0],-p0*dot(sum,sum)-2*dot(im(a),brackets),"exact curl and commutator Hessian");
  ok(w[0]<=-dot(sum,sum)+(4*(1-p0)+3*norm(im(a)))*C+1e-10,"defect upper");
  if(j>=1000)continue;
  const g=B.map(x=>jet(U,x).v[0]),diag=B.map(x=>jet(U,x).w[0]),H=B.map((x,i)=>B.map((y,k)=>i===k?diag[i]:(jet(U,x.map((v,l)=>add(v,y[l]))).w[0]-diag[i]-diag[k])/2));
  let sumHG=0;
  for(let x=0;x<4;x++)for(const xi of basis){
   const G=edges.map(([s,t],l)=>s===x?xi:t===x?sc(-1,ad(U[l],xi)):zero3).flat();
   const HG=H.map(row=>dot(row,G));
   const exp=edges.map(([s,t],l)=>s===x?cross(xi,g.slice(3*l,3*l+3)):t===x?cross(ad(U[l],xi),g.slice(3*l,3*l+3)):zero3).flat();
   near(dot(g,G),0,"gauge invariant gradient");
   for(let i=0;i<12;i++)near(HG[i],exp[i],"Hessian gauge orbit identity");
   sumHG+=dot(HG,HG);
  }
  near(sumHG,4*dot(g,g),"nonabelian Casimir contribution");
  const h2=H.reduce((s,row)=>s+dot(row,row),0);
  ok(h2+1e-10>=dot(g,g)/3,"Hessian floor");
 }
 // Algebraic checks of the conditional Bochner budget and strong-coupling improved estimate.
 for(const beta of [.01,.03,.05,.07,.08,.09,.095,.099]){
  const k=2-20*beta, lambda=7/3-18*beta-2*beta*beta/k;
  if(lambda>0){const r=beta/Math.sqrt(beta*beta+k*lambda);near(lambda*r*r,beta*beta/k*(1-r*r),"transfer bound",);ok(r<1,"positive comparison");}
 }
 return {status:"PASS",checks,plaquetteCases:6000,hessianCases:1000,maxResidual};
}
console.log(JSON.stringify(main(),null,2));

// Auxiliary quaternion and finite-prior Gaussian channel controls; not Wilson simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-9)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 let seed=7901;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d],mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d],rand=()=>{const a=Array.from({length:4},()=>2*rng()-1);return a.map(v=>v/Math.hypot(...a))};
 for(let k=0;k<10000;k++){
  const [a,b,c,g]=Array.from({length:4},rand),v=a.slice(1),w=b.slice(1),z=c.slice(1);
  near(a[0]*b[0]-mul(a,b)[0],dot(v,w),"pair Gram");
  const det=a[0]*b[0]*c[0]-a[0]*dot(w,z)-b[0]*dot(v,z)-c[0]*dot(v,w)-mul(mul(a,b),c)[0];
  near(det,dot(cross(v,w),z),"triple orientation");
  const A=mul(mul(g,a),conj(g)),B=mul(mul(g,b),conj(g)),C=mul(mul(g,c),conj(g));
  near(A[0],a[0],"single invariant");near(mul(A,B)[0],mul(a,b)[0],"pair invariant");near(mul(mul(A,B),C)[0],mul(mul(a,b),c)[0],"triple invariant");
 }
 const norm=(y,m,s)=>Math.exp(-((y-m)*(y-m))/(2*s*s))/(s*Math.sqrt(2*Math.PI));
 for(let k=0;k<120;k++){
  const n=2+Math.floor(6*rng()),p=Array.from({length:n},()=>.1+rng()),sum=p.reduce((a,b)=>a+b);p.forEach((v,i)=>p[i]=v/sum);
  const F=Array.from({length:n},()=>2*rng()-1),sigma=.25+1.5*rng(),diam=Math.max(...F)-Math.min(...F),mu=dot(p,F),varF=dot(p,F.map(v=>(v-mu)**2)),H=Array.from({length:n},()=>Array(n).fill(0));
  const N=4096,lo=Math.min(...F)-11*sigma,hi=Math.max(...F)+11*sigma,dt=(hi-lo)/N;
  for(let l=0;l<N;l++){const y=lo+(l+.5)*dt,q=F.map(v=>norm(y,v,sigma)),d=dot(p,q);
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)H[i][j]+=dt*Math.sqrt(p[i]*p[j])*q[i]*q[j]/d;
  }
  let tr=H.reduce((s,r,i)=>s+r[i],0)-1,avg=0;
  for(let i=0;i<n;i++){near(dot(H[i],p.map(Math.sqrt)),Math.sqrt(p[i]),"constant invariant");
   for(let j=0;j<n;j++){avg+=p[i]*p[j]*Math.exp(((F[i]-F[j])/sigma)**2);near(H[i][j],H[j][i],"self-adjoint");}
  }
  ok(tr>=-1e-10,"trace positive");ok(tr<=avg-1+1e-9,"pair trace bound");
  ok(tr<=Math.expm1((diam/sigma)**2)+1e-9,"diameter trace budget");
  ok(tr<=Math.exp(varF/(2*sigma*sigma))*dot(p,F.map(v=>Math.exp(((v-mu)/sigma)**2)))-1+1e-9,"centered trace budget");
  // Orthonormal centered basis by Gram-Schmidt in Euclidean sqrt-prior coordinates.
  const basis=[p.map(Math.sqrt)];
  for(let j=0;j<n&&basis.length<n;j++){let v=Array.from({length:n},(_,i)=>+(i===j));for(const u of basis){const a=dot(v,u);v=v.map((w,i)=>w-a*u[i]);}let r=Math.hypot(...v);if(r>1e-8)basis.push(v.map(w=>w/r));}
  const E=basis.slice(1),vis=E.map(v=>dot(v,H.map(row=>dot(row,v))));
  near(vis.reduce((a,b)=>a+b,0),tr,"centered visibility trace");
  for(let m=1;m<=E.length;m++){const lambda=.1+.8*rng(),r=Math.min(...vis.slice(0,m));ok(r<=tr/m+1e-9,"hidden dimension bound");const rv=lambda*(1-r);ok(rv>=lambda*(1-tr/m)-1e-9,"hidden spectral lower");}
 }
 for(const L of [10,100,1000,10000])for(const E of [.1,1,3]){
  const R=Math.floor(E*L/(4*Math.PI*Math.sqrt(3)));
  if(R>=1){const modes=((2*R+1)**3-1)/2;ok(Number.isInteger(modes),"momentum pair count");ok(4*Math.PI*Math.sqrt(3)*R/L<=E+1e-10,"singlet energies");}
 }
 return {status:"PASS",checks,finitePriors:120,maxResidual};
}
console.log(JSON.stringify(main(),null,2));

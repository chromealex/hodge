// QM-56: auxiliary reversible circle transfer; not the SU(2) Wilson vacuum.
function main(){
 let checks=0, maxResidual=0, maxEigenResidual=0;
 const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m)=>{const e=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,e);ok(e<2e-8,m)};
 const N=160, t=Array.from({length:N},(_,i)=>2*Math.PI*i/N), cos=t.map(Math.cos),sin=t.map(Math.sin);
 const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
 for(const beta of [.1,1,3,7,12])for(const H of [.4,1.3]){
  const M=cos.map(x=>Math.exp(beta*H*(x-1)/2));
  const E=t.map(x=>t.map(y=>Math.exp(beta*(Math.cos(x-y)-1))));
  let omega=Array(N).fill(1/Math.sqrt(N)),err=Infinity;
  for(let iter=0;iter<20000;iter++){
   const A=M.map((m,i)=>m*omega[i]);
   const y=E.map((row,i)=>M[i]*dot(row,A));
   const norm=Math.hypot(...y), next=y.map(x=>x/norm);
   err=Math.max(...next.map((x,i)=>Math.abs(x-omega[i])));
   omega=next;if(err<3e-15)break;
  }
  maxEigenResidual=Math.max(maxEigenResidual,err);ok(err<3e-15,"eigenvector");
  const A=M.map((m,i)=>m*omega[i]), nu=omega.map(x=>x*x);
  const F=E.map(row=>dot(row,A));
  const K=E.map((row,i)=>row.map((x,j)=>x*A[j]/F[i]));
  const score=t.map(x=>t.map(y=>Math.sin(y-x)));
  const radial=t.map(x=>t.map(y=>Math.cos(y-x)));
  const mu=K.map((row,i)=>dot(row,score[i]));
  const rad=K.map((row,i)=>dot(row,radial[i]));
  const v=K.map((row,i)=>row.reduce((s,p,j)=>s+p*(score[i][j]-mu[i])**2,0));
  const L1=t.map((x,i)=>beta*(-H*sin[i]+2*mu[i]));
  const L2=t.map((x,i)=>2*beta*beta*v[i]-beta*(H*cos[i]+2*rad[i]));
  const J1=t.map((x,i)=>t.map((y,j)=>beta*(-H*sin[i]+mu[i]+score[i][j])));
  const J2=t.map((x,i)=>t.map((y,j)=>beta*beta*v[i]-beta*(H*cos[i]+rad[i]+radial[i][j])));
  const D=H+2;
  for(let j=0;j<N;j++){
   const back=K[j];
   let lhs=0,rhs=0,cv=0,fisher=0;
   for(let i=0;i<N;i++){
    lhs+=back[i]*J2[i][j];rhs-=back[i]*J1[i][j]**2;
    cv+=back[i]*v[i];fisher+=back[i]*J1[i][j]**2;
    near(nu[i]*K[i][j],nu[j]*K[j][i],"detailed balance");
   }
   near(lhs,rhs,"fixed V IBP");
   ok(beta*beta*cv+fisher<=beta*D+2e-8,"conditional covariance plus Fisher");
  }
  for(const k of [cos,sin,t.map(x=>Math.cos(3*x)+.3*Math.sin(2*x)),t.map(x=>Math.exp(Math.cos(x))),t.map(x=>1)]){
   const g=K.map(row=>dot(row,k)),gp=K.map((row,i)=>beta*row.reduce((s,p,j)=>s+p*(k[j]-g[i])*(score[i][j]-mu[i]),0));
   const k2=dot(nu,k.map(x=>x*x)),g2=dot(nu,g.map(x=>x*x));
   const I=dot(nu,v.map((x,i)=>x*g[i]**2)), G=dot(nu,gp.map(x=>x*x));
   const fisher=dot(nu,gp.map((x,i)=>(x+g[i]*L1[i])**2));
   near(dot(nu,L2.map((x,i)=>x*g[i]**2)),G-fisher,"marginal weighted IBP");
   const T=dot(nu,v.map((x,i)=>x*dot(K[i],k.map(z=>z*z))));
   ok(G<=beta*beta*(T-I)+2e-8,"conditional score CS");
   ok(T<=D*k2/beta+2e-8,"weighted conditional bound");
   ok(3*I+fisher/(beta*beta)<=D*(g2+k2)/beta+2e-8,"combined inequality");
   ok(G<=beta*D*k2+2e-8,"volume-free derivative");
  }
 }
 return {status:"PASS",checks,grid:N,models:10,maxResidual,maxEigenResidual};
}
console.log(JSON.stringify(main(),null,2));

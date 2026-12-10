// Auxiliary positive matrices and hidden-spin controls, not Wilson simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 let seed=7801;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,i)=>s+v*B[i][j],0))),tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),I=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j))),mv=(A,x)=>A.map(r=>r.reduce((s,v,i)=>s+v*x[i],0)),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 for(let k=0;k<2000;k++){
  const R=Array.from({length:3},()=>Array.from({length:3},()=>2*rng()-1)),H=mul(R,tr(R)),scale=.95/Math.max(...H.map(r=>r.reduce((s,v)=>s+Math.abs(v),0))),T=H.map(r=>r.map(v=>v*scale));
  const A=T[0][0],b=[T[1][0],T[2][0]],C=T.slice(1).map(r=>r.slice(1)),c=(C[0][0]+C[1][1]+Math.hypot(C[0][0]-C[1][1],2*C[0][1]))/2;
  const z=c+(1-c)*(.1+.8*rng()),G=[1],M=[],MM=[],L=8;
  let pow=I(3);for(let n=1;n<=L+3;n++){pow=mul(pow,T);G.push(pow[0][0])}
  let v=b.slice();for(let j=0;j<=L;j++){M.push(dot(b,v));v=mv(C,v);ok(M[j]>=-1e-12,"positive memory");if(j)ok(M[j]<=c*M[j-1]+1e-12,"geometric memory");}
  for(let n=1;n<=L+1;n++){
   let rhs=A*G[n];for(let j=0;j<n;j++)rhs+=M[j]*G[n-1-j];near(G[n+1],rhs,"renewal");
   let rec=G[n+1]-A*G[n];for(let j=0;j<n-1;j++)rec-=MM[j]*G[n-1-j];MM.push(rec);near(rec,M[n-1],"memory recovery");
  }
  const d0=z-C[0][0],d1=z-C[1][1],det=d0*d1-C[0][1]**2;
  const full=(d1*b[0]**2+2*C[0][1]*b[0]*b[1]+d0*b[1]**2)/det;
  let partial=0;for(let j=0;j<L;j++)partial+=M[j]/z**(j+1);
  const upper=partial+M[L]/(z**L*(z-c));
  ok(partial<=full+1e-10,"memory lower");ok(full<=upper+1e-10,"memory upper");
  const detFull=(z-A)*det-(d1*b[0]**2+2*C[0][1]*b[0]*b[1]+d0*b[1]**2);
  near(detFull,det*(z-A-full),"Schur determinant");
  if(A+upper<=z)ok(detFull>=-1e-10,"sufficient gap certificate");
  if(A+partial>z)ok(detFull<1e-10,"necessary gap failure");
 }
 for(const eps of [.1,.01,.001,.0001,.00001]){
  const r=.25,s=1-eps,u=.5,v=eps;
  for(let m=1;m<=100;m++){const g=u*u*r**m+v*v*s**m;ok(Math.abs(g-u*u*r**m)<=eps**2+1e-15,"hidden mode finite time");ok(g>=v*v*s**m-1e-15,"late slow contribution");}
  const m=Math.ceil(Math.log(u*u/(v*v))/Math.log(s/r))+1;ok(v*v*s**m>=u*u*r**m,"hidden crossover");
  ok(u+v<=1,"valid binary emission");
 }
 return {status:"PASS",checks,randomPositiveMatrices:2000,maxResidual};
}
console.log(JSON.stringify(main(),null,2));

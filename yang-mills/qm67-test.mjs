// QM-67: sparse positive matrix resolvent, residual and Wilson incidence controls.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m,t=1e-8)=>{let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 let seed=6701;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mv=(A,x)=>A.map(r=>dot(r,x)),norm=x=>Math.sqrt(dot(x,x));
 const invert=A=>{let n=A.length,B=A.map((r,i)=>r.concat(Array.from({length:n},(_,j)=>+(i===j))));for(let i=0;i<n;i++){let p=B[i][i];if(!(p>0))throw Error("pivot");B[i]=B[i].map(x=>x/p);for(let j=0;j<n;j++)if(j!==i){let f=B[j][i];B[j]=B[j].map((x,k)=>x-f*B[i][k]);}}return B.map(r=>r.slice(n));};
 for(const n of [4,8,16,32])for(const beta of [.01,.1,1,10,50])for(const eta of [.01,.3,1,4*beta,20]){
  const A=Array.from({length:n},()=>Array(n).fill(0));
  for(let i=0;i<n-1;i++){let w=beta*(.01+.99*rng());A[i][i]+=w;A[i+1][i+1]+=w;A[i][i+1]=A[i+1][i]=-w}
  for(let i=0;i<n;i++)A[i][i]+=.0001+rng()*.1;
  const T=A.map((row,i)=>row.map((v,j)=>v+(i===j?eta:0))),R=invert(T),S=invert(A),B=S.map((row,i)=>row.map((v,j)=>v-R[i][j]));
  const alpha=Math.log1p(eta/(28*beta));
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   ok(Math.abs(R[i][j])<=2/eta*Math.exp(-alpha*Math.abs(i-j))+1e-9,"Combes Thomas entry");
   near(dot(T[i],R.map(r=>r[j])),+(i===j),"inverse");
   near(B[i][j],eta*dot(S[i],R.map(r=>r[j])),"resolvent split");
  }
  for(let k=0;k<8;k++){let x=Array.from({length:n},()=>2*rng()-1),d=dot(x,x),r=dot(x,mv(R,x)),b=dot(x,mv(B,x));
   ok(r>=-1e-8&&r<=d/eta+1e-8,"regularized operator bound");ok(b>=-1e-8,"positive residual");near(r+b,dot(x,mv(S,x)),"covariance split");
   const mixed=r-x.reduce((s,v,i)=>s+v*v*R[i][i],0);ok(mixed<=d/eta+1e-8,"mixed upper");
  }
 }
 for(const n of [4,5,8]){
  const coord=(x,d)=>Math.floor(x/n**d)%n,shift=(x,d,s)=>x+((coord(x,d)+s+n)%n-coord(x,d))*n**d;
  const M=3*n**3,N=4*M,adj=Array.from({length:N},()=>new Set());
  const connect=(i,j)=>{if(i!==j){adj[i].add(j);adj[j].add(i)}};
  for(let t=0;t<4;t++)for(let x=0;x<n**3;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const p=[3*x+i,3*shift(x,i,1)+j,3*shift(x,j,1)+i,3*x+j].map(v=>t*M+v);for(let k=0;k<4;k++)for(let l=k+1;l<4;l++)connect(p[k],p[l]);
  }
  for(let t=0;t<3;t++)for(let l=0;l<M;l++)connect(t*M+l,(t+1)*M+l);
  for(let i=0;i<N;i++){ok(adj[i].size<=14,"local degree");ok([...adj[i]].filter(j=>Math.floor(i/M)===Math.floor(j/M)).length<=12,"spatial degree");}
 }
 return {status:"PASS",checks,finiteResolventModels:100,maxResidual};
}
console.log(JSON.stringify(main(),null,2));

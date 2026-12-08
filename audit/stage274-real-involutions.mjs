// Stages 273–274: exact real-involution and Cayley intersection fixtures.
function audit(){
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const C=[[1,-5,15,-20,15],[0,1,0,0,0],[0,1,0,0,-1],[0,1,0,-1,0],[0,1,-1,0,0]];
const row=[2,-6,15,-20,15],H=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>row[Math.abs(i-j)]));
const I=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>Number(i===j)));
const S0=[[1,0,0,0,0],[0,2,2,1,0],[0,0,-1,0,1]];
const primes=[53,149,439,503,599,743];
let cases=0;
for(const p of primes){
 const mod=x=>((x%p)+p)%p;
 const inv=x=>{x=mod(x);if(!x)throw Error('zero inverse');let y=1,n=p-2;while(n){if(n%2)y=mod(y*x);x=mod(x*x);n=Math.floor(n/2)}return y};
 const tr=A=>A[0].map((_,i)=>A.map(r=>r[i]));
 const mm=(A,B)=>A.map(r=>tr(B).map(c=>mod(r.reduce((s,v,i)=>s+v*c[i],0))));
 const add=(A,B)=>A.map((r,i)=>r.map((v,j)=>mod(v+B[i][j])));
 const sc=(A,c)=>A.map(r=>r.map(v=>mod(v*c)));
 const eq=(A,B)=>A.every((r,i)=>r.every((v,j)=>mod(v-B[i][j])===0));
 const mv=(A,v)=>mm(A,v.map(x=>[x])).map(r=>r[0]);
 const bil=(u,v)=>mod(u.reduce((s,x,i)=>s+x*mv(H,v)[i],0));
 function reduce(A){A=A.map(r=>r.map(mod));let piv=[],r=0;for(let j=0;j<A[0].length&&r<A.length;j++){
  let k=r;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;
  [A[k],A[r]]=[A[r],A[k]];let u=inv(A[r][j]);A[r]=A[r].map(x=>mod(x*u));
  for(let i=0;i<A.length;i++)if(i!==r){let c=A[i][j];A[i]=A[i].map((x,h)=>mod(x-c*A[r][h]))}piv.push(j);r++
 }return {A,piv}}
 const rank=A=>reduce(A).piv.length;
 const inverse=A=>{const r=reduce(A.map((row,i)=>row.concat(I[i])));if(r.piv.slice(0,5).some((j,i)=>j!==i)||r.piv.length!==5)throw Error('singular');return r.A.map(r=>r.slice(5))};
 const det=A=>{A=A.map(r=>r.map(mod));let z=1;for(let j=0;j<A.length;j++){let i=j;while(i<A.length&&!A[i][j])i++;if(i===A.length)return 0;if(i!==j){[A[i],A[j]]=[A[j],A[i]];z=mod(-z)}let a=A[j][j];z=mod(z*a);let b=inv(a);for(let i=j+1;i<A.length;i++){let c=mod(A[i][j]*b);for(let k=j;k<A.length;k++)A[i][k]=mod(A[i][k]-c*A[j][k])}}return z};
 ck(rank(H)===5,'H nondegenerate');ck(eq(mm(C,C),I),'involution');ck(eq(mm(tr(C),mm(H,C)),H),'isometry');ck(det(C)===1,'det C');ck(rank(add(C,sc(I,-1)))===2,'plus dim');ck(rank(add(C,I))===3,'minus dim');
 ck(S0.every(v=>mv(C,v).every((x,i)=>mod(x-v[i])===0)),'S basis');
 let ns=[];for(const col of tr(add(C,sc(I,-1)))){if(col.every(x=>!x))continue;if(!ns.length||rank(tr(ns.concat([col])))>ns.length)ns.push(col)}
 ck(ns.length===2,'N basis');ck(ns.every(v=>mv(C,v).every((x,i)=>mod(x+v[i])===0)),'minus eigenspace');
 function orthogonal(vs){
  vs=vs.map(v=>v.map(mod));let out=[];
  while(vs.length){let k=vs.findIndex(v=>bil(v,v)!==0);
   if(k<0){let found=false;for(let i=0;i<vs.length&&!found;i++)for(let j=i+1;j<vs.length&&!found;j++)if(bil(vs[i],vs[j])){vs[i]=vs[i].map((v,h)=>mod(v+vs[j][h]));k=i;found=true}
    if(!found)throw Error('degenerate');
   }
   let v=vs.splice(k,1)[0],d=inv(bil(v,v));out.push(v);vs=vs.map(w=>w.map((x,h)=>mod(x-bil(w,v)*d*v[h])))
  }return out
 }
 const S=orthogonal(S0),N=orthogonal(ns);
 ck(S.every(s=>N.every(n=>bil(s,n)===0)),'orthogonal blocks');
 const outer=(u,v)=>u.map(x=>v.map(y=>mod(x*y)));
 const X=(s,n)=>add(outer(n,mv(H,s)),sc(outer(s,mv(H,n)),-1));
 const X1=add(X(S[0],N[0]),X(S[1],N[1])),X2=X(S[2],N[0]);
 ck(eq(add(mm(tr(X1),H),mm(H,X1)),sc(I,0)),'skew 1');ck(eq(add(mm(tr(X2),H),mm(H,X2)),sc(I,0)),'skew 2');
 let usable=0;
 for(let a=1;a<=12;a++){
  const g=x=>{const A=add(I,sc(x,a)),B=add(I,sc(x,-a));return det(B)?mm(A,inverse(B)):null};
  const g1=g(X1),g2=g(X2);if(!g1||!g2)continue;
  for(const z of [g1,g2]){ck(eq(mm(tr(z),mm(H,z)),H),'Cayley isometry');ck(det(z)===1,'Cayley determinant')}
  const C1=mm(g1,mm(C,inverse(g1))),C2=mm(g2,mm(C,inverse(g2)));
  const d0=add(C,sc(I,-1)),d1=add(C1,sc(I,-1)),d2=add(C2,sc(I,-1));
  ck(rank(d0.concat(d1))===4,'two fixed spaces dimension one');
  ck(rank(d0.concat(d1,d2))===5,'three fixed spaces zero');
  ck(mv(C1,mv(g1,S[0])).every((x,i)=>mod(x-mv(g1,S[0])[i])===0),'transported vector tautology');
  cases++;usable++;
 }
 ck(usable>0,'nonempty fixtures');
}
return {status:'PASS',checks,primes:primes.length,cayleyFixtures:cases}
}console.log(JSON.stringify(audit(),null,2));

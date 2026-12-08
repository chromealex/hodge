// Stages 317–318: exact exterior connection and projective chart fixtures.
function audit(){
const I=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
const Z=n=>Array.from({length:n},()=>Array(n).fill(0n));
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const scale=(a,k)=>a.map(r=>r.map(v=>v*k));
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0n)));
const eq=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0n);
const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j]);
function wedgeLie(a){return pairs.map(([i,j])=>pairs.map(([k,l])=>
 a[i][k]*BigInt(j===l)-a[j][k]*BigInt(i===l)+BigInt(i===k)*a[j][l]-BigInt(j===k)*a[i][l]));}
function wedge(a){return pairs.map(([i,j])=>pairs.map(([k,l])=>a[i][k]*a[j][l]-a[i][l]*a[j][k]));}
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const R=Z(5);R[4]=[1n,-31n,90n,-65n,15n];
const M0=Z(5);for(let i=0;i<4;i++){M0[i][i]=-BigInt(i+1);M0[i][i+1]=1n}M0[4]=[1n,-31n,90n,-65n,10n];
const W=wedgeLie(R);
ck(eq(mul(R,R),scale(R,15n)),'rank-one conifold residue');
ck(eq(mul(W,W),scale(W,15n)),'wedge conifold two eigenvalues');
ck(tr(W)===60n,'wedge conifold eigenvalue multiplicity four');
const M1=add(R,scale(M0,-1n)),V=wedgeLie(M1);
ck(V.every((r,i)=>r.every((v,j)=>j>=i||v===0n)),'wedge infinity triangular');
ck(pairs.every(([i,j],k)=>V[k][k]===BigInt(i+j+2)),'infinity exponents');
for(let e=1;e<=60;e++){
 const scalar=(xs,q)=>xs.every(x=>(x-xs[0])*e%q===0);
 ck(scalar([0,0,0,0,-5],2)===(e%2===0),'standard conifold projective order');
 ck(scalar([0,0,0,0,0,0,-5,-5,-5,-5],2)===(e%2===0),'wedge conifold projective order');
 ck(scalar([1,2,3,4,5],6)===(e%6===0),'standard infinity projective order');
 ck(scalar(pairs.map(([i,j])=>i+j+2),6)===(e%6===0),'wedge infinity projective order');
}
const U=I(5);U[0][1]=1n;
let Up=I(5);for(let k=1;k<=30;k++){Up=mul(Up,U);ck(!eq(wedge(Up),I(10)),'wedge unipotent witness');}
// Exact first-row cyclicity in the pole basis: first four covariant derivatives
// of e1 have leading coefficients (1-c)^j, no terms beyond column j+1.
function pAdd(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n))}
function pMul(a,b){const r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r}
function pDer(a){return a.length>1?a.slice(1).map((v,i)=>v*BigInt(i+1)):[0n]}
function pEq(a,b){return pAdd(a,b.map(v=>-v)).every(v=>v===0n)}
let p=[[1n],[0n],[0n],[0n],[0n]],leading=[1n];
for(let j=0;j<=4;j++){
 ck(pEq(p[j],leading)&&p.slice(j+1).every(q=>q.every(v=>v===0n)),'cyclic first row leading term');
 p=p.map((q,i)=>p.reduce((s,v,k)=>pAdd(s,pMul(v,[M0[k][i],M1[k][i]])),pMul(pDer(q),[0n,6n,-6n])));
 leading=pMul(leading,[1n,-1n]);
}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const qa=([a,b],[c,d])=>Q(a*d+b*c,b*d),qm=([a,b],[c,d])=>Q(a*c,b*d),qn=([a,b])=>[-a,b];
const qmat=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>qa(s,qm(v,b[i][j])),Q(0))));
const qadd=(a,b)=>a.map((r,i)=>r.map((v,j)=>qa(v,b[i][j])));
const qscale=(a,k)=>a.map(r=>r.map(v=>qm(v,k)));
const qzero=n=>Z(n).map(r=>r.map(x=>Q(x)));
const qI=n=>I(n).map(r=>r.map(x=>Q(x)));
const qeq=(a,b)=>a.every((r,i)=>r.every(([v,d],j)=>v===b[i][j][0]&&d===b[i][j][1]));
const qW=a=>pairs.map(([i,j])=>pairs.map(([k,l])=>qa(qm(a[i][k],a[j][l]),qn(qm(a[i][l],a[j][k])))));
function qpolyProd(a,b,n,dim){let r=qzero(dim);for(let j=0;j<=n;j++)r=qadd(r,qmat(a[j],b[n-j]));return r}
const order=16,fixtures=[];
function vp(n,p){let v=0;if(!n)return Infinity;while(n%p===0n){n/=p;v++}return v}
for(const [a,b] of [[27n,125n],[8n,1331n]]){
 const k=b-a;ck(vp(k,7n)===2&&vp(a,7n)===0,'common conifold distance');
 const A=add(scale(R,b),scale(M1,-k));
 let prev=Z(5),cur=I(5),fact=1n,F=[qI(5)];
 for(let n=0;n<order;n++){
  let next=add(mul(add(A,scale(I(5),-6n*(k-a)*BigInt(n))),cur),scale(mul(add(scale(M1,k),scale(I(5),6n*k*BigInt(n-1))),prev),6n*a*BigInt(n)));
  prev=cur;cur=next;fact*=BigInt(n+1);F.push(cur.map(r=>r.map(v=>Q(v,(6n*k)**BigInt(n+1)*fact))));
 }
 const E=[];for(let n=0;n<=order;n++)E.push(pairs.map(([i,j])=>pairs.map(([k,l])=>{
  let s=Q(0);for(let h=0;h<=n;h++)s=qa(s,qa(qm(F[h][i][k],F[n-h][j][l]),qn(qm(F[h][i][l],F[n-h][j][k]))));return s;
 })));
 ck(qeq(E[0],qI(10)),'exterior initial matrix');
 // independent exterior differential system, after multiplying by 6(1+u)(k-a*u)
 for(let n=0;n<order;n++){
  let lhs=qscale(E[n+1],Q(6n*k*BigInt(n+1)));
  lhs=qadd(lhs,qscale(E[n],Q(6n*(k-a)*BigInt(n))));
  if(n)lhs=qadd(lhs,qscale(E[n-1],Q(-6n*a*BigInt(n-1))));
  let rhs=qmat(wedgeLie(A).map(r=>r.map(v=>Q(v))),E[n]);
  if(n)rhs=qadd(rhs,qmat(wedgeLie(scale(M1,a)).map(r=>r.map(v=>Q(v))),E[n-1]));
  ck(qeq(lhs,rhs),'independent exterior coefficient equation');
 }
 // Projective ratios for first row (Hodge filtration) and first Plucker row.
 const diag=[];
 for(const arr of [F,E]){
  const dim=arr[0].length,rat=[Array.from({length:dim},(_,j)=>Q(j===0?1:0))];
  for(let n=1;n<=order;n++){
   let row=arr[n][0].slice();for(let j=1;j<=n;j++)row=row.map((v,h)=>qa(v,qn(qm(arr[j][0][0],rat[n-j][h]))));
   rat.push(row);
   for(let h=0;h<dim;h++){let s=Q(0);for(let j=0;j<=n;j++)s=qa(s,qm(arr[j][0][0],rat[n-j][h]));ck(s[0]===arr[n][0][h][0]&&s[1]===arr[n][0][h][1],'projective quotient recurrence');}
  }
  diag.push([1,4,8,16].map(n=>({n,largest7Den:Math.max(0,...rat[n].filter(v=>v[0]).map(([a,b])=>vp(b,7n)-vp(a,7n)))})));
 }
 fixtures.push({origin:a+'/'+b,row:diag[0],plucker:diag[1]});
}
return {status:'PASS',checks,order,fixtures};
}
console.log(JSON.stringify(audit(),null,2));

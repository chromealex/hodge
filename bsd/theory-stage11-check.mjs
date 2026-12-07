import {readFileSync} from "node:fs";

function ck(ok,msg){if(!ok)throw Error(msg)}

function mod(a,n){return ((a%n)+n)%n}

function inv(a,n){let r=n,s=mod(a,n),t=0,u=1;while(s){const q=Math.floor(r/s);[r,s]=[s,r-q*s];[t,u]=[u,t-q*u]}ck(r===1,"unit required");return mod(t,n)}

function root(p,a){let x=Array.from({length:p},(_,i)=>i).find(i=>mod(i*i+1,p)===0);ck(x!==undefined,"split prime");let q=p;for(let j=1;j<a;j++){const v=Array.from({length:p},(_,k)=>x+k*q).filter(i=>mod(i*i+1,q*p)===0);ck(v.length===1,"Hensel lift");x=v[0];q*=p}return x}

function g(a,b=0n){return [BigInt(a),BigInt(b)]}

function ga(x,y){return [x[0]+y[0],x[1]+y[1]]}

function gs(x,y){return [x[0]-y[0],x[1]-y[1]]}

function gm(x,y){return [x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]]}

function gc(x){return [x[0],-x[1]]}

function ge(x,y){return x[0]===y[0]&&x[1]===y[1]}

function det(A){if(!A.length)return g(1);return A[0].reduce((z,x,i)=>{const d=gm(x,det(A.slice(1).map(r=>r.filter((_,j)=>j!==i))));return i%2?gs(z,d):ga(z,d)},g(0))}

function evalG(x,u,q){return Number(((x[0]+BigInt(u)*x[1])%BigInt(q)+BigInt(q))%BigInt(q))}

function lift(A,u,q){
 const n=A.length,H=Array.from({length:n},()=>Array.from({length:n},()=>g(0)));
 for(let i=0;i<n;i++){
  H[i][i]=g(A[i][i]);
  for(let j=i+1;j<n;j++){
   const a=mod((A[i][j]+A[j][i])*inv(2,q),q),b=mod((A[i][j]-A[j][i])*inv(2*u,q),q);
   H[i][j]=g(a,b);H[j][i]=gc(H[i][j])
  }
 }
 return H
}

function finiteSurface(p,a){
 const q=p**a,u=root(p,a),fibers=new Uint32Array(q*q);let total=0,kernel=0;
 for(let d1=0;d1<q;d1++)for(let d2=0;d2<q;d2++)for(let x=0;x<q;x++)for(let y=0;y<q;y++){
  // H = [[d2,-bar(lambda)],[-lambda,d1]].
  const lam=mod(x+u*y,q),dual=mod(x-u*y,q),r1=mod(d2-dual,q),r2=mod(d1-lam,q);
  fibers[r1*q+r2]++;total++;
  ck(mod(lam*dual-x*x-y*y,q)===0,"Gaussian norm reduction");
  if(r1===0&&r2===0){
   kernel++;
   ck(mod(d1*d2-x*x-y*y,q)===0,"determinant obstruction");
   ck(mod(d1+d2-2*x,q)===0,"diagonal intersection obstruction")
  }
 }
 ck(total===q**4&&kernel===q*q&&fibers.every(n=>n===q*q),"exact fiber cardinality");
 return {p,a,q,root:u,total,kernel,index:total/kernel,determinantChecks:kernel,diagonalChecks:kernel}
}

function higherControls(){
 let count=0,sharp=0,seed=192837;
 const rng=q=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%q};
 for(const p of [5,13,17])for(const a of [1,2,3])for(const n of [2,3,4,5]){
  const q=p**a,u=root(p,a);
  // A Hermitian lift of each arbitrary matrix with zero row sums.
  for(let k=0;k<8;k++){
   const A=Array.from({length:n},()=>Array.from({length:n},()=>rng(q)));
   for(const r of A)r[n-1]=mod(-r.slice(0,n-1).reduce((x,y)=>x+y,0),q);
   const H=lift(A,u,q);
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)ck(ge(H[i][j],gc(H[j][i]))&&evalG(H[i][j],u,q)===A[i][j],"Hermitian lift");
   const d=det(H);ck(d[1]===0n&&d[0]%BigInt(q)===0n,"real determinant and required divisibility");count++
  }
  // C^n -> C x E^(n-1), (x1,x2-x1,...). Pull back diag(q,1,...,1).
  const B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j?1:i>0&&j===0?-1:0)));
  const H=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>g(B.reduce((z,r,k)=>z+r[i]*r[j]*BigInt(k===0?q:1),0n))));
  const rows=H.map(r=>r.reduce(ga,g(0)));ck(ge(rows[0],g(q))&&rows.slice(1).every(x=>ge(x,g(0))),"sharp row sums");
  ck(ge(det(H),g(q)),"sharp determinant");sharp++;
 }
 return {higherDeterminants:count,sharpExamples:sharp}
}

function residueControls(s7,s8){
 ck(s7.n===34&&s8.n===34&&s7.m===1&&s8.m===2,"prior scope");
 const result=[];
 for(const [q,rows,c] of [[5,s7.rows.map(r=>({prime:r.prime,...r})),s7.coefficientFit],[25,s8.rows.map(r=>({prime:r.prime,...r.hi})),s8.fit]]){
  const u=q===5?2:7;
  ck(c.length===2&&rows.some(r=>r.moments[1]!==0),"nonzero moment");
  const lifts=[];
  for(const [name,lambda] of [["negation",q-1],["CM_i",u],["CM_minus_i",q-u]]){
   const b=c.map(x=>mod((1-lambda)*x,q));inv(1-lambda,q);
   for(const r of rows){
    const w=mod(b[0]*r.weil[0]+b[1]*r.weil[1],q);
    ck(w===mod((1-lambda)*r.moments[1],q),"affine-lift translation comparison");
   }
   ck(rows.some(r=>mod((1-lambda)*r.moments[1],q)!==0),"unshifted lift obstruction");
   lifts.push({name,lambda,translationCoefficients:b,checks:rows.length})
  }
  result.push({q,priorRows:rows.length,priorCoefficients:c,lifts})
 }
 return result
}

function run(s7,s8){
 const surfaces=[[5,1],[5,2],[13,1]].map(([p,a])=>finiteSurface(p,a)),higher=higherControls(),residues=residueControls(s7,s8);
 return {surfaces,higher,residues,counts:{surfaceClasses:surfaces.reduce((s,r)=>s+r.total,0),determinantChecks:surfaces.reduce((s,r)=>s+r.determinantChecks,0)+higher.higherDeterminants,diagonalChecks:surfaces.reduce((s,r)=>s+r.diagonalChecks,0),sharpExamples:higher.sharpExamples,residueChecks:residues.reduce((s,r)=>s+r.lifts.reduce((z,l)=>z+l.checks,0),0)},tests:"PASS"}
}

const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
console.log(JSON.stringify(run(read("./theory-stage07-results.json"),read("./theory-stage08-results.json")),null,2));

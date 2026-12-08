// Stages 307–308: divided polynomial transport and slack auxiliary basis.
function audit(){
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero den');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>plus(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const Z=()=>Array.from({length:5},()=>Array.from({length:5},()=>Q(0))),I=Z();for(let i=0;i<5;i++)I[i][i]=Q(1);
const J=Z();for(let i=0;i<5;i++)J[i][4-i]=Q((-1)**i);
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>plus(v,b[i][j]))),scale=(a,k)=>a.map(r=>r.map(v=>mul(v,k))),tr=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const mm=(a,b)=>a.map((r,i)=>b[0].map((_,j)=>r.reduce((s,v,k)=>plus(s,mul(v,b[k][j])),Q(0))));
const meq=(a,b)=>a.every((r,i)=>r.every((v,j)=>eq(v,b[i][j])));
function solve(A,B){
 const n=A.length,m=B[0].length,T=A.map((r,i)=>r.concat(B[i]));
 for(let i=0;i<n;i++){let p=i;while(p<n&&!T[p][i][0])p++;if(p===n)return null;[T[p],T[i]]=[T[i],T[p]];
  const v=T[i][i];for(let j=i;j<n+m;j++)T[i][j]=div(T[i][j],v);
  for(let k=0;k<n;k++)if(k!==i&&T[k][i][0]){const v=T[k][i];for(let j=i;j<n+m;j++)T[k][j]=sub(T[k][j],mul(v,T[i][j]));}
 }
 return T.map(r=>r.slice(n));
}
const inverse=a=>solve(a,I),msub=(a,b)=>add(a,scale(b,Q(-1)));
const lcm=(a,b)=>a/gcd(a,b)*b,denom=a=>a.flat().reduce((s,v)=>lcm(s,v[1]),1n);
function vp(a){if(!a)throw Error('zero valuation');let v=0;while(a%2n===0n){a/=2n;v++}return v}
function det(A){if(!A.length)return Q(1);return A[0].reduce((s,v,j)=>plus(s,mul(mul(Q((-1)**j),v),det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))))),Q(0))}
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};

const M0=Z(),M1=Z();for(let i=0;i<4;i++){M0[i][i]=Q(-i-1);M0[i][i+1]=Q(1);M1[i][i]=Q(i+1);M1[i][i+1]=Q(-1)}M0[4]=[1,-31,90,-65,10].map(v=>Q(v));M1[4][4]=Q(5);
const R=add(M0,M1);
function nullvec(A,cols){
 let T=A.map(r=>r.slice()),piv=[],i=0;
 for(let j=0;j<cols&&i<T.length;j++){
  let p=i;while(p<T.length&&!T[p][j][0])p++;if(p===T.length)continue;
  [T[p],T[i]]=[T[i],T[p]];let v=T[i][j];for(let h=j;h<cols;h++)T[i][h]=div(T[i][h],v);
  for(let k=i+1;k<T.length;k++)if(T[k][j][0]){let u=T[k][j];for(let h=j;h<cols;h++)T[k][h]=sub(T[k][h],mul(u,T[i][h]));}
  piv.push(j);i++;
 }
 const free=Array.from({length:cols},(_,i)=>i).find(i=>!piv.includes(i));if(free===undefined)throw Error('no null');
 const x=Array.from({length:cols},()=>Q(0));x[free]=Q(1);
 for(let k=piv.length-1;k>=0;k--){let j=piv[k];x[j]=neg(T[k].slice(j+1).reduce((s,v,h)=>plus(s,mul(v,x[j+1+h])),Q(0)))}
 return {x,rank:piv.length};
}
const iz=()=>[0n],trim=p=>{while(p.length>1&&!p.at(-1))p.pop();return p};
const pa=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)));
const ps=(a,b)=>trim(a.map(x=>x*b));
function pm(a,b){let r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return trim(r)}
const pd=a=>a.length===1?[0n]:a.slice(1).map((v,i)=>v*BigInt(i+1));
const zero=p=>p.length===1&&p[0]===0n;
function determinant(A){if(!A.length)return[1n];return A[0].reduce((s,v,j)=>zero(v)?s:pa(s,ps(pm(v,determinant(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))),BigInt((-1)**j))),iz())}
function at(p,x){return p.reduceRight((s,v)=>plus(mul(s,x),Q(v)),Q(0))}
function ord(p,x){if(zero(p))return Infinity;let n=0;while(!at(p,x)[0]){p=pd(p);n++}return n}
const m0=M0.map(r=>r.map(v=>v[0])),m1=M1.map(r=>r.map(v=>v[0]));
function next(P,a,b){
 return P.map((p,j)=>P.reduce((s,v,i)=>pa(s,pm(v,[b*m0[i][j]+a*m1[i][j],a*m1[i][j]])),pm(pd(p),[6n*(b-a),6n*(b-2n*a),-6n*a])));
}
function series(a,b,N){const k=b-a,A=add(scale(R,Q(b)),scale(M1,Q(-k)));let prev=Z(),cur=I,seq=[I],fact=1n;
 for(let n=0;n<N;n++){
  let nxt=add(mm(add(A,scale(I,Q(-6n*(k-a)*BigInt(n)))),cur),scale(mm(add(scale(M1,Q(k)),scale(I,Q(6n*k*BigInt(n-1)))),prev),Q(6n*a*BigInt(n))));
  prev=cur;cur=nxt;fact*=BigInt(n+1);seq.push(scale(cur,Q(1,(6n*k)**BigInt(n+1)*fact)));
 }return seq;
}

function LC(n){let a=1n;for(let i=1;i<=n;i++)a=lcm(a,BigInt(i));return a}
function B(n){return 24n*6n**4n*6n**BigInt(6*n)*LC(6*n)**10n}
function tq(a){while(a.length>1&&!a.at(-1)[0])a.pop();return a}
function pmq(a,b){let r=Array.from({length:a.length+b.length-1},()=>Q(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=plus(r[i+j],mul(a[i],b[j]));return tq(r)}
function paq(a,b){return tq(Array.from({length:Math.max(a.length,b.length)},(_,i)=>plus(a[i]||Q(0),b[i]||Q(0))))}
const scaleq=(p,a)=>tq(p.map(v=>mul(v,a))),deriv=p=>p.length>1?p.slice(1).map((v,i)=>mul(v,Q(i+1))):[Q(0)];
const evalp=(p,t)=>p.reduceRight((s,v)=>plus(mul(s,t),v),Q(0));
function advance(row,j,c,E){
 const M=M0.map((r,i)=>r.map((v,h)=>paq([v],scaleq(c,M1[i][h]))));
 const delta=paq([Q(1)],scaleq(c,Q(-1)));
 return row.map((p,h)=>{
  let w=paq(pmq(pmq(deriv(p),E),delta),pmq(p,scaleq(paq(scaleq(c,Q(2)),[Q(-1)]),Q(j))));
  for(let i=0;i<5;i++)w=paq(w,scaleq(pmq(row[i],M[i][h]),Q(1,6)));
  return scaleq(w,Q(1,j+1));
 });
}
let P=I.map(r=>r.map(v=>[v])),Ps=[P];
for(let j=0;j<15;j++){
 P=P.map(row=>advance(row,j,[Q(0),Q(1)],[Q(0),Q(1)]));Ps.push(P);
 ck(P.flat(1).every(p=>p.length<=j+2),'degree recurrence');
 ck(P.flat(2).every(v=>B(j+1)%v[1]===0n),'exponential clearing polynomial');
}
const results=[];
for(const [a,b,a1,b1] of [[27n,125n,8n,1331n],[8n,1331n,27n,125n]]){
 const target=Q(a1*b-a*b1,a*b1),c=[Q(a,b),Q(a,b)],E=[Q(1),Q(1)];
 const F=series(a,b,15);
 for(let j=0;j<=15;j++){
  const den=Q((b-a)**BigInt(j),b**BigInt(j));
  ck(meq(Ps[j].map(row=>row.map(p=>div(evalp(p,Q(a,b)),den))),F[j]),'independent transport comparison');
 }
 for(const k of [1,2,3,5,6]){
  const d=2*k-1,m=3*k,J=k+9,cols=5*(d+1);
  const seq=series(a,b,m-1),A=[];
  for(let n=0;n<m;n++)for(let i=2;i<5;i++)A.push(Array.from({length:cols},(_,l)=>{let j=Math.floor(l/5),r=l%5;return j<=n?seq[n-j][r][i]:Q(0)}));
  const {x,rank}=nullvec(A,cols);
  const den=x.reduce((s,v)=>lcm(s,v[1]),1n),ints=x.map(([p,q])=>p*(den/q)),g=ints.reduce(gcd,0n);
  let q=Array.from({length:5},(_,i)=>tq(Array.from({length:d+1},(_,j)=>Q(ints[5*j+i]/g))));
  ck(A.every(r=>!r.reduce((s,v,i)=>plus(s,mul(v,x[i])),Q(0))[0]),'auxiliary contact');
  const rows=[];let maxHeight=0,contactChecks=0;
  for(let j=0;j<=J;j++){
   ck(q.every(p=>p.length<=d+j+1),'auxiliary derivative degree');
   const clear=B(j)*b**BigInt(j);
   ck(q.flat().every(v=>clear%v[1]===0n),'auxiliary derivative exponential clearing');
   rows.push(q.map(p=>evalp(p,target)));
   for(let n=0;n<Math.max(0,m-j);n++)for(let col=2;col<5;col++){
    let t=Q(0);for(let r=0;r<5;r++)for(let h=0;h<=n&&h<q[r].length;h++)t=plus(t,mul(q[r][h],seq[n-h][r][col]));
    ck(!t[0],'retained contact');contactChecks++;
   }
   let qden=q.flat().reduce((s,v)=>lcm(s,v[1]),1n);
   let prim=q.flat().map(([v,d])=>v*(qden/d)),gg=prim.reduce(gcd,0n);
   if(gg)maxHeight=Math.max(maxHeight,String(prim.reduce((s,v)=>abs(v/gg)>s?abs(v/gg):s,0n)).length);
   if(j<J)q=advance(q,j,c,E);
  }
  const span=nullvec(rows.map(r=>r.concat([Q(0)])),6).rank;
  ck(span===5,'full recovered rank');
  results.push({origin:a+'/'+b,k,d,m,J,guaranteedContact:Math.max(0,m-J),constraintRank:rank,span,maxHeight,contactChecks});
 }
}
return {status:'PASS',checks,results};
}

console.log(JSON.stringify(audit(),null,2));

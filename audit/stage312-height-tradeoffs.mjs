// Stages 311–312: explicit graph-basis height and near-optimal parameter tradeoffs.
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

function rank(A,n){
 let T=A.map(r=>r.slice()),k=0;
 for(let j=0;j<n&&k<T.length;j++){
  let p=k;while(p<T.length&&!T[p][j][0])p++;if(p===T.length)continue;
  [T[p],T[k]]=[T[k],T[p]];
  let v=T[k][j];for(let h=j;h<n;h++)T[k][h]=div(T[k][h],v);
  for(let i=k+1;i<T.length;i++)if(T[i][j][0]){let w=T[i][j];for(let h=j;h<n;h++)T[i][h]=sub(T[i][h],mul(w,T[k][h]));}
  k++;
 }
 return k;
}
const rectZero=(a,b)=>Array.from({length:a},()=>Array.from({length:b},()=>Q(0)));
const pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
const results=[],kernelResults=[];
for(let m=1;m<=250;m++)for(let s of [1,2,5,10,Math.ceil(m/10)]){
 const l=Math.max(0,Math.ceil((3*m-10)/5)),d=Math.ceil(3*m/5)+s+7,N=5*(d+1),K=3*m,r=4*(d-l+1);
 ck(N-K-r>=s,'box dimension gap');
 ck(5*d-3*m<=5*s+39,'exceptional degree bound');
 const M=m+s+13,D=Math.ceil((3*M+s)/5)-1,S=5*(D+1)-3*M,J=S+9;
 ck(S>=s&&S<=s+4&&M-J>=m,'overshoot contact');
 ck(5*(D+J)<=3*m+9*s+103,'final degree');
}
for(const [a,b,a1,b1] of [[27n,125n,8n,1331n],[8n,1331n,27n,125n]]){
 const F=series(a,b,15),A=F.map(M=>M.slice(0,2).map(r=>r.slice(2))),B=F.map(M=>M.slice(2).map(r=>r.slice(2)));
 const T=[],L=6n*(b-a),target=Q(a1*b-a*b1,a*b1);
 let fact=1n;
 for(let n=0;n<F.length;n++){
  let v=A[n];for(let j=0;j<n;j++)v=msub(v,mm(T[j],B[n-j]));
  T.push(v);
  if(n)fact*=BigInt(n);
  const D=L**BigInt(n)*fact;
  ck(v.flat().every(q=>D%q[1]===0n),'factorial clearing');
  ck(v.flat().every(([p,q])=>abs(p)<=q*512n**BigInt(n)),'Cauchy coefficient fixture');
  let s=rectZero(2,3);for(let j=0;j<=n;j++)s=add(s,mm(T[j],B[n-j]));
  ck(meq(s,A[n]),'independent graph coefficient identity');
  if(![0,2,4,7,9,15].includes(n))continue;
  const m=n+1;
  let maxDigits=0,scales=[];
  const rows=[];
  for(let i=0;i<5;i++){
   let row=Array.from({length:5},()=>[Q(0)]);
   if(i<2){row[i]=[Q(1)];for(let j=2;j<5;j++)row[j]=T.map(M=>neg(M[i][j-2]));}
   else row[i]=Array.from({length:m+1},(_,j)=>Q(j===m?1:0));
   let E=row.flat().reduce((s,v)=>lcm(s,v[1]),1n);
   let ints=row.map(p=>p.map(([v,q])=>v*(E/q))),g=ints.flat().reduce(gcd,0n);
   ck(D%E===0n,'common clearing');
   ints=ints.map(p=>trim(p.map(v=>v/g)));
   scales.push(Q(E,g));rows.push(ints);
   let h=ints.flat().reduce((s,v)=>abs(v)>s?abs(v):s,0n);
   ck(h<=D*512n**BigInt(n),'height fixture');
   maxDigits=Math.max(maxDigits,String(h).length);
  }
  const C=scales.reduce(mul,Q(1)),p=determinant(rows);
  ck(p.length===3*m+1&&p.at(-1)===C[0]&&C[1]===1n&&p.slice(0,-1).every(v=>!v),'monomial determinant');
  const ev=rows.map(r=>r.map(p=>at(p,target)));
  ck(eq(det(ev),mul(C,pow(target,3*m))),'exact endpoint determinant');
  for(const row of rows)for(let k=0;k<m;k++)for(let j=2;j<5;j++){
   let v=Q(0);for(let i=0;i<5;i++)for(let h=0;h<=k&&h<row[i].length;h++)v=plus(v,mul(Q(row[i][h]),F[k-h][i][j]));
   ck(!v[0],'full contact');
  }
  results.push({origin:a+'/'+b,m,maxDigits,clearingDigits:String(D).length});
 }
 for(const m of [3,5,8,10]){
  const d=Math.ceil(3*m/5)+2;
  const constraints=n=>{let rows=[];for(let k=0;k<m;k++)for(let col=2;col<5;col++)rows.push(Array.from({length:5*(n+1)},(_,l)=>{let j=Math.floor(l/5),i=l%5;return j<=k?F[k-j][i][col]:Q(0)}));return rows};
  const H=constraints(d),H0=constraints(d-1),dim=5*(d+1)-rank(H,5*(d+1)),dim0=5*d-rank(H0,5*d);
  const evalRows=I.map((r,i)=>Array.from({length:5*(d+1)},(_,j)=>mul(r[j%5],pow(target,Math.floor(j/5)))));
  const evRank=rank(H.concat(evalRows),5*(d+1))-rank(H,5*(d+1));
  ck(evRank===dim-dim0,'evaluation quotient dimension');
  ck(evRank===5,'finite full evaluation rank');
  kernelResults.push({origin:a+'/'+b,m,d,dimension:dim,evaluationRank:evRank});
 }
}
return {status:'PASS',checks,results,kernelResults};
}

console.log(JSON.stringify(audit(),null,2));

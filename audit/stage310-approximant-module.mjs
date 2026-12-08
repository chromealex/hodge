// Stages 309–310: exact approximant-module basis and monomial determinant.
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

const zq=()=>[Q(0)];
function trimq(p){while(p.length>1&&!p.at(-1)[0])p.pop();return p}
const pqadd=(a,b)=>trimq(Array.from({length:Math.max(a.length,b.length)},(_,i)=>plus(a[i]||Q(0),b[i]||Q(0))));
const pqscale=(a,b)=>trimq(a.map(v=>mul(v,b)));
function shift(p,j){return p.every(v=>!v[0])?zq():Array.from({length:j},()=>Q(0)).concat(p)}
function pdegree(p){return p.length===1&&!p[0][0]?-1:p.length-1}
function lead(row){let d=-1,lp=-1;for(let i=0;i<5;i++){const k=pdegree(row[i]);if(k>=d){d=k;lp=i}}if(d<0)throw Error('zero row');return [d,lp]}
function disc(row,F,n,col){let r=Q(0);for(let i=0;i<5;i++)for(let j=0;j<=n&&j<row[i].length;j++)r=plus(r,mul(row[i][j],F[n-j][i][col]));return r}
function canonical(rows,degs){
 const R=rows.map(row=>row.map(p=>p.slice()));
 for(let i=0;i<5;i++)R[i]=R[i].map(p=>pqscale(p,div(Q(1),R[i][i][degs[i]])));
 for(let i=0;i<5;i++){
  for(;;){
   let best=null;
   for(let j=0;j<5;j++)for(let k=pdegree(R[i][j]);k>=degs[j];k--){
    if(j===i&&k===degs[i])continue;
    if(!R[i][j][k][0])continue;
    if(!best||k>best.k||k===best.k&&j>best.j)best={j,k};
    break;
   }
   if(!best)break;
   const {j,k}=best,v=R[i][j][k],s=k-degs[j];
   if(j===i)throw Error('self leading term');
   R[i]=R[i].map((p,h)=>pqadd(p,pqscale(shift(R[j][h],s),neg(v))));
  }
 }
 return R;
}
const results=[];
for(const [a,b,a1,b1] of [[27n,125n,8n,1331n],[8n,1331n,27n,125n]]){
 const max=10,F=series(a,b,max-1),target=Q(a1*b-a*b1,a*b1);
 let rows=I.map(r=>r.map(v=>[v]));
 for(let m=1;m<=max;m++){
  const n=m-1;
  for(let col=2;col<5;col++){
   const dis=rows.map(row=>disc(row,F,n,col));
   const leads=rows.map(lead);
   const inds=[0,1,2,3,4].filter(i=>dis[i][0]);
   ck(inds.length>0,'nonzero discrepancy');
   inds.sort((i,j)=>leads[i][0]-leads[j][0]||leads[i][1]-leads[j][1]);
   const p=inds[0],pivot=rows[p],v=dis[p];
   for(const i of inds.slice(1))rows[i]=rows[i].map((r,h)=>pqadd(r,pqscale(pivot[h],neg(div(dis[i],v)))));
   rows[p]=pivot.map(p=>shift(p,1));
   ck(rows.every(r=>!disc(r,F,n,col)[0]),'new constraint');
   ck(rows.every((r,i)=>lead(r)[1]===i),'distinct leading positions');
  }
  const degrees=rows.map(r=>lead(r)[0]);
  ck(degrees.reduce((s,v)=>s+v,0)===3*m,'degree sum');
  const lo=Math.max(0,Math.ceil((3*m-10)/5)),hi=3*m-4*lo;
  ck(degrees.every(d=>d>=lo&&d<=hi),'uniform degree window');
  if(![1,2,3,5,8,10].includes(m))continue;
  const R=canonical(rows,degrees);
  ck(R.every((r,i)=>lead(r).join(',')===[degrees[i],i].join(',')),'canonical leading terms');
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   ck(i===j?eq(R[i][j][degrees[j]],Q(1)):pdegree(R[i][j])<degrees[j],'column reduction');
   for(let k=0;k<m;k++)if(j>=2)ck(!disc(R[i],F,k,j)[0],'all contact constraints');
  }
  const intRows=[],rowScales=[];
  let maxDigits=0,common=1n;
  for(const row of R){
   const D=row.flat().reduce((s,v)=>lcm(s,v[1]),1n);
   const A=row.map(p=>p.map(([v,d])=>v*(D/d)));
   const g=A.flat().reduce(gcd,0n);
   const B=A.map(p=>p.map(v=>v/g));intRows.push(B);rowScales.push(Q(D,g));
   common=lcm(common,D);
   maxDigits=Math.max(maxDigits,String(B.flat().reduce((s,v)=>abs(v)>s?abs(v):s,0n)).length);
  }
  const detp=determinant(intRows),C=rowScales.reduce(mul,Q(1));
  ck(C[1]===1n&&detp.length===3*m+1&&detp.at(-1)===C[0]&&detp.slice(0,-1).every(v=>v===0n),'exact monomial determinant');
  const evalMatrix=R.map(r=>r.map(p=>p.reduceRight((s,v)=>plus(mul(s,target),v),Q(0))));
  let power=Q(1);for(let i=0;i<3*m;i++)power=mul(power,target);
  ck(eq(det(evalMatrix),power),'target determinant exact');
  results.push({origin:a+'/'+b,m,degrees,lower:lo,upper:hi,primitiveHeightDigits:maxDigits,commonCoefficientDenominatorDigits:String(common).length});
 }
}
return {status:'PASS',checks,results};
}

console.log(JSON.stringify(audit(),null,2));

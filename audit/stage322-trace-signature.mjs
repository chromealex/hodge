// Stages 321–322: exact trace signatures, centered moments and flag translations.
function audit(){
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero den');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[b,c])=>mul(a,Q(c,b)),eq=(a,b)=>sub(a,b)[0]===0n;
const zero=(n=5)=>Array.from({length:n},()=>Array.from({length:n},()=>Q(0)));
const I=zero(),J=zero();for(let i=0;i<5;i++){I[i][i]=Q(1);J[i][4-i]=Q((-1)**i)}
const mm=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>add(s,mul(v,b[i][j])),Q(0))));
const ma=(a,b)=>a.map((r,i)=>r.map((v,j)=>add(v,b[i][j])));
const ms=(a,b)=>a.map((r,i)=>r.map((v,j)=>sub(v,b[i][j])));
const meq=(a,b)=>a.every((r,i)=>r.every((v,j)=>eq(v,b[i][j])));
const tr=a=>a.reduce((s,r,i)=>add(s,r[i]),Q(0));
const transpose=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const outer=(v,w)=>v.map(x=>w.map(y=>mul(x,y)));
function rank(A){let T=A.map(r=>r.slice()),k=0;for(let j=0;j<T[0].length&&k<T.length;j++){let p=k;while(p<T.length&&!T[p][j][0])p++;if(p===T.length)continue;[T[p],T[k]]=[T[k],T[p]];let v=T[k][j];for(let h=j;h<T[k].length;h++)T[k][h]=div(T[k][h],v);for(let i=k+1;i<T.length;i++)if(T[i][j][0]){let w=T[i][j];for(let h=j;h<T[i].length;h++)T[i][h]=sub(T[i][h],mul(w,T[k][h]));}k++}return k}
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
function field(poly){
 const d=poly.length,one=Array.from({length:d},(_,i)=>Q(i===0?1:0)),z=one.map(()=>Q(0));
 const basis=i=>one.map((_,j)=>Q(i===j?1:0));
 const fa=(a,b)=>a.map((v,i)=>add(v,b[i]));
 const fs=(a,b)=>a.map((v,i)=>sub(v,b[i]));
 const sc=(a,k)=>a.map(v=>mul(v,k));
 const prod=(a,b)=>{
  const v=Array.from({length:2*d-1},()=>Q(0));
  for(let i=0;i<d;i++)for(let j=0;j<d;j++)v[i+j]=add(v[i+j],mul(a[i],b[j]));
  for(let i=v.length-1;i>=d;i--)for(let j=0;j<d;j++)v[i-d+j]=sub(v[i-d+j],mul(v[i],Q(poly[j])));
  return v.slice(0,d);
 };
 const trace=a=>one.reduce((s,_,i)=>add(s,prod(a,basis(i))[i]),Q(0));
 const mean=a=>div(trace(a),Q(d));
 const pow=(a,n)=>{let r=one;while(n--)r=prod(r,a);return r};
 return {d,one,z,basis,fa,fs,sc,prod,trace,mean,pow};
}

function inertia(A){
 let p=0,n=0,z=0;A=A.map(r=>r.slice());
 while(A.length){
  let k=A.findIndex((r,i)=>r[i][0]!==0n);
  if(k<0){
   let i=-1,j=-1;
   for(let h=0;h<A.length&&i<0;h++)for(let l=h+1;l<A.length;l++)if(A[h][l][0]){i=h;j=l;break}
   if(i<0){z+=A.length;break}
   A[i]=A[i].map((v,h)=>add(v,A[j][h]));
   for(let h=0;h<A.length;h++)A[h][i]=add(A[h][i],A[h][j]);
   k=i;
  }
  [A[0],A[k]]=[A[k],A[0]];
  for(const r of A)[r[0],r[k]]=[r[k],r[0]];
  const q=A[0][0];if(q[0]>0n)p++;else n++;
  A=A.slice(1).map((r,i)=>r.slice(1).map((v,j)=>sub(v,div(mul(r[0],A[0][j+1]),q))));
 }
 return [p,n,z];
}
const results=[];
function test(poly,getXY,signature,name){
 const F=field(poly),{d,one,z,basis,fa,fs,sc,prod,trace,mean,pow}=F;
 const [r1,r2]=signature;ck(r1+2*r2===d&&r1>=1,'real field signature');
 const gram=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>trace(prod(basis(i),basis(j)))));
 ck(inertia(gram).join(',')===[r1+r2,r2,0].join(','),'trace signature');
 const center=v=>fs(v,sc(one,mean(v)));
 const traceless=Array.from({length:d-1},(_,i)=>center(basis(i+1)));
 const tg=traceless.map(v=>traceless.map(w=>trace(prod(v,w))));
 ck(inertia(tg).join(',')===[r1+r2-1,r2,0].join(','),'traceless signature');
 const [X,Y]=getXY(F),x=center(X),y=center(Y),r=rank([x,y]);
 const C=[x,y].map(v=>[x,y].map(w=>mean(prod(v,w))));
 const R=rank(C);
 ck(R<=r&&R>=Math.max(0,r-r2,2*r-(d-1)),'radical rank bound');
 if(!r)return;
 let first=null;
 for(let k=1;k<=d;k++){
  const mon=[];
  for(let j=0;j<=k;j++)for(let i=0;i<=j;i++)mon.push(prod(pow(x,i),pow(y,j-i)));
  const h=rank(mon);
  ck(h>=Math.min(d,r+k),'primitive linear growth');
  if(k>1&&first===null){
   const moments=Array.from({length:k+1},(_,i)=>mean(prod(pow(x,i),pow(y,k-i))));
   if(moments.some(v=>v[0]))first=k;
  }
 }
 const bound=Math.min(d,2*Math.max(1,r2-r+2));
 ck(first!==null&&first<=bound,'signature moment bound');
 results.push({name,degree:d,realEmbeddings:r1,complexPairs:r2,affineDimension:r,defectRank:R,firstMoment:first,bound});
}
test([-2n,0n],F=>[F.basis(1),F.z],[2,0],'real quadratic');
test([1n,0n,-10n,0n],F=>[F.basis(1),F.pow(F.basis(1),2)],[4,0],'totally real biquadratic');
for(let d=3;d<=12;d++){
 const p=Array(d).fill(0n);p[0]=-2n;const r1=d%2?1:2;
 test(p,F=>[F.basis(1),F.z],[r1,(d-r1)/2],'radical degree '+d+' one coordinate');
 test(p,F=>[F.basis(1),F.pow(F.basis(1),2)],[r1,(d-r1)/2],'radical degree '+d+' two coordinates');
}
for(let d=1;d<=100;d++)for(let s=0;2*s<d;s++)for(let r=1;r<=Math.min(2,d-1);r++){
 const k=Math.max(1,s-r+2);
 ck(Math.min(d,r+k)-1>s,'isotropy contradiction at chosen degree');
}
// Translation of an arbitrary normalized line in the radical.
const w=I[2],dual=v=>v.map((_,i)=>mul(v[4-i],Q((-1)**i)));
for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++){
 const v=[Q(x,3),Q(y,7),Q(0),Q(0),Q(0)];
 const N=ms(outer(v,dual(w)),outer(w,dual(v)));
 const N2=mm(N,N),U=ma(ma(I,N),N2.map(r=>r.map(z=>div(z,Q(2)))));
 ck(meq(mm(N2,N),zero()),'translation nilpotence');
 ck(meq(ma(mm(transpose(N),J),mm(J,N)),zero()),'translation infinitesimal isometry');
 ck(meq(mm(mm(transpose(U),J),U),J),'translation isometry');
 ck(U.every((row,i)=>eq(row[2],add(w[i],v[i]))),'arbitrary line translation');
 ck(U.every((row,i)=>i<2||row.slice(0,2).every(z=>!z[0])),'radical preservation');
 ck(U.slice(3).every(row=>row.slice(0,3).every(z=>!z[0])),'filtration preservation');
 ck(eq(tr(N),Q(0)),'trace zero');
}
return {status:'PASS',checks,results};
}

console.log(JSON.stringify(audit(),null,2));

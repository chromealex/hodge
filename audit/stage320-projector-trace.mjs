// Stages 319–320: trace of conjugate projectors and centered moment identities.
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
const results=[];
function test(poly,getXY,expectedRank,expectedMoment,name){
 const F=field(poly),{d,one,z,basis,fa,fs,sc,prod,mean,pow}=F,[X,Y]=getXY(F);
 const w=[X,Y,one,z,z],mu=w.map(mean),center=w.map((v,i)=>fs(v,sc(one,mu[i])));
 // q(w,w)=1; compute the actual averaged rank-one projector in the field.
 const dual=w.map((_,i)=>sc(w[4-i],Q((-1)**i)));
 const norm=w.reduce((s,v,i)=>fa(s,prod(v,dual[i])),z);
 ck(norm.every((v,i)=>eq(v,one[i])),'constant norm');
 const P=w.map(v=>dual.map(t=>mean(prod(v,t))));
 const P0=mm(outer(mu,mu),J),N=ms(P,P0),N2=mm(N,N);
 ck(meq(mm(P,P),P0),'averaged projector square');
 ck(meq(mm(P0,P0),P0)&&rank(P0)===1,'mean projector rank one');
 ck(meq(N2,zero())&&meq(mm(N,P0),zero())&&meq(mm(P0,N),zero()),'nilpotent defect');
 ck(meq(mm(mm(P,P),P),P0)&&eq(tr(P),Q(1)),'cubic relation and trace');
 ck(meq(mm(P,J),mm(J,transpose(P))),'self adjoint');
 const cov=center.map(v=>center.map(t=>mean(prod(v,t))));
 ck(meq(N,mm(cov,J)),'centered covariance');
 const r=rank(N);ck(r===expectedRank,'expected defect rank');
 const span=rank([one,X,Y])-1;ck(r<=span,'affine rank bound');
 let first=null;
 for(let j=2;j<=d;j++){
  const moments=Array.from({length:j+1},(_,i)=>mean(prod(pow(center[0],i),pow(center[1],j-i))));
  if(moments.some(v=>v[0])&&first===null)first=j;
 }
 ck(first===expectedMoment,'first nonzero centered tensor');
 results.push({name,degree:d,affineDimension:span,defectRank:r,firstNonzeroMoment:first});
}
test([-2n,0n],F=>[F.basis(1),F.z],1,2,'real quadratic');
test([1n,0n,-10n,0n],F=>[F.basis(1),F.pow(F.basis(1),2)],2,2,'totally real biquadratic');
test([-2n,0n,0n],F=>[F.basis(1),F.pow(F.basis(1),2)],2,2,'cubic with two coordinates');
test([-2n,0n],F=>[F.one,F.sc(F.one,Q(3))],0,null,'rational coordinates control');
for(let d=3;d<=12;d++){
 const p=Array(d).fill(0n);p[0]=-2n;
 test(p,F=>[F.basis(1),F.z],0,d,'Eisenstein x^'+d+'-2');
}
return {status:'PASS',checks,results};
}
console.log(JSON.stringify(audit(),null,2));

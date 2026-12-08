// Stage 158: exact beta-log moment transformation and quartic sign brackets.
// BigInt outward intervals only; see handoff for analytic remainder proof.
function audit(){
const S=10n**70n,N=180,G=64;
const ck=(b,m)=>{if(!b)throw Error(m)};
const floor=(a,b)=>{ck(b>0n,"den");return a>=0n?a/b:-((-a+b-1n)/b)},ceil=(a,b)=>-floor(-a,b);
const I=(a,b=1n)=>[floor(BigInt(a)*S,BigInt(b)),ceil(BigInt(a)*S,BigInt(b))];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>{let v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((a,b)=>a<b?-1:a>b?1:0);return[floor(v[0],S),ceil(v[3],S)]};
const scale=(a,n)=>n<0n?scale(neg(a),-n):[a[0]*n,a[1]*n],div=(a,n)=>[floor(a[0],n),ceil(a[1],n)];
const abs=x=>x<0n?-x:x,amax=a=>abs(a[0])>abs(a[1])?abs(a[0]):abs(a[1]),amin=a=>a[0]>0n?a[0]:a[1]<0n?-a[1]:0n;
const inv=a=>{if(a[1]<0n)return neg(inv(neg(a)));ck(a[0]>0n,"inverse interval contains zero");return[floor(S*S,a[1]),ceil(S*S,a[0])]};
const sq=a=>[floor(amin(a)**2n,S),ceil(amax(a)**2n,S)];
const Z=(a=0,b=0,d=1)=>[I(a,d),I(b,d)],ca=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],cn=a=>[neg(a[0]),neg(a[1])],cs=(a,b)=>ca(a,cn(b)),cm=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))],ci=a=>{let r=inv(add(sq(a[0]),sq(a[1])));return[mul(a[0],r),mul(neg(a[1]),r)]},ct=(a,n)=>[scale(a[0],n),scale(a[1],n)],cd=(a,n)=>[div(a[0],n),div(a[1],n)];
const up=a=>amax(a[0])+amax(a[1]),lo=a=>amin(a[0])>amin(a[1])?amin(a[0]):amin(a[1]);
const pow=(a,n)=>{let r=Z(1);while(n--)r=cm(r,a);return r};
const comb=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
const fact=[1n,1n,2n,6n,24n,120n],coef=[1,31,90,65,15];
function solve(zn,zd){
 const z=Z(zn,0,zd), dirs=[...Array(8).fill([0,1]),...Array(64).fill([1,0]),...Array(8).fill([0,-1])];
 let jet=Array.from({length:5},(_,k)=>Array.from({length:5},(_,j)=>k===j?Z(1,0,G**k):Z()));
 let c=Z(),old=[1,0],maxM=0;
 for(const d of dirs){
  const ratio=Z(d[0]*old[0]+d[1]*old[1],d[1]*old[0]-d[0]*old[1]);
  jet=jet.map((row,k)=>row.map(v=>cm(v,pow(ratio,k))));
  const h=Z(d[0],d[1],G);
  const bc=(k,j)=>ct(cm(pow(c,k-j),pow(h,j)),comb(k,j));
  const q=Array.from({length:7},(_,j)=>cn(cm(z,bc(6,j))));q[0]=ca(q[0],Z(1));
  const r=coef.map((v,k)=>Array.from({length:k+2},(_,j)=>ct(cm(cm(z,pow(h,5-k)),bc(k+1,j)),BigInt(v))));
  let den=lo(q[0]);for(let j=1;j<=6;j++)den-=up(q[j])*2n**BigInt(j);ck(den>0n,"singular disk");
  let last=0n;for(let k=0;k<5;k++)for(let j=0;j<r[k].length;j++)last+=fact[k]*up(r[k][j])*2n**BigInt(j);
  const Mi=ceil(last,24n*den),M=Mi>4n?Mi:4n;ck(M===4n,"majorant");maxM=4;
  const qinv=ci(q[0]),qs=q.map(v=>cn(cm(v,qinv))),rs=r.map(row=>row.map(v=>cm(v,qinv)));
  const a=jet.map(row=>row.slice());
  for(let n=0;n<N-4;n++){
    const terms=[];
    for(let j=1;j<=Math.min(6,n);j++){let m=n-j+5;terms.push([m,ct(qs[j],120n*comb(m,5))])}
    for(let k=0;k<5;k++)for(let j=0;j<=Math.min(k+1,n);j++){let m=n-j+k;terms.push([m,ct(rs[k][j],fact[k]*comb(m,k))])}
    a.push(Array.from({length:5},(_,i)=>{let v=Z();for(const [m,w] of terms)v=ca(v,cm(w,a[m][i]));return cd(v,120n*comb(n+5,5))}));
  }
  jet=Array.from({length:5},(_,k)=>Array.from({length:5},(_,i)=>{
   let v=Z();for(let j=k;j<=N;j++)v=ca(v,ct(a[j][i],comb(j,k)));
   let init=jet.reduce((m,row)=>up(row[i])>m?up(row[i]):m,0n);
   let err=ceil(4n*init*2n**(4n*M)*BigInt(N+1)**BigInt(k),2n**BigInt(N+1));
   return v.map(w=>[w[0]-err,w[1]+err]);
  }));
  c=ca(c,h);old=d;
 }
 ck(c[0][0]===S&&c[0][1]===S&&up([c[1],I(0)])===0n,"endpoint");
 const x=jet[0],y=jet[1].map(v=>cm(v,Z(0,G)));
 const W=(a,b)=>cs(cm(x[a],y[b]),cm(x[b],y[a]));
 // Output integer bounds scaled by 10^6, rounded outward.
 const fmt=a=>a.map(v=>[floor(v[0]*1000000n,S).toString(),ceil(v[1]*1000000n,S).toString()]);
 ck(x.every(v=>lo(v)>0n),"one-term nonvanishing");
 const ws=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){const w=W(a,b);ck(lo(w)>0n,"two-term nonvanishing");ws.push({a,b,w:fmt(w)})}
 const triples=[];
 for(const a of [0,1]){
  const b=4-a,k=[W(2,b),cn(W(a,b)),W(a,2)];
  const v=cm(cm(k[0],k[2]),ci(cm(k[1],k[1])));
  ck(v[1][1]<0n,"three-term ratio not strictly negative imaginary");
  triples.push({support:[a,2,b],ratio:fmt(v)});
 }
 
 const idiv=(a,b)=>mul(a,inv(b));
 const L=x.map(v=>idiv(v[0],v[1]));
 const Ld=x.map((v,j)=>idiv(sub(y[j][0],mul(L[j],y[j][1])),v[1]));
 const D=[sub(L[0],L[4]),sub(L[1],L[3])],Dd=[sub(Ld[0],Ld[4]),sub(Ld[1],Ld[3])];
 const sqrt3=[17320508075688772935274463415058723669428052538103806280558069794519330n,17320508075688772935274463415058723669428052538103806280558069794519332n];
 ck(sqrt3[0]>0n&&sqrt3[0]**2n<=3n*S*S&&sqrt3[1]**2n>=3n*S*S,"sqrt3 bounds");
 const a=sub(idiv(D[0],scale(sqrt3,2n)),I(1)),b=sub(div(mul(sqrt3,D[1]),2n),I(1));
 const ad=idiv(Dd[0],scale(sqrt3,2n)),bd=div(mul(sqrt3,Dd[1]),2n);
 const Wab=sub(mul(a,bd),mul(b,ad));
 ck(Wab[0]>0n,"nonzero even-period Wronskian");
 const fmtI=v=>[floor(v[0]*1000000n,S).toString(),ceil(v[1]*1000000n,S).toString()];

 const delta=sub(mul(D[0],Dd[1]),mul(D[1],Dd[0]));
 const r0=idiv(scale(Dd[1],-12n),mul(sqrt3,delta));
 const r1=idiv(scale(Dd[0],-12n),scale(mul(sqrt3,delta),27n));
 const A4=add(sub(r0,scale(r1,9n)),I(2));
 const A2=sub(scale(r0,4n),scale(r1,12n));
 const A0=sub(div(scale(r0,44n),3n),scale(r1,12n));
 ck(A4[0]>0n,"A4 positive");
 const C2=sub(idiv(A2,A4),I(5)),C0=add(sub(idiv(A0,A4),scale(idiv(A2,A4),5n)),I(16,3));
 ck(C2[1]<0n&&C0[0]>0n,"two sign changes necessary");
 const q=y=>add(add(I(y*y,24),mul(I(y,2),C2)),C0);
 const roots=zn===1331?[[9,11],[76,79]]:[[4,5],[63,66]];
 ck(q(roots[0][0])[0]>0n&&q(roots[0][1])[1]<0n&&q(roots[1][0])[1]<0n&&q(roots[1][1])[0]>0n,"two real positive root brackets");
 const Lcap=zn===1331?6n:2n;
 let expNum=0n;for(let i=0;i<=6;i++)expNum+=Lcap**BigInt(i)*720n/factFor(i);
 function factFor(i){let f=1n;for(let j=1;j<=i;j++)f*=BigInt(j);return f}
 ck(expNum*BigInt(zd)>720n*BigInt(zn),"log support bound");
 ck(9n*BigInt(roots[0][0])>Lcap**2n,"both roots inside log moment support");
 return {z:`${zn}/${zd}`,C2:fmtI(C2),C0:fmtI(C0),A4:fmtI(A4),rootBrackets:roots,logSupportCap:String(Lcap),polynomialSigns:[q(roots[0][0]),q(roots[0][1]),q(roots[1][0]),q(roots[1][1])].map(fmtI)};


}
return {status:"PASS",intervalScale:"1000000",workingScale:S.toString(),order:N,pathSteps:80,fibers:[solve(1331,8),solve(125,27)]};
}
function algebra(){
 const ck=(b,m)=>{if(!b)throw Error(m)};
 const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
 const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return[a/g,b/g]};
 const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d);
 const pm=(a,b)=>Array.from({length:5},(_,k)=>Array.from({length:k+1},(_,i)=>mul(a[i],b[k-i])).reduce(add,Q(0)));
 const pp=(a,n)=>{let r=[Q(1),Q(0),Q(0),Q(0),Q(0)];while(n--)r=pm(r,a);return r};
 const sinc=[Q(1),Q(0),Q(-1,6),Q(0),Q(1,120)],sinc6=[Q(1),Q(0),Q(-6),Q(0),Q(54,5)];
 const K=[Q(1),Q(0),Q(-5),Q(0),Q(16,3)];
 const cos=[Q(1),Q(0),Q(-1,2),Q(0),Q(1,24)],sec=[Q(1),Q(0),Q(1,2),Q(0),Q(5,24)];
 const u=pm(K,pp(sinc,6)),v=pm(cos,sec);
 for(let i=0;i<5;i++){
  ck(u[i][0]===sinc6[i][0]&&u[i][1]===sinc6[i][1],"sine quotient");
  ck(v[i][0]===BigInt(i===0)&&v[i][1]===1n,"secant series");
 }
 return {status:"PASS",checks:10};
}
console.log(JSON.stringify({algebra:algebra(),intervals:audit()},null,2));

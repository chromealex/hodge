// Stage 144: common Chebyshev rational approximants and exact denominator checks.
// This does not certify rational independence or arithmetic small linear forms.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d);
const zero=()=>Q(0),ep=()=>Array.from({length:5},zero),epmul=(a,b)=>Array.from({length:5},(_,k)=>Array.from({length:k+1},(_,i)=>mul(a[i],b[k-i])).reduce(add,zero()));
const ps=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)),pm=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
const N=8,mom=[[Q(1),...ep().slice(1)]];
for(let n=0;n<N;n++){let r=mom[n];for(let l=1;l<=5;l++){const a=ep();a[0]=Q(6*n+l,6);a[1]=Q(-1);const b=Array.from({length:5},(_,i)=>Q(1,BigInt(n+1)**BigInt(i+1)));r=epmul(r,epmul(a,b))}mom.push(r)}
const pol=[[1n],[-1n,2n]];for(let n=2;n<=4;n++)pol.push(ps(pm([-2n,4n],pol[n-1]),pol[n-2].map(a=>-a)));
const evalInt=(p,a,b,d=p.length-1)=>p.reduce((r,c,k)=>r+c*a**BigInt(k)*b**BigInt(d-k),0n);
const pow=(v,n)=>{let r=Q(1);while(n--)r=mul(r,v);return r};
const rows=[];
for(let n=1;n<=4;n++){
 const C=pol[n],c=pm(C,C),q=C.slice().reverse(),q2=pm(q,q);
 ck(C.at(-1)===2n**BigInt(2*n-1),"Chebyshev leading coefficient");
 const A=Array.from({length:5},()=>Array.from({length:2*n},zero));
 for(let k=1;k<=2*n;k++)for(let i=0;i<k;i++)for(let j=0;j<5;j++)A[j][2*n-k+i]=add(A[j][2*n-k+i],mul(Q(c[k]),mom[i][j]));
 let checks=0;
 for(let j=0;j<5;j++){
  for(let m=0;m<2*n;m++){
   let f=zero();for(let i=0;i<=Math.min(m,2*n);i++)f=add(f,mul(Q(q2[i]),mom[m-i][j]));
   ck(add(f,neg(A[j][m]))[0]===0n,"Taylor cancellation");checks++;
  }
  let f=zero();for(let i=0;i<=2*n;i++)f=add(f,mul(Q(q2[i]),mom[2*n-i][j]));
  let target=zero();for(let i=0;i<=2*n;i++)target=add(target,mul(Q(c[i]),mom[i][j]));
  ck(add(f,neg(target))[0]===0n,"leading remainder");checks++;
 }
 let L=1n;for(let i=1n;i<=6n*BigInt(2*n-1);i++)L=lcm(L,i);
 const M=6n**BigInt(6*(2*n-1))*L**4n;
 ck(A.flat().every(v=>M%v[1]===0n),"numerator common denominator");
 const fibers=[];
 for(const [a,b] of [[8n,1331n],[27n,125n]]){
  const qint=evalInt(q,a,b);ck(qint>0n,"positive denominator");
  const theta=q.map((v,i)=>BigInt(i)*v),thetaint=evalInt(theta,a,b);
  const den=M*qint**3n,vals=[],dots=[];
  for(let j=0;j<5;j++){
   const an=A[j].map(v=>v[0]*(M/v[1]));
   const anval=evalInt(an,a,b,2*n),daval=evalInt(an.map((v,i)=>BigInt(i)*v),a,b,2*n);
   const v=Q(anval,M*qint**2n),dv=Q(daval*qint-2n*anval*thetaint,den);
   ck(den%v[1]===0n&&den%dv[1]===0n,"evaluated common denominator");
   vals.push(v);dots.push(mul(Q(-6),dv));checks+=2;
  }
  const first=a===8n,terms=first?[[1n,3n],[4n,2n],[1n,10n]]:[[2n,3n],[2n,2n],[1n,4n]];
  let log=zero(),pi=zero(),dl=1n;
  for(let k=1;k<=2*n-1;k++)dl=lcm(dl,BigInt(k));
  dl*=(first?30n:12n)**BigInt(2*n-1);
  for(let k=1;k<=2*n-1;k+=2){
    log=add(log,mul(Q(6,k),terms.reduce((s,[w,d])=>add(s,Q(w,d**BigInt(k))),zero())));
    pi=add(pi,mul(Q(4n*(((k-1)/2)%2?-1n:1n),k),add(Q(1n,2n**BigInt(k)),Q(1n,3n**BigInt(k)))));
  }
  ck(dl%log[1]===0n&&dl%pi[1]===0n,"log/pi denominators");checks+=2;
  const p2=pow(pi,2),p4=pow(pi,4),l2=pow(log,2),l3=pow(log,3),l4=pow(log,4);
  const T=[Q(1),log,add(mul(Q(1,2),l2),mul(Q(-5,2),p2)),add(mul(Q(1,6),l3),mul(Q(-5,2),mul(log,p2))),add(add(mul(Q(1,24),l4),mul(Q(-5,4),mul(l2,p2))),mul(Q(-11,24),p4))];
  const B=epmul(T,vals),DB=epmul(T,dots).map((v,j)=>j?add(v,mul(Q(6),B[j-1])):v);
  const w=j=>add(mul(B[j],DB[1]),neg(mul(DB[j],B[1])));
  const triple=[w(4),mul(p2,w(2)),mul(p4,w(0))],bigDen=24n*den**2n*dl**5n;
  ck(triple.every(v=>bigDen%v[1]===0n),"Wronskian triple denominator");checks+=3;
  fibers.push({x:`${a}/${b}`,hypergeometricDenominatorDigits:den.toString().length,tripleDenominatorDigits:bigDen.toString().length});
 }
 rows.push({n,checks,polynomial:C.map(String),fibers});
}
return {status:"PASS",rows,totalChecks:rows.reduce((s,r)=>s+r.checks,0)};
}
console.log(JSON.stringify(audit(),null,2));

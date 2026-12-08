// Stage 154: direct pole-shift telescoping and balanced-factorial denominator checks.
// This does not establish special-value independence.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
const z=()=>Q(0),E=(a=0)=>Array.from({length:5},(_,i)=>i===0?Q(a):z()),ea=(a,b)=>a.map((v,i)=>add(v,b[i])),en=a=>a.map(neg),em=(a,b)=>Array.from({length:5},(_,i)=>Array.from({length:i+1},(_,j)=>mul(a[j],b[i-j])).reduce(add,z()));
function ei(a){let b=E();b[0]=div(Q(1),a[0]);for(let i=1;i<5;i++)b[i]=neg(div(Array.from({length:i},(_,j)=>mul(a[i-j],b[j])).reduce(add,z()),a[0]));return b}
const H=(a=0)=>Array.from({length:5},(_,i)=>i===0?E(a):E()),ha=(a,b)=>a.map((v,i)=>ea(v,b[i])),hm=(a,b)=>Array.from({length:5},(_,i)=>Array.from({length:i+1},(_,j)=>em(a[j],b[i-j])).reduce(ea,E()));
function hi(a){let b=H();b[0]=ei(a[0]);for(let i=1;i<5;i++)b[i]=em(en(Array.from({length:i},(_,j)=>em(a[i-j],b[j])).reduce(ea,E())),b[0]);return b}
const line=(q,he=1,ee=0)=>{let a=H();a[0][0]=q;a[0][1]=Q(ee);a[1][0]=Q(he);return a},hp=(a,n)=>{let r=H(1);while(n--)r=hm(r,a);return r},hs=(a,q)=>a.map(v=>v.map(w=>mul(w,q)));
const same=(a,b)=>a.every((v,i)=>add(v,neg(b[i]))[0]===0n);
const fact=n=>{let f=1n;for(let i=1;i<=n;i++)f*=BigInt(i);return f};
const d=m=>{let v=1n;for(let i=1;i<=m;i++)v=lcm(v,BigInt(i));return v};
function Ajet(j){let r=H(1);for(let l=1;l<=5;l++)r=hm(r,line(Q(l-6*j,6)));return r}
function Aeval(v){let r=E(1);for(let l=1;l<=5;l++)r=em(r,ea(v,[Q(l,6),...E().slice(1)]));return r}
function evalG(G,v){let a=E();for(let j=1;j<G.length-1;j++){let t=ei(ea(v,E(j))),p=E(1);for(let l=1;l<=5;l++){p=em(p,t);a=ea(a,em(G[j][5-l],p))}}return a}
function rEval(n,c,v){let N=E(1),D=E(1);for(let i=0;i<n;i++){let t=ea(v,E(-i));t[1]=add(t[1],Q(1));for(let l=0;l<5;l++){N=em(N,t);D=em(D,ea(v,E(i+1)))}}return em([c,...E().slice(1)],em(N,ei(D)))}
function pEval(P,v){let a=E();for(let i=P.length-1;i>=0;i--)a=ea(em(a,v),P[i]);return a}
const choose=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
function monomialPart(k,j,l){let out=Array.from({length:5},()=>z());for(let i=0;i<=k-l;i++)out[k-l-i]=Q((i%2?-1n:1n)*choose(l+i-1,i)*BigInt(j)**BigInt(i));return out}
let A=[Q(1)];for(let l=1;l<=5;l++){let b=Array.from({length:A.length+1},z);for(let i=0;i<A.length;i++){b[i]=add(b[i],mul(A[i],Q(l,6)));b[i+1]=add(b[i+1],A[i])}A=b}
let rows=[],checks=0;
for(let n=1;n<=4;n++)for(const [a,b] of [[8n,1331n],[27n,125n]]){
 const c=Q(fact(6*n),fact(n)**6n*6n**BigInt(6*n)),X=Q(b,a),G=Array(n+2).fill(null),L=d(6*n);
 G[n+1]=H();
 for(let j=n;j>=1;j--){
  let R=H(1);for(let i=0;i<n;i++)R=hm(R,hp(line(Q(-j-i),1,1),5));for(let i=1;i<=n;i++)if(i!==j)R=hm(R,hi(hp(line(Q(i-j),1,0),5)));R=hs(R,c);
  let shift=hs(hm(hp(line(Q(-j),1,0),5),G[j+1]),X);
  G[j]=hm(ha(R,shift),hi(Ajet(j)));
  let alt=H();
  for(let t=j;t<=n;t++){
   const h0=Q(BigInt((n-t)%2?-1:1)*fact(6*n)*fact(t+n-1)**5n*fact(6*(j-1))*fact(t),6n**BigInt(6*(n-t+j-1))*fact(n)**6n*fact(t-1)**5n*fact(n-t)**5n*fact(j-1)**6n*fact(6*t));
   ck((6n**BigInt(6*n)*L**7n)%h0[1]===0n,"factorial denominator");checks++;
   let direct=H(1);for(let i=0;i<n;i++)direct=hm(direct,hp(line(Q(-t-i),1,1),5));
   for(let i=1;i<=n;i++)if(i!==t)direct=hm(direct,hi(hp(line(Q(i-t)),5)));
   direct=hs(direct,c);
   for(let k=j;k<t;k++)direct=hm(direct,hp(line(Q(-k)),5));
   for(let k=j;k<=t;k++)direct=hm(direct,hi(Ajet(k)));
   ck(same(direct[0].map((v,i)=>i===0?v:z()),[h0,...E().slice(1)]),"closed constant");checks++;
   alt=ha(alt,hs(direct,pow(X,t-j)));
  }
  for(let k=0;k<5;k++){ck(same(G[j][k],alt[k]),"closed residue identity");checks++}
  for(let k=0;k<5;k++)for(let e=0;e<5;e++){const C=6n**BigInt(6*n)*a**BigInt(n-j)*L**BigInt(7+k+e);ck(C%G[j][k][e][1]===0n,"pole denominator");checks++}
 }
 let P=Array.from({length:5},()=>E());P[0][0]=c;
 for(let j=1;j<=n;j++)for(let l=1;l<=5;l++){
   const g=G[j][5-l];
   for(let k=0;k<=5;k++){const m=monomialPart(k,j,l);for(let i=0;i<5;i++)P[i]=ea(P[i],em(g,[neg(mul(A[k],m[i])),...E().slice(1)]))}
   const m=monomialPart(5,j-1,l);for(let i=0;i<5;i++)P[i]=ea(P[i],em(g,[mul(X,m[i]),...E().slice(1)]));
 }
 const K=6n**BigInt(6*n+5)*a**BigInt(n)*L**15n;
 let den=1n;
 for(const p of P)for(const q of p){ck(K%q[1]===0n,"polynomial denominator");den=lcm(den,q[1]);checks++}
 let correction=E();for(let l=1;l<=5;l++){let t=E();t[5-l]=Q((5-l)%2?-1:1);correction=ea(correction,em(G[1][5-l],t))}
 correction=em(correction,[neg(X),...E().slice(1)]);
 for(const q of correction){ck(K%q[1]===0n,"constant denominator");den=lcm(den,q[1]);checks++}
 for(let k=0;k<=5*n+2;k++){let v=E(k);v[1]=Q(-1);let vm=ea(v,E(-1)),h=E();if(k===0){h=em(correction,[neg(Q(a,b)),...E().slice(1)])}else{let p=E(1);for(let i=0;i<5;i++)p=em(p,v);h=em(p,evalG(G,vm))}
 const lhs=rEval(n,c,v),rhs=ea(pEval(P,v),ea(em(Aeval(v),evalG(G,v)),en(em([X,...E().slice(1)],h))));
 ck(same(lhs,rhs),"telescoping coefficient");checks++;
 }
 rows.push({n,x:a+"/"+b,denominatorDigits:den.toString().length,boundDigits:K.toString().length});
}
return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(audit(),null,2));

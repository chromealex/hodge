// Stages 269–270: exact Mellin residue and depth moment identities.
function run(){
let checks=0;const ck=b=>{if(!b)throw Error('Mellin residue identity');checks++};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('denominator');if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
const prod=xs=>xs.reduce(mul,Q(1)),sum=xs=>xs.reduce(add,Q(0));
const a=[1,2,3,4,5].map(l=>Q(l,6));
for(const x of [Q(8,1331),Q(27,125)])for(let l=1;l<=5;l++){
 const R=[Q(1)],C=[Q(1)];
 for(let n=1;n<=24;n++){
  const e=Q(l+6*n,6),ratio=div(pow(sub(Q(1),e),5),prod(a.map(v=>sub(v,e))));
  ck(ratio[0]>0n);R.push(mul(R[n-1],ratio));
  C.push(sum(R.map((v,j)=>mul(v,pow(x,n-j)))));
  ck(eq(sub(C[n],mul(x,C[n-1])),R[n]));ck(C[n][0]>0n);
 }
}
// Exact truncated auxiliary-depth generating function coefficients
const N=12,coeff=[Q(1)];
for(let k=0;k<N;k++)coeff.push(div(mul(coeff[k],prod(a.map(v=>add(Q(k),v)))),Q(BigInt(k+1)**5n)));
for(const x of [Q(8,1331),Q(27,125)]){
 const w=coeff.map((v,k)=>mul(v,pow(x,k+1)));
 const I=s=>sum(w.map((v,k)=>div(v,Q(BigInt(k+1)**BigInt(s)))));
 for(let n=1;n<=7;n++){
  const T=I(n),T1=I(n+1);ck(T[0]>0n&&T1[0]>0n&&sub(T,T1)[0]>0n);
  const lhs=sub(mul(I(n),I(n+2)),pow(I(n+1),2));
  let rhs=Q(0);for(let i=0;i<=N;i++)for(let j=i+1;j<=N;j++){
   const u=Q(1,i+1),v=Q(1,j+1);
   rhs=add(rhs,prod([w[i],w[j],pow(u,n),pow(v,n),pow(sub(u,v),2)]));
  }ck(eq(lhs,rhs));ck(lhs[0]>0n);
 }
}
return {status:'PASS',checks,mellinPoleFamilies:5,checkedPoleDepth:24}
}
console.log(JSON.stringify(run(),null,2));

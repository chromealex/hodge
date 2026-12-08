// Stage 208: exact Frobenius coefficient checks through x^12.
// This is not a special-value independence certificate.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0; const test=(b,m)=>{ck(b,m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=xs=>xs.reduce(add,Q(0)),k=(a,b)=>mul(Q(a),b),N=12;
const ring=n=>{
 const zero=()=>Array.from({length:n+1},()=>Q(0)),cn=a=>{let v=zero();v[0]=a;return v};
 const plus=(a,b)=>a.map((v,i)=>add(v,b[i])),minus=(a,b)=>a.map((v,i)=>sub(v,b[i])),prod=(a,b)=>a.map((_,i)=>sum(Array.from({length:i+1},(_,j)=>mul(a[j],b[i-j])))),sc=(a,b)=>a.map(v=>mul(v,b));
 const quot=(a,b)=>{let c=zero();for(let i=0;i<=n;i++)c[i]=div(sub(a[i],sum(Array.from({length:i},(_,j)=>mul(c[j],b[i-j])))),b[0]);return c};
 const pow=(a,j)=>{let r=cn(Q(1));while(j--)r=prod(r,a);return r};
 const poly=(coeff,a)=>coeff.reduceRight((s,c)=>plus(prod(s,a),cn(c)),zero());
 return {zero,cn,plus,minus,prod,sc,quot,pow,poly};
};
const E=ring(4),X=ring(N);
const coeff1=[Q(-755,1296),Q(-193,72),Q(-337,72),Q(-4),Q(-2)],coeff2=[Q(715,768),Q(278,72),Q(427,72),Q(4),Q(1)];
const ne=n=>[Q(n),Q(-1),Q(0),Q(0),Q(0)];
let R=[E.cn(Q(1))],S=[E.cn(Q(1))];
for(let n=1;n<=N;n++){
 const a=E.prod(E.poly(coeff1,ne(n-1)),R[n-1]);
 const b=n>=2?E.prod(E.poly(coeff2,ne(n-2)),R[n-2]):E.zero();
 R.push(E.sc(E.quot(E.plus(a,b),E.pow(ne(n),4)),Q(-1)));
 let p=E.cn(Q(1));
 for(let j=1;j<=5;j++)p=E.prod(p,[Q(6*(n-1)+j,6),Q(-1),Q(0),Q(0),Q(0)]);
 S.push(E.prod(S[n-1],E.quot(p,E.pow(ne(n),5))));
}
const s=Array.from({length:5},(_,i)=>S.map(r=>r[i])),r=Array.from({length:4},(_,i)=>R.map(r=>r[i]));
const D=a=>a.map((v,i)=>k(-i,v)),u=X.quot(s[1],s[0]),s2=X.quot(s[2],s[0]),s3=X.quot(s[3],s[0]);
const b=X.minus(X.sc(s2,Q(2)),X.pow(u,2)),c=X.plus(X.minus(X.sc(s3,Q(6)),X.sc(X.prod(u,s2),Q(6))),X.sc(X.pow(u,3),Q(2)));
const mp=X.plus(X.cn(Q(1)),D(u)),f=X.quot(D(b),mp);
const x=X.zero();x[1]=Q(1);
const target0=X.quot(X.prod(X.pow(s[0],2),mp),X.minus(X.cn(Q(1)),x));
const target1=X.plus(u,X.sc(f,Q(1,2))),target2=X.sc(X.minus(X.plus(X.pow(u,2),X.prod(f,u)),b),Q(1,2));
const target3=X.plus(X.minus(X.plus(X.sc(X.pow(u,3),Q(1,6)),X.sc(X.prod(f,X.pow(u,2)),Q(1,4))),X.sc(X.prod(b,u),Q(1,2))),X.minus(X.sc(X.prod(b,f),Q(1,4)),X.sc(c,Q(1,3))));
for(const [a,b0] of [[X.pow(r[0],2),target0],[X.quot(r[1],r[0]),target1],[X.quot(r[2],r[0]),target2],[X.quot(r[3],r[0]),target3]])for(let n=0;n<=N;n++)test(eq(a[n],b0[n]),"spin Frobenius identity n="+n);
test(eq(r[0][1],Q(755,1296)),"first coefficient");
return {status:"PASS",checks,order:N,firstCoefficients:r.map(v=>v.slice(0,4).map(q=>q.join("/")))};
}
console.log(JSON.stringify(audit(),null,2));

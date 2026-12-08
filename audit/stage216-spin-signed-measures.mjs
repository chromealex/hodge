// Stage 216: exact indicial polynomials, signed moments and limiting Wronskians.
// This does not certify global AT normality or specialized period independence.
function audit(){
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=xs=>xs.reduce(add,Q(0)),K=(k,a)=>mul(Q(k),a),poly=(a,b)=>Array.from({length:a.length+b.length-1},(_,i)=>sum(a.map((v,j)=>i>=j&&i-j<b.length?mul(v,b[i-j]):Q(0))));
const pprod=roots=>roots.reduce((p,r)=>poly(p,[neg(r),Q(1)]),[Q(1)]);
const B=[Q(715,768),Q(278,72),Q(427,72),Q(4),Q(1)];
test(pprod([Q(-3,4),Q(-11,12),Q(-13,12),Q(-5,4)]).every((v,i)=>eq(v,B[i])),"infinity indicial");
const falling=(n)=>pprod(Array.from({length:n},(_,i)=>Q(i)));
const f2=falling(2),f3=falling(3),f4=falling(4);
const I=Array.from({length:5},(_,i)=>sum([f4[i]||Q(0),K(4,f3[i]||Q(0)),mul(Q(5,4),f2[i]||Q(0))]));
test(pprod([Q(-1,2),Q(0),Q(1),Q(3,2)]).every((v,i)=>eq(v,I[i])),"conifold indicial");
// Independent rational parameter recurrence through x^2, modulo e^3.
const zero=()=>[Q(0),Q(0),Q(0)],cn=a=>[a,Q(0),Q(0)],ep=(a,b)=>a.map((v,i)=>add(v,b[i])),em=(a,b)=>poly(a,b).slice(0,3),es=(a,b)=>a.map(v=>mul(v,b)),ed=(a,b)=>{let r=zero();for(let i=0;i<3;i++)r[i]=div(sub(a[i],sum(Array.from({length:i},(_,j)=>mul(r[j],b[i-j])))),b[0]);return r},pow=(a,j)=>{let r=cn(Q(1));while(j--)r=em(r,a);return r},ev=(co,a)=>co.reduceRight((s,c)=>ep(em(s,a),cn(c)),zero());
const A=[Q(-755,1296),Q(-193,72),Q(-337,72),Q(-4),Q(-2)],ne=n=>[Q(n),Q(-1),Q(0)],R=[cn(Q(1))];
for(let n=1;n<=2;n++)R.push(es(ed(ep(em(ev(A,ne(n-1)),R[n-1]),n>=2?em(ev(B,ne(n-2)),R[n-2]):zero()),pow(ne(n),4)),Q(-1)));
test(eq(R[1][1],Q(-227,648))&&eq(R[1][2],Q(-35,162)),"first signed moments");
const c=div(R[1][2],R[1][1]);test(eq(c,Q(140,227)),"centered weight");
test(sub(R[0][2],mul(c,R[0][1]))[0]===0n&&sub(R[1][2],mul(c,R[1][1]))[0]===0n,"zero moments");
const m2=sub(R[2][2],mul(c,R[2][1]));test(m2[0]!==0n,"nonzero second moment");
// Wronskians of the limiting exponential polynomial system, after
// removal of the common exponential factors from each column.
// j! normalization gives derivative at 0: binom(i,j)*(-k)^(i-j).
const bin=(n,r)=>{let v=1n;for(let i=1;i<=r;i++)v=v*BigInt(n+1-i)/BigInt(i);return v};
const det=M=>{let a=M.map(r=>r.map(z=>z)),d=Q(1);for(let i=0;i<a.length;i++){let j=a.findIndex((r,k)=>k>=i&&r[i][0]!==0n);if(j<0)return Q(0);if(j!==i){[a[i],a[j]]=[a[j],a[i]];d=neg(d)}let p=a[i][i];d=mul(d,p);for(let j=i+1;j<a.length;j++){let t=div(a[j][i],p);a[j]=a[j].map((v,k)=>sub(v,mul(t,a[i][k])));}}return d};
let maxOrder=0;
for(let n=1;n<=5;n++){
 const cols=Array.from({length:n},(_,k)=>[0,1,2].map(j=>[k,j])).flat();
 for(let m=1;m<=cols.length;m++){
 const a=cols.slice(0,m),M=Array.from({length:m},(_,i)=>a.map(([k,j])=>i<j?Q(0):Q(bin(i,j)*(-BigInt(k))**BigInt(i-j))));
 const d=det(M);
 let prod=1n;for(let k=0;k<n;k++)for(let l=k+1;l<n;l++){let r=a.filter(z=>z[0]===k).length,s=a.filter(z=>z[0]===l).length;prod*=BigInt(k-l)**BigInt(r*s)}
 test(eq(d,Q(prod))&&d[0]!==0n,"confluent Vandermonde prefix");
 maxOrder=Math.max(maxOrder,m);
 }
}
return {status:"PASS",checks,centeredSecondMoment:m2.join("/"),maxOrder};
}
console.log(JSON.stringify(audit(),null,2));

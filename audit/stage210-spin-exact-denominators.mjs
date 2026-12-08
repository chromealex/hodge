// Stage 210: exact coefficient valuations and Hadamard pullback fixtures.
// This does not certify Padé cancellation or irrationality of special values.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=xs=>xs.reduce(add,Q(0)),k=(a,b)=>mul(Q(a),b),N=32;
const vp=(n,p)=>{if(n===0n)return Infinity;let v=0;while(n%p===0n){n/=p;v++}return v};
const val=(q,p)=>vp(q[0],p)-vp(q[1],p);
const ds=(n,p)=>{let r=0;while(n){r+=n%p;n=Math.floor(n/p)}return r};
const ring=n=>{
 const zero=()=>Array.from({length:n+1},()=>Q(0)),cn=a=>{let v=zero();v[0]=a;return v};
 const plus=(a,b)=>a.map((v,i)=>add(v,b[i])),minus=(a,b)=>a.map((v,i)=>sub(v,b[i])),prod=(a,b)=>a.map((_,i)=>sum(Array.from({length:i+1},(_,j)=>mul(a[j],b[i-j])))),sc=(a,b)=>a.map(v=>mul(v,b));
 const quot=(a,b)=>{let c=zero();for(let i=0;i<=n;i++)c[i]=div(sub(a[i],sum(Array.from({length:i},(_,j)=>mul(c[j],b[i-j])))),b[0]);return c};
 const pow=(a,j)=>{let r=cn(Q(1));while(j--)r=prod(r,a);return r};
 const poly=(coeff,a)=>coeff.reduceRight((s,c)=>plus(prod(s,a),cn(c)),zero());
 return {zero,cn,plus,minus,prod,sc,quot,pow,poly};
};
const E=ring(3),X=ring(N);
const coeff1=[Q(-755,1296),Q(-193,72),Q(-337,72),Q(-4),Q(-2)],coeff2=[Q(715,768),Q(278,72),Q(427,72),Q(4),Q(1)];
const ne=n=>[Q(n),Q(-1),Q(0),Q(0)];
let R=[E.cn(Q(1))];
for(let n=1;n<=N;n++){
 const a=E.prod(E.poly(coeff1,ne(n-1)),R[n-1]);
 const b=n>=2?E.prod(E.poly(coeff2,ne(n-2)),R[n-2]):E.zero();
 R.push(E.sc(E.quot(E.plus(a,b),E.pow(ne(n),4)),Q(-1)));
}
const fa=(den)=>{
 const a=Q(1,den),b=sub(Q(1),a),aa=[Q(1)],bb=[Q(1)];
 for(let n=1;n<=N;n++){aa.push(div(mul(aa[n-1],add(a,Q(n-1))),Q(n)));bb.push(div(mul(bb[n-1],add(b,Q(n-1))),Q(n)))}
 return X.prod(aa.map(v=>mul(v,v)),bb);
};
const f6=fa(6),f3=fa(3),H=f6.map((v,i)=>mul(v,f3[i]));
let l=1n;
for(let n=1;n<=N;n++){
 for(let t=6*n-5;t<=6*n;t++){l=l/gcd(l,BigInt(t))*BigInt(t)}
 for(const p of [2n,3n]){
 const vpFact=Array.from({length:n},(_,i)=>vp(BigInt(i+1),p)).reduce((a,b)=>a+b,0);
 test(val(f6[n],p)===-2*n-2*vpFact,"f6 exact valuation");
 if(p===3n)test(val(f3[n],p)===-2*n-2*vpFact,"f3 ternary valuation");
 else test(val(f3[n],p)===0,"f3 binary unit");
 test(val(R[n][0],p)===-6*n+2*ds(n,Number(p)),"R0 exact valuation");
 }
 const den=2n**BigInt(6*n-2*ds(n,2))*3n**BigInt(6*n-2*ds(n,3));
 test(R[n][0][1]===den,"exact reduced denominator");
 for(let j=1;j<=3;j++)test((12n*6n**BigInt(6*n)*l**BigInt(j+1))%R[n][j][1]===0n,"higher coefficient denominator");
}
const w=X.zero();w[1]=Q(1);const one=X.cn(Q(1));
let r=X.zero();for(let i=0;i<=N;i++)r=X.prod(w,X.pow(X.minus(one,r),2));
test(X.minus(r,X.prod(w,X.pow(X.minus(one,r),2))).every(z=>z[0]===0n),"inverse equation");
const recovered=X.prod(X.quot(X.pow(X.minus(one,r),2),X.plus(one,r)),X.poly(H,r));
let q=Q(1);
for(let n=0;n<=N;n++){test(eq(mul(recovered[n],q),R[n][0]),"Hadamard pullback");q=mul(q,Q(-1,4))}
const data=[{x:"8/1331",growthBase:5832n*8n,den:1331n},{x:"27/125",growthBase:1728n*27n,den:125n}];
for(const row of data)test(row.growthBase>row.den,"termwise clearing barrier");
return {status:"PASS",checks,order:N,denominators:R.slice(1,5).map(v=>String(v[0][1])),growth:data.map(r=>({x:r.x,base:Q(r.growthBase,r.den).join("/")}))};
}
console.log(JSON.stringify(audit(),null,2));

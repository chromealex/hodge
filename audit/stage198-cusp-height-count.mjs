// Stage 198: exact derivative identities and resultant product sanity checks.
// This does not certify rationality or irrationality of a marked Hodge coefficient pair.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const k=(a,b)=>mul(Q(a),b),sq=a=>mul(a,a);
for(const [tn,td,cn,cd,rn,rd] of [[2,1,1,3,7,2],[5,2,2,5,8,1],[4,1,9,7,18,1],[7,2,3,11,15,1],[9,1,1,2,79,1]]){
 const t=Q(tn,td),c=Q(cn,cd),s=sq(t),r=Q(rn,rd),A=add(s,div(c,t)),B=sub(k(3,sq(s)),k(2,mul(A,s)));
 const dA=Q(7,11),dB=k(2,mul(r,dA));
 const ds=div(add(k(2,mul(s,dA)),dB),sub(k(6,s),k(2,A)));
 const dc=add(mul(t,dA),div(mul(sub(A,k(3,s)),ds),k(2,t)));
 test(eq(dc,div(mul(sub(s,r),dA),k(2,t))),"exact derivative identity");
 test(eq(B,sub(sq(s),k(2,mul(c,t)))),"comparison B");
 const F=a=>sub(sub(k(3,sq(a)),k(2,mul(A,a))),B);
 test(eq(F(r),mul(sub(r,s),sub(k(3,add(r,s)),k(2,A)))),"quadratic difference factorization");
 const A0=add(r,div(c,t)),B0=sub(k(3,sq(r)),k(2,mul(A0,r)));
 const eps=Q(2,7),delta=Q(5,13),AA=add(A0,div(eps,Q(2))),BB=add(B0,sub(mul(r,eps),delta));
 test(eq(sub(sub(k(3,sq(r)),k(2,mul(AA,r))),BB),sub(delta,k(2,mul(r,eps)))),"residual sign identity");
}
// Verify resultant formula for split quadratics with distinct rational roots.
// Sylvester determinant via exact rational elimination.
const det=M=>{let a=M.map(r=>r.map(z=>z)),d=Q(1);for(let i=0;i<a.length;i++){let j=a.findIndex((r,k)=>k>=i&&r[i][0]!==0n);if(j<0)return Q(0);if(j!==i){[a[i],a[j]]=[a[j],a[i]];d=neg(d)}let p=a[i][i];d=mul(d,p);for(let j=i+1;j<a.length;j++){let t=div(a[j][i],p);a[j]=a[j].map((v,k)=>sub(v,mul(t,a[i][k])));}}return d};
for(const [a,b,c,d,e,f,g,h] of [[3,2,-7,3,4,3,-11,5],[5,7,-9,4,6,7,-12,5],[9,2,-4,1,11,3,-5,2]]){
 const r=Q(a,b),s=Q(c,d),u=Q(e,f),v=Q(g,h),A=Q(b*d),B=Q(f*h);
 const p=[A,neg(mul(A,add(r,s))),mul(A,mul(r,s))],q=[B,neg(mul(B,add(u,v))),mul(B,mul(u,v))];
 const z=Q(0);const D=det([[...p,z],[z,...p],[...q,z],[z,...q]]);
 const prod=[sub(r,u),sub(r,v),sub(s,u),sub(s,v)].reduce(mul,mul(sq(A),sq(B)));
 test(eq(D,prod),"resultant product");
 test(D[1]===1n&&D[0]!==0n,"nonzero integer resultant");
}
return {status:"PASS",checks};
}
console.log(JSON.stringify(audit(),null,2));

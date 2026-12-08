// Stage 204: exact chart, two roots, and horizontal lift identities.
// This does not certify algebraic degrees of specialized periods.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=xs=>xs.reduce(add,Q(0)),k=(a,b)=>mul(Q(a),b),sq=a=>mul(a,a);
const half=a=>div(a,Q(2)),bil=(a,b)=>sum(a.map((v,i)=>k(i%2?-1:1,mul(v,b[4-i]))));
const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j]);
let rows=[];
for(const data of [[2,3,7,5,11],[-4,2,1,3,2],[9,-1,4,7,-2],[1,8,-3,2,5],[0,2,1,-1,7]]){
const [a,r,t,m,rp]=data.map((x,i)=>Q(x,i%2+1));
const b=add(t,half(mul(a,r)));
const v0=[Q(1),Q(0),a,b,neg(half(sq(a)))],v1=[Q(0),Q(1),r,half(sq(r)),sub(b,mul(a,r))];
test(eq(bil(v0,v0),Q(0))&&eq(bil(v1,v1),Q(0))&&eq(bil(v0,v1),Q(0)),"isotropic plane");
const pl=pairs.map(([i,j])=>sub(mul(v0[i],v1[j]),mul(v0[j],v1[i])));
const expected=[Q(1),r,half(sq(r)),sub(t,half(mul(a,r))),neg(a),neg(add(t,half(mul(a,r)))),half(sq(a)),neg(mul(r,t)),mul(a,t),sq(t)];
test(pl.every((v,i)=>eq(v,expected[i])),"Plucker Veronese");
const alpha=sub(sub(half(a),div(t,r)),Q(5,2));
const beta=sub(sub(div(mul(a,t),r),mul(Q(5,2),alpha)),Q(161,24));
const l=[sum([beta,mul(Q(5,2),alpha),Q(161,24)]),Q(0),add(alpha,Q(5,2)),Q(0),Q(1)];
test(eq(sum(l.map((x,i)=>mul(x,v0[i]))),Q(0))&&eq(sum(l.map((x,i)=>mul(x,v1[i]))),Q(0)),"Hodge kernel");
const W=k(-2,a),A=add(Q(30),k(12,alpha)),B=sum([Q(161),k(60,alpha),k(24,beta)]);
test(eq(sub(add(k(3,sq(W)),mul(A,W)),B),Q(0)),"quadratic");
const W2=k(4,div(t,r));
test(eq(sub(add(k(3,sq(W2)),mul(A,W2)),B),Q(0)),"second root");
const ap=neg(mul(m,rp)),tp=half(sub(mul(r,ap),mul(a,rp))),bp=add(tp,half(add(mul(ap,r),mul(a,rp))));
const vp0=[Q(0),Q(0),ap,bp,neg(mul(a,ap))],vp1=[Q(0),Q(0),rp,mul(r,rp),sub(bp,add(mul(ap,r),mul(a,rp)))];
test(vp0.every((z,i)=>eq(add(z,mul(m,vp1[i])),Q(0))),"horizontal lift");
const J2=add(a,mul(m,r)),f=sub(k(2,r),k(2,m)),bcor=sub(k(2,J2),sq(m));
test(eq(W,sum([sq(m),mul(f,m),neg(bcor)])),"W from moments");
rows.push({a:a.join("/"),r:r.join("/"),tau:t.join("/"),W:W.join("/")});
}
const c2=Q(-5,2),c4=Q(-11,24),i2=Q(5,2),i4=Q(161,24);
test(eq(k(2,c2),Q(-5))&&eq(add(k(2,c4),sq(c2)),Q(16,3)),"square root");
test(eq(add(c2,i2),Q(0))&&eq(sum([c4,i4,mul(c2,i2)]),Q(0)),"inverse");
return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(audit(),null,2));

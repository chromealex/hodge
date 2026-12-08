// Stage 160: exact rational checks for the integration-by-parts scores and coefficient transformations.
// This is not a special-value independence certificate.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r},sum=a=>a.reduce(add,Q(0)),eq=(a,b)=>sub(a,b)[0]===0n;
let count=0;
const A=[[Q(2),Q(1),Q(-9)],[Q(0),Q(4),Q(-12)],[Q(0),Q(44,3),Q(-12)]];
const C=[[Q(1),Q(0),Q(0)],[Q(-5),Q(1),Q(0)],[Q(16,3),Q(-5),Q(1)]];
const det=m=>add(sub(mul(m[0][0],sub(mul(m[1][1],m[2][2]),mul(m[1][2],m[2][1]))),mul(m[0][1],sub(mul(m[1][0],m[2][2]),mul(m[1][2],m[2][0])))),mul(m[0][2],sub(mul(m[1][0],m[2][1]),mul(m[1][1],m[2][0]))));
ck(eq(det(A),Q(256))&&eq(det(C),Q(1)),"invertible coefficient transformations");count+=2;
for(const ds of [[Q(1,2),Q(1,3),Q(1,4),Q(1,5),Q(1,6)],[Q(1,7),Q(2,7),Q(3,7),Q(4,7),Q(5,7)],[Q(1,50),Q(2,50),Q(3,50),Q(4,50),Q(5,50)],[Q(9,10),Q(8,10),Q(7,10),Q(6,10),Q(5,10)]]){
 const us=ds.map(d=>sub(Q(1),d)),A=sum(ds),B=sum(ds.map(d=>pow(d,2))),C=sum(ds.map(d=>pow(d,3)));
 const V=ds.map((d,i)=>div(mul(d,us[i]),A));
 ck(eq(sum(V.map((v,i)=>div(v,us[i]))),Q(1)),"vector field lift");count++;
 const score=add(add(Q(-1),div(Q(3,2),A)),div(B,pow(A,2)));
 const divergence=sum(us.map((u,i)=>add(div(sub(Q(i+1,6),u),A),div(mul(u,ds[i]),pow(A,2)))));
 ck(eq(score,neg(divergence)),"score from beta divergence");count++;
 const direct=sum(V.map((v,i)=>mul(v,add(sub(div(Q(3,2),pow(A,2)),div(mul(Q(2),ds[i]),pow(A,2))),div(mul(Q(2),B),pow(A,3))))));
 const closed=add(sub(div(Q(3,2),pow(A,2)),div(mul(Q(3,2),B),pow(A,3))),sub(div(mul(Q(2),C),pow(A,3)),div(mul(Q(2),pow(B,2)),pow(A,4))));
 ck(eq(direct,closed),"second score derivative");count++;
 const g2=sub(pow(score,2),closed);
 ck(eq(g2,sub(pow(neg(divergence),2),direct)),"second score");count++;
}
ck(eq(sub(mul(Q(2),Q(12)),mul(Q(4),Q(2))),Q(16)),"leading curvature sign");count++;
return {status:"PASS",checks:count,coefficientDeterminants:["256","1"],leadingCurvatureCoefficient:"16"};
}
console.log(JSON.stringify(audit(),null,2));

// Stage 190: exact sample isometries for the simultaneous kernel/image map.
// This does not evaluate period matrices or establish complex-to-p-adic transfer.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>add(a,neg(b))[0]===0n;
const sum=vs=>vs.reduce(add,Q(0)),v=xs=>xs.map(x=>Q(x)),scale=(x,s)=>x.map(a=>mul(a,s)),plus=(x,y)=>x.map((a,i)=>add(a,y[i])),sub=(x,y)=>plus(x,scale(y,Q(-1)));
const n=5,E=Array.from({length:n},(_,i)=>v(Array.from({length:n},(_,j)=>Number(i===j))));
const [r,e1,e2,f1,f2]=E;
const bil=(x,y)=>sum([mul(x[0],y[0]),mul(x[1],y[3]),mul(x[3],y[1]),mul(x[2],y[4]),mul(x[4],y[2])]);
const R=h=>x=>sub(x,scale(h,div(mul(Q(2),bil(h,x)),bil(h,h))));
const S=[r,plus(e1,f1),plus(e2,f2)];
const apply=(cols,x)=>cols.reduce((a,c,i)=>plus(a,scale(c,x[i])),v([0,0,0,0,0]));
const rows=[];
for(const [a,b,c,u0,u1] of [[1,1,0,2,3],[3,1,-1,-1,4],[1,2,1,5,0],[3,-2,2,1,-2]]){
 const h=plus(scale(r,Q(a)),plus(scale(S[1],Q(b)),scale(S[2],Q(c)))),reflect=R(h),q=reflect(r);
 const u=plus(scale(e1,Q(u0)),scale(e2,Q(u1))),w=plus(r,u);
 const U=[w,e1,e2,sub(sub(f1,scale(r,Q(u0))),scale(u,Q(u0,2))),sub(sub(f2,scale(r,Q(u1))),scale(u,Q(u1,2)))];
 const P=E.map(z=>apply(U,reflect(z)));
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)test(eq(bil(P[i],P[j]),bil(E[i],E[j])),"isometry Gram identity");
 test(apply(P,q).every((a,i)=>eq(a,w[i])),"prescribed line");
 test(eq(bil(q,q),Q(1))&&eq(bil(w,w),Q(1)),"norms");
 test(q[0][0]!==0n&&eq(q[1],q[3])&&eq(q[2],q[4]),"source chart");
 const C=S.map(z=>apply(P,z));
 const M=[C.map(z=>z[3]),C.map(z=>z[4])];
 const minors=[0,1,2].flatMap(i=>[0,1,2].filter(j=>j>i).map(j=>add(mul(M[0][i],M[1][j]),neg(mul(M[0][j],M[1][i])))));
 test(minors.some(x=>x[0]!==0n),"rank two restriction");
 const qq=[q[0],q[1],q[2]];
 for(const row of M)test(eq(sum(row.map((a,i)=>mul(a,qq[i]))),Q(0)),"kernel equation");
 rows.push({source:q.map(x=>x.join("/")),target:w.map(x=>x.join("/")),kernelRank:2});
}
return {status:"PASS",checks,rows}
}
console.log(JSON.stringify(audit(),null,2));

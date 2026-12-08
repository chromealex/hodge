// Stage 164: exact rational polarization and coefficient change checks.
// This does not certify rationality or an upper bound on the height of a hypothetical Hodge vector.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sum=a=>a.reduce(plus,Q(0)),eq=(a,b)=>plus(a,neg(b))[0]===0n;
const matmul=(A,B)=>A.map(r=>B[0].map((_,j)=>sum(r.map((v,k)=>mul(v,B[k][j])))));
const I=[[Q(1),Q(0),Q(0)],[Q(0),Q(1),Q(0)],[Q(0),Q(0),Q(1)]];
const F=[[Q(2),Q(1),Q(-9)],[Q(0),Q(4),Q(-12)],[Q(0),Q(44,3),Q(-12)]];
const C=[[Q(1),Q(0),Q(0)],[Q(-5),Q(1),Q(0)],[Q(16,3),Q(-5),Q(1)]];
const T=matmul(C,F);
const inv=[[Q(0),Q(0),Q(3,32)],[Q(11,8),Q(3,8),Q(3,32)],[Q(1,24),Q(1,24),Q(1,32)]];
let checks=0;for(const P of [matmul(T,inv),matmul(inv,T)])for(let i=0;i<3;i++)for(let j=0;j<3;j++){ck(eq(P[i][j],I[i][j]),"inverse");checks++}
const w=[1n,-27n,64n,-27n,1n],b=[1n,-4n,6n,-4n,1n],m=[Q(4,27),Q(1,6),Q(1,18),Q(3,256),Q(1,512)];
for(let j=0;j<5;j++){ck(eq(mul(Q(3456n*b[j]),mul(m[j],m[4-j])),Q(w[j])),"polarization normalization");checks++}
const D=[Q(12),Q(6),Q(-162)];
const gram=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>sum(inv.map((r,k)=>mul(D[k],mul(r[i],r[j]))))));
const G=[[Q(59,3),Q(5),Q(1)],[Q(5),Q(1),Q(0)],[Q(1),Q(0),Q(0)]];
for(let i=0;i<3;i++)for(let j=0;j<3;j++){ck(eq(gram[i][j],mul(Q(9,16),G[i][j])),"Gram matrix");checks++}
const p=(a,b)=>sum([mul(a,a),mul(Q(10),a),mul(Q(2),b),Q(59,3)]);
ck(eq(p(Q(-5),Q(16,3)),Q(16,3)),"conifold limiting norm");checks++;
ck(eq(plus(Q(1,36),Q(1,12)),Q(1,9)),"cusp norm coefficient");checks++;
const fmt=A=>A.map(r=>r.map(v=>v.join("/")));
return {status:"PASS",checks,coefficientMap:fmt(T),inverse:fmt(inv),normalizedGram:fmt(G),conifoldLimit:"16/3",cuspLeadingCoefficient:"1/(9*pi^4)"};
}
console.log(JSON.stringify(audit(),null,2));

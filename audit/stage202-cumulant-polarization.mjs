// Stage 202: exact polarization, cumulant identities and isotropic jet construction.
// This does not certify independence of evaluated period values.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=xs=>xs.reduce(add,Q(0)),k=(a,b)=>mul(Q(a),b),sq=a=>mul(a,a);
const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>sum(r.map((v,k)=>mul(v,B[k][j])))));
const tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),meq=(A,B)=>A.every((r,i)=>r.every((v,j)=>eq(v,B[i][j])));
const G=[[0,0,0,0,3],[0,0,0,-3,0],[0,0,3,0,-15],[0,-3,0,15,0],[3,0,-15,0,59]].map(r=>r.map(v=>Q(v)));
const B=[[Q(16,9),Q(0),Q(5,3),Q(0),Q(1,3)],[Q(0),Q(-5,3),Q(0),Q(-1,3),Q(0)],[Q(5,3),Q(0),Q(1,3),Q(0),Q(0)],[Q(0),Q(-1,3),Q(0),Q(0),Q(0)],[Q(1,3),Q(0),Q(0),Q(0),Q(0)]];
const N=mat(5,(i,j)=>Q(j===i+1?1:0)),I=mat(5,(i,j)=>Q(i===j?1:0));
test(meq(mm(G,B),I),"inverse polarization");
test(mm(tr(N),G).every((r,i)=>r.every((v,j)=>eq(add(v,mm(G,N)[i][j]),Q(0)))),"log monodromy skew");
for(const v of [[2,3,7],[1,-5,9],[7,0,-2],[3,8,2]]){
 const [a,b,c]=v.map(x=>Q(x)),z=[c,Q(0),neg(b),Q(0),a];
 test(eq(mm([z],mm(G,z.map(x=>[x])))[0][0],sum([k(3,sq(b)),k(30,mul(a,b)),k(6,mul(a,c)),k(59,sq(a))])),"restriction");
}
for(const row of [[7,3,2,5,-2,4,6,9],[11,-4,3,8,5,-3,2,7],[13,1,-5,2,4,2,3,11],[5,4,3,2,-3,7,-2,10]]){
 const [m,b,c,mp,bp,t,A,Bc]=row.map((v,i)=>Q(v,i%3+1));
 const d=k(-6,sq(b)), f=div(bp,mp),g=sub(mul(Q(3,4),sq(f)),k(3,b)),h=k(-12,mul(b,f));
 const Kap=add(b,k(5,t)),K4=add(d,k(86,sq(t))),K3=c;
 const J=sum([div(K4,Q(12)),div(sq(Kap),Q(2)),k(-5,mul(t,Kap)),mul(Q(16,3),sq(t))]);
 test(eq(J,Q(0)),"isotropic value");
 const nullDerivative=sum([div(sq(bp),Q(4)),neg(div(mul(mp,mul(g,mp)),Q(3))),neg(mul(b,sq(mp)))]);
 test(eq(nullDerivative,Q(0)),"isotropic derivative");
 const M2=sq(m),W=sub(add(M2,mul(f,m)),b);
 const P=sum([k(3,sq(M2)),k(6,mul(f,mul(m,M2))),mul(sum([k(6,b),k(4,g),mul(A,t)]),M2),mul(sum([k(6,mul(b,f)),h,mul(mul(A,t),f)]),m),k(-3,sq(b)),neg(d),neg(mul(mul(A,t),b)),neg(mul(Bc,sq(t)))]);
 test(eq(P,sum([k(3,sq(W)),mul(mul(A,t),W),neg(mul(Bc,sq(t)))])),"quartic factor reduction");
 const alpha=div(sub(A,Q(30)),Q(12)),beta=div(sub(sub(Bc,Q(161)),k(60,alpha)),Q(24));
 test(eq(add(sq(A),k(12,Bc)),k(144,sum([sq(alpha),k(10,alpha),k(2,beta),Q(59,3)]))),"discriminant norm");
 // In generating-series coordinates, the bilinear pairing is the even
 // coefficient of X(e)Y(-e) multiplied by the fixed polarization polynomial.
 const exp=a=>{let r=[Q(1)];for(let n=1;n<=4;n++)r.push(div(sum(Array.from({length:n},(_,i)=>k(i+1,mul(a[i+1],r[n-i-1])))),Q(n)));return r};
 const conv=(a,b)=>Array.from({length:5},(_,n)=>sum(Array.from({length:n+1},(_,i)=>mul(a[i],b[n-i]))));
 const pair=(a,b)=>{let r=conv(a,b.map((z,i)=>i%2?neg(z):z));return sum([r[4],k(-5,mul(t,r[2])),mul(Q(16,3),mul(sq(t),r[0]))])};
 const v=exp([Q(0),m,div(Kap,Q(2)),div(K3,Q(6)),div(K4,Q(24))]);
 const w=conv(v,[Q(0),mp,div(bp,Q(2)),div(mul(g,mp),Q(6)),div(mul(h,mp),Q(24))]);
 test(eq(pair(v,v),Q(0)),"constructed isotropic vector");
 test(eq(pair(v,w),Q(0)),"constructed orthogonal pair");
 test(eq(pair(w,w),Q(0)),"constructed isotropic tangent");
 test(w[0][0]===0n&&w[1][0]!==0n,"independent pair");
}
return {status:"PASS",checks};
}
console.log(JSON.stringify(audit(),null,2));

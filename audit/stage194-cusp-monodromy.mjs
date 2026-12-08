// Stage 194: exact cusp monodromy shift, finite differences and commutator.
// This does not certify rationality or irrationality of a complex Hodge line.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=a=>a.reduce(add,Q(0)),mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j))),mm=(A,B)=>A.map(r=>B[0].map((_,j)=>sum(r.map((v,k)=>mul(v,B[k][j]))))),ma=(A,B)=>A.map((r,i)=>r.map((v,j)=>add(v,B[i][j]))),ms=(A,k)=>A.map(r=>r.map(v=>mul(v,Q(k)))),meq=(A,B)=>A.every((r,i)=>r.every((v,j)=>eq(v,B[i][j]))),tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
let fact=[1n];for(let i=1n;i<=4n;i++)fact.push(fact.at(-1)*i);
const h=6n; // six turns in x so T returns
// b_j basis, ascending j=0..4, log monodromy lowers j by one.
const M=k=>mat(5,(i,j)=>i<=j?Q((-2n*h*BigInt(k))**BigInt(j-i),fact[j-i]):Q(0));
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)test(meq(mm(M(a),M(b)),M(a+b)),"shift group law");
const I=M(0),N=ma(M(1),ms(I,-1));
let N4=mm(mm(N,N),mm(N,N));test(eq(N4[0][4],Q((2n*h)**4n)),"fourth difference");test(mm(N,N4).every(r=>r.every(v=>v[0]===0n)),"nilpotent index");
const S=[[Q(0),Q(0),Q(1)],[Q(0),Q(0),Q(0)],[Q(0),Q(-1),Q(0)],[Q(0),Q(0),Q(0)],[Q(1),Q(0),Q(0)]];
const V=k=>[[Q(1),Q(0),Q(0)],[Q(-2n*(h*BigInt(k))**2n),Q(1),Q(0)],[Q(2n*(h*BigInt(k))**4n,3),Q(-2n*(h*BigInt(k))**2n),Q(1)]];
for(let k=1;k<=8;k++){test(meq(mm(ma(M(k),M(-k)),S).map(r=>r.map(a=>mul(a,Q(1,2)))),mm(S,V(k))),"symmetric shift");test(eq(mm(M(k),S)[3][0],Q(-2n*h*BigInt(k))),"odd obstruction")}
const U=[[1,0,0],[-2,1,0],[8,2,1]].map(r=>r.map(x=>Q(x))),G=[[59,15,3],[15,3,0],[3,0,0]].map(r=>r.map(x=>Q(x)));
test(meq(mm(mm(tr(U),G),U),G),"U isometry");
const comm=ma(mm(U,V(1)),ms(mm(V(1),U),-1));test(eq(comm[2][0],Q(-8n*h*h)),"noncommutation");
test(comm.flat().filter(x=>x[0]!==0n).length===1,"commutator support");
return {status:"PASS",checks,turns:Number(h),fourthDifference:String((2n*h)**4n),commutator:comm.map(r=>r.map(v=>v.join("/")))};
}
console.log(JSON.stringify(audit(),null,2));

// Stages 257–258: Clifford and diagonal-weight identities.
function run(){
let checks=0;const ck=(b)=>{if(!b)throw Error('Clifford check');checks++};
const zero=()=>Array.from({length:4},()=>Array(4).fill(0n)),I=zero();for(let i=0;i<4;i++)I[i][i]=1n;
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),add=(A,B)=>A.map((r,i)=>r.map((v,j)=>v+B[i][j])),sc=(A,c)=>A.map(r=>r.map(v=>v*c)),mm=(A,B)=>A.map(r=>tr(B).map(c=>r.reduce((s,v,i)=>s+v*c[i],0n))),eq=(A,B)=>A.every((r,i)=>r.every((v,j)=>v===B[i][j]));
const E=zero(),F=zero(),G=zero(),H=zero(),P=zero(),O=zero();
E[1][0]=E[3][2]=1n;F[2][0]=1n;F[3][1]=-1n;G[0][1]=G[2][3]=1n;H[0][2]=1n;H[1][3]=-1n;
for(let i=0;i<4;i++)P[i][i]=i===0||i===3?1n:-1n;
O[0][3]=O[1][2]=1n;O[3][0]=O[2][1]=-1n;
const C=[E,F,P,sc(H,-3n),sc(G,12n)];
const gamma=b=>b.reduce((M,v,i)=>add(M,sc(C[i],v)),zero());
const q=b=>12n*b[0]*b[4]-3n*b[1]*b[3]+b[2]*b[2];
for(let i=0;i<5;i++){ck(eq(mm(tr(C[i]),O),mm(O,C[i])));for(let j=0;j<5;j++){let v=Array(5).fill(0n),w=v.slice();v[i]=1n;w[j]=1n;const k=q(v.map((x,h)=>x+w[h]))-q(v)-q(w);ck(eq(add(mm(C[i],C[j]),mm(C[j],C[i])),sc(I,k)))}}
const weights=[3,1,2,0];
let seed=31n;const rnd=()=>{seed=seed*48271n%2147483647n;return seed%13n-6n};
for(let n=0;n<100;n++){
const b=Array.from({length:5},rnd),A=gamma(b);ck(eq(mm(A,A),sc(I,q(b))));
for(let t of [2n,3n,5n]){
// gamma(b_j*t^j) D = t^2 D gamma(b_j)
const D=zero();for(let i=0;i<4;i++)D[i][i]=t**BigInt(weights[i]);
ck(eq(mm(gamma(b.map((v,j)=>v*t**BigInt(j))),D),sc(mm(D,A),t*t)));
}
}
const T=mm(E,F),S=mm(T,sc(O,-1n));ck(eq(tr(S),S));ck(T[3][0]===1n);ck(T.flat().filter(x=>x!==0n).length===1);ck(eq(mm(E,T),zero())&&eq(mm(F,T),zero()));
let ex=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)ex.push(weights[i]+weights[j]);ck(Math.min(...ex)===1&&Math.max(...ex)===5);
return {status:'PASS',checks,fixtures:100,grassmannWeightWidth:4}
}
console.log(JSON.stringify(run(),null,2));

// Stage 172: triple-involution grading, tensor monodromy and parity checks.
// This does not compute a Griffiths group or prove the Hodge conjecture.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0;
const dims=[1,2,1],odd=[0,0,0,0,0,0,0],total=[0,0,0,0,0,0,0];
for(let a=0;a<=2;a++)for(let b=0;b<=2;b++)for(let c=0;c<=2;c++){
 const d=dims[a]*dims[b]*dims[c];total[a+b+c]+=d;
 if(a%2&&b%2&&c%2)odd[a+b+c]+=d;
}
ck(total.join(",")==="1,6,15,20,15,6,1","abelian threefold ranks");checks++;
ck(odd.join(",")==="0,0,0,8,0,0,0","triple odd ranks");checks++;
const h=[0,0,0,0];for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)h[a+b+c]++;
ck(h.join(",")==="1,3,3,1","triple tensor Hodge types");checks++;
const hw=[0,0,0,0,0];for(let a=0;a<2;a++)for(let b=0;b<4;b++)hw[a+b]++;
ck(hw.join(",")==="1,2,2,2,1","global tensor Hodge types");checks++;
// Tensor monodromy representation: matrix units from the two standard SL2 actions.
const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(f(i,j))));
const I=mat(2,(i,j)=>i===j?1:0),P=mat(2,(i,j)=>i===0&&j===1?1:0),M=mat(2,(i,j)=>i===1&&j===0?1:0);
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0n)));
const kron=(a,b)=>Array.from({length:a.length*b.length},(_,i)=>Array.from({length:a[0].length*b[0].length},(_,j)=>a[Math.floor(i/b.length)][Math.floor(j/b[0].length)]*b[i%b.length][j%b[0].length]));
const E=[mul(P,M),P,M,mul(M,P)];
const found=new Set();
for(const a of E)for(const b of E){
 const t=kron(a,b).flat(),nz=t.map((v,i)=>[v,i]).filter(([v])=>v!==0n);
 ck(nz.length===1&&nz[0][0]===1n,"matrix unit");checks++;found.add(nz[0][1]);
}
ck(found.size===16,"full matrix algebra");checks++;
const U=add(I,P), V=kron(U,U);
const R=V.map((r,i)=>r.map((v,j)=>v-(i===j?1n:0n)));
function rank(A){A=A.map(r=>r.slice());let k=0;
 for(let j=0;j<A[0].length&&k<A.length;j++){
  const p=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];
  for(let i=k+1;i<A.length;i++){const a=A[i][j],b=A[k][j];A[i]=A[i].map((v,c)=>b*v-a*A[k][c])}k++;
 }return k;
}
const fix=4-rank(R);ck(fix===2,"common unipotent fixed dimension");checks++;
const ord6=[[0n,-1n],[1n,1n]],ord3=[[0n,-1n],[1n,-1n]];
for(const t of [ord6,ord3]){const a=kron(t,I),d=a.map((r,i)=>r.map((v,j)=>v-(i===j?1n:0n)));ck(rank(d)===4,"additive local invariant zero");checks++}
const local=[2*fix,0,0,2*fix],rankU=8,euler=(2-4)*rankU+local.reduce((s,t)=>s+t,0);
ck(euler===-8,"parabolic rank");checks++;
// With no off-diagonal Hom, any divisor has character supported in at most one factor.
for(const a of [0,1,2,4])for(const b of [0,1,2,4]){
 ck((a^b)!==7,"decomposable products cannot be triple odd");checks++;
}
return {status:"PASS",checks,totalBetti:total,tripleOddBetti:odd,tripleHodge:h,globalHodge:hw,localInvariants:local,parabolicRank:-euler,matrixUnits:found.size};
}
console.log(JSON.stringify(audit(),null,2));

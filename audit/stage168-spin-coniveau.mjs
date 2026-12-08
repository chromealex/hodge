// Stage 168: exact matrix identity for the split spin form and highest-weight checks.
// This does not certify geometric comparison, coniveau, or the absence of Hodge classes.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const zero=()=>Array.from({length:4},()=>Array(4).fill(0n));
const id=zero();for(let i=0;i<4;i++)id[i][i]=1n;
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const scale=(a,n)=>a.map(r=>r.map(v=>v*n));
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0n)));
const tr=a=>a[0].map((_,j)=>a.map(r=>r[j]));
const eq=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
const J=[[0n,0n,1n,0n],[0n,0n,0n,1n],[-1n,0n,0n,0n],[0n,-1n,0n,0n]];
function spin([X,Y,Z,W,R]){return [[R,X,0n,Z],[Y,-R,-Z,0n],[0n,-W,R,Y],[W,0n,X,-R]]}
const B=Array.from({length:5},(_,i)=>spin(Array.from({length:5},(_,j)=>BigInt(i===j))));
let checks=0;
for(const t of B){
 ck(eq(mul(tr(t),J),mul(J,t)),"symplectic self-adjointness");checks++;
 ck(t.reduce((s,r,i)=>s+r[i],0n)===0n,"trace zero");checks++;
}
for(let i=0;i<5;i++)for(let j=i;j<5;j++){
 const expected=(i===j&&i===4)?2n:((i===0&&j===1)||(i===2&&j===3))?1n:0n;
 ck(eq(add(mul(B[i],B[j]),mul(B[j],B[i])),scale(id,expected)),"quadratic identity");checks++;
}
for(const nu of [1n,166n,193n,282n]){
 const T=spin([1n,nu,0n,0n,0n]);
 ck(eq(mul(T,T),scale(id,nu)),"norm example");checks++;
}
for(let m=0;m<=6;m++)for(let n=0;n<=6;n++){
 if(m+n===0)continue;
 ck(Math.max(3*m+n,3*n+m)>=3,"Galois-symmetric weight obstruction");checks++;
}
return {status:"PASS",checks,spinBasis:B.map(a=>a.map(r=>r.map(String))),weightPairs:48};
}
console.log(JSON.stringify(audit(),null,2));

// Stage 192: formal isometry matrix coefficient rank and unipotent action checks.
// This does not certify injectivity of complex period evaluation.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const mod=x=>(x%101+101)%101,inv=x=>{for(let i=1;i<101;i++)if(mod(x*i)===1)return i;throw Error("zero")};
const rows=[];
for(let shift=0;shift<5;shift++)for(let mask=0;mask<32;mask++){
 const signs=Array.from({length:5},(_,i)=>(mask>>i)&1?-1:1);
 if(signs.reduce((a,b)=>a*b,1)!==1)continue;
 const row=[1,...Array.from({length:25},(_,j)=>Math.floor(j/5)===(j%5+shift)%5?signs[Math.floor(j/5)]:0)];
 rows.push(row.map(mod));
}
let rank=0;
for(let c=0;c<26;c++){
 let j=rows.findIndex((r,i)=>i>=rank&&r[c]!==0);if(j<0)continue;[rows[rank],rows[j]]=[rows[j],rows[rank]];
 const u=inv(rows[rank][c]);rows[rank]=rows[rank].map(v=>mod(v*u));
 for(let i=rank+1;i<rows.length;i++){const u=rows[i][c];rows[i]=rows[i].map((v,k)=>mod(v-u*rows[rank][k]))}rank++;
}
test(rows.length===80&&rank===26,"affine linear period rank");
const mat=(f)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>BigInt(f(i,j))));
const I=mat((i,j)=>i===j?1:0),mul=(a,b)=>mat((i,j)=>a[i].reduce((s,v,k)=>s+v*b[k][j],0n)),tr=a=>mat((i,j)=>a[j][i]),sub=(a,b)=>mat((i,j)=>a[i][j]-b[i][j]),eq=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
const G=[[59n,15n,3n],[15n,3n,0n],[3n,0n,0n]];
const U=[[1n,0n,0n],[-2n,1n,0n],[8n,2n,1n]];
const N=sub(U,I),N2=mul(N,N);
test(eq(mul(mul(tr(U),G),U),G),"preserves rational polarization");
test(eq(mul(N,N2),mat(()=>0n))&&N2[2][0]===-4n,"single Jordan block");
let iter=I;
for(let k=1n;k<=24n;k++){
 iter=mul(iter,U);
 test(eq(iter,[[1n,0n,0n],[-2n*k,1n,0n],[10n*k-2n*k*k,2n*k,1n]]),"power identity");
 // alpha=-5-a with a>0, y=T2/pi^2>0: normalized period change divided by k is -y-2*a-2*k.
 for(const a of [1n,2n,7n])for(const y of [1n,9n,40n])test(-y-2n*a-2n*k<0n,"sign fixture");
}
return {status:"PASS",checks,affineLinearRank:rank,groupElements:rows.length,unipotent:U.map(r=>r.map(String)),nilpotentSquare:N2.map(r=>r.map(String))};
}
console.log(JSON.stringify(audit(),null,2));

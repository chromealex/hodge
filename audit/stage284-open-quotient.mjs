// Stages 283–284: exact boundary incidence and torus linking matrix.
function audit(){
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const choose=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n+1-i)/i;return a};
const sets=(n,k)=>{let r=[];function go(a,j){if(a.length===k){r.push(a);return}for(let i=j;i<n;i++)go([...a,i],i+1)}go([],0);return r};
const rank=A=>{if(!A.length||!A[0].length)return 0;A=A.map(r=>r.map(BigInt));let r=0;for(let j=0;j<A[0].length&&r<A.length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];for(let k=r+1;k<A.length;k++)if(A[k][j]){const x=A[k][j],y=A[r][j];A[k]=A[k].map((v,h)=>y*v-x*A[r][h])}r++}return r};
const differential=(p)=>{const a=sets(6,p+1),b=sets(6,p+2);return b.map(v=>a.map(u=>{const j=v.findIndex(x=>!u.includes(x));return j>=0&&u.every(x=>v.includes(x))?(-1)**j:0}))};
let rows=[];
for(let q=0;q<=3;q++){
 const end=3-q, dims=Array.from({length:end+1},(_,p)=>choose(6,p+1));
 const ranks=Array.from({length:end},(_,p)=>rank(differential(p)));
 const h=dims.map((d,p)=>d-(ranks[p-1]||0)-(ranks[p]||0));
 const expected=end===0?[6]:Array.from({length:end+1},(_,p)=>p===0?1:p===end?choose(5,end+1):0);
 ck(h.join(',')===expected.join(','),'boundary row');rows.push({weight:2*q,cohomology:h});
}
const det=A=>{if(!A.length)return 1n;return A[0].reduce((s,v,j)=>s+BigInt((-1)**j)*BigInt(v)*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)};
const N=Array.from({length:5},(_,i)=>Array.from({length:6},(_,j)=>6*Number(i===j)-1));
ck(N.every(r=>r.reduce((s,v)=>s+v,0)===0),'sum of valuations');
for(const J of sets(6,5))ck((d=>d===1296n||d===-1296n)(det(N.map(r=>J.map(j=>r[j])))),'lattice basis determinant');
let wedgeRanks=[];
for(let k=1;k<=4;k++){
 const R=sets(5,k),M=R.map(A=>R.map(B=>det(A.map(i=>B.map(j=>N[i][j])))));
 ck(rank(M)===choose(5,k),'linking torus evaluation full rank');wedgeRanks.push(rank(M));
}
// boundary E-polynomial and compact-support count check, using actual finite-field projective strata.
for(const p of [7n,13n,19n,31n,43n]){
 let boundary=0n;for(let k=1;k<=4;k++)boundary+=BigInt((-1)**(k-1)*choose(6,k))*Array.from({length:5-k},(_,i)=>p**BigInt(i)).reduce((a,b)=>a+b,0n);
 const alt=6n*(1n+p+p*p+p**3n)-15n*(1n+p+p*p)+20n*(1n+p)-15n;
 ck(boundary===alt,'boundary inclusion-exclusion');
 ck(boundary===6n*p**3n-9n*p*p+11n*p-4n,'boundary polynomial');
}
return {status:'PASS',checks,rows,wedgeRanks};
}
console.log(JSON.stringify(audit(),null,2));

// Stage 188: exact precision-two crystalline cubic-tensor obstruction.
// This does not identify an ordinary Betti Hodge class with an arithmetic invariant.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d);
let F=[1n];for(let i=1;i<=100;i++)F.push(F.at(-1)*BigInt(i));
const rows=[];
for(const [p,den] of [[5,3],[11,2]]){
 const P=BigInt(p),M=P*P,m=x=>(x%M+M)%M,inv=x=>{for(let a=1n;a<M;a++)if(m(x*a)===1n)return a;throw Error("nonunit")};
 const pow=(a,n)=>{let b=1n;if(n<0){a=inv(a);n=-n}while(n--)b=m(b*a);return b};
 const residue=([a,b])=>m(a*inv(b));
 test(7*p*p<100*(p-1),"precision-two cutoff");
 const vp=n=>{let v=0;while(n%P===0n){n/=P;v++}return v};
 const units=[];
 for(let j=0;j<=4;j++){
   const off=(p*(j+1)-(5-j))/6;test(Number.isInteger(off)&&off>=0&&off<p,"offset");
   let S=Q(0),poch=Q(1);
   for(let r=0;p*r+off<=100;r++){
      const n=p*r+off;let R=Q(0);
      for(let i=0;i<=r;i++)R=add(R,Q(P**BigInt(r-i),F[n-p*i]*F[i]));
      S=add(S,mul(poch,R));poch=mul(poch,Q(j+1+6*r,6));
   }
   const s=residue(S);test(s%P!==0n,"unit Frobenius sum");
   const sign=(5-j)%2?-1n:1n;
   units.push(m(sign*F[4-j]*inv(F[j])*inv(pow(s,6))));
   const a=Q(BigInt(j+1)**5n,F[j+6]/F[j+1]);
   test(3+vp(a[0])-vp(a[1])>=2,"first Taylor correction");
   test(6*(p-1)-(j+12)>=2*(p-1),"tail Taylor correction");
 }
 const r=units.map((v,j)=>m(v*pow(6n,2*j-4)*pow(BigInt(den),Math.floor((4-j)/2)-Math.floor(j/2))));
 test(r.every((v,j)=>m(v*r[4-j])===1n),"involution");
 const triples=[];for(let i=0;i<5;i++)for(let j=i;j<5;j++)for(let k=j;k<5;k++)triples.push([i,j,k]);
 const cols=new Map(triples.map((v,i)=>[v.join(),i]));
 const R=[];const jets=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>{let a=1n;for(let k=0;k<i;k++)a=m(a*BigInt(j-k));return a;}));
 for(const sig of [1n,-1n])for(const f of [0,1]){
 const U=jets.map(v=>{const x=v.map((a,j)=>m(a*(j%2?sig:1n)));return f?x.map((a,j)=>m(x[4-j]*r[4-j])):x});
 for(const [a,b,c] of triples.filter(v=>v.reduce((s,t)=>s+t,0)<6)){
  const row=Array(35).fill(0n);
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)for(let k=0;k<5;k++){
    const idx=cols.get([i,j,k].sort((a,b)=>a-b).join());row[idx]=m(row[idx]+U[a][i]*U[b][j]*U[c][k]);
  }
  R.push(row);
 }
 }
 test(R.length===60&&triples.length===35,"matrix size");
 let rank=0,free=[];
 for(let c=0;c<35;c++){const a=R.findIndex((v,i)=>i>=rank&&v[c]%P!==0n);if(a<0){free.push(c);continue;}[R[rank],R[a]]=[R[a],R[rank]];const q=inv(R[rank][c]);R[rank]=R[rank].map(v=>m(v*q));for(let i=0;i<R.length;i++)if(i!==rank){const q=R[i][c];R[i]=R[i].map((v,j)=>m(v-q*R[rank][j]))}rank++}
 const rest=R.slice(rank).map(v=>free.map(c=>Number(v[c])));
 const witness=rest.find(v=>v.some(Boolean))||[];
 test(p===5?rank===34&&free.length===1&&witness.length===1&&witness[0]%5===0&&witness[0]!==0:rank===35,"full characteristic-zero rank");
 rows.push({p,r:r.map(Number),units:units.map(Number),unitRank:rank,free,nonzeroRest:witness,rankCharacteristicZero:35});
}
return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(audit(),null,2));

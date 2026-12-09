function auditF59(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const pow=(a,n,p)=>{let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r};
 const powB=(a,n,p)=>{let r=1n;a=(a%p+p)%p;for(;n;n/=2n,a=a*a%p)if(n%2n)r=r*a%p;return r};
 const inv=(a,m)=>{for(let x=0;x<m;x++)if(mod(a*x,m)===1)return x;throw Error("inverse")};
 const det=A=>{A=A.map(r=>r.map(BigInt));let d=1n,sgn=1n;for(let k=0;k<A.length-1;k++){let i=k;while(i<A.length&&A[i][k]===0n)i++;if(i===A.length)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];sgn=-sgn}let a=A[k][k];for(let i=k+1;i<A.length;i++){for(let j=k+1;j<A.length;j++){let v=A[i][j]*a-A[i][k]*A[k][j];ck(v%d===0n,"Bareiss division");A[i][j]=v/d}A[i][k]=0n}d=a}return sgn*A.at(-1).at(-1)};
 let norms=0,partialNorms=0,roots=0,rootFixtures=0,compatibility=0,exceptional=0;
 const pairs=[[3,5],[3,7],[5,7],[3,11],[5,11]];
 for(let [q,r] of pairs)for(let [b,c] of [[2,3],[1,1],[-2,3],[8,27],[0,2],[5,-7]]){
  // Exact multiplication matrix on Q[u,v]/(u^r-b,v^q-c).
  let M=Array.from({length:q*r},()=>Array(q*r).fill(0));
  for(let i=0;i<r;i++)for(let j=0;j<q;j++){let col=i*q+j;M[((i+1)%r)*q+j][col]+=i===r-1?b:1;M[i*q+(j+1)%q][col]+=j===q-1?c:1;}
  ck(det(M)===BigInt(b)**BigInt(q)+BigInt(c)**BigInt(r),"absolute norm");norms++;
  // Partial determinants after specialization u=t or v=t.
  for(let t of [-2,0,3])for(let [n,d] of [[q,c],[r,b]]){
   let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){A[i][i]+=t;A[(i+1)%n][i]+=i===n-1?d:1}
   ck(det(A)===BigInt(t)**BigInt(n)+BigInt(d),"partial norm");partialNorms++;
  }
 }
 for(let [q,r] of pairs)for(let l of [2,3,5,7,11,13,17,19,29,31,43,61,71,101]){
  if(l===q||l===r)continue;
  // Enumerate all unit pairs in F_l satisfying b^q+c^r=0.
  let seen=new Map();
  for(let u=1;u<l;u++){let b=pow(u,r,l),c=pow(-u,q,l),key=b+","+c;ck(!seen.has(key),"unique joint rational root");seen.set(key,u)}
  let count=0;for(let b=1;b<l;b++)for(let c=1;c<l;c++)if(mod(pow(b,q,l)+pow(c,r,l),l)===0){let u=seen.get(b+","+c);ck(u!==undefined&&pow(u,r,l)===b&&pow(-u,q,l)===c,"Bezout root");count++}
  ck(count===l-1,"root count");roots+=count;rootFixtures++;
 }
 for(let [q,r] of pairs)for(let p of [3,5,7,11,13])if(p!==q&&p!==r){
  // Test local exceptional valuations over both characteristics, with exact finite digit data.
  for(let [l,n] of [[q,r],[r,q]])for(let h of [1,2]){
   let L=BigInt(l),N=BigInt(n),v=BigInt(p*h),d=2n+L;
   let b=d**N,c=(-d+L**(v-1n))**L+L**(v+2n);
   let val=(x)=>{ck(x!==0n,"valuation nonzero");let t=0;while(x%L===0n){x/=L;t++}return t};
   // Here b^l+c^n has valuation exactly ph; c is lth-power unit.
   let A=b**L+c**N;ck(val(A)===Number(v),"exceptional norm fixture");
   let root=(-d+L**(v-1n));ck(val(d+root)===Number(v)-1,"linear valuation");
   ck(powB(c,L-1n,L*L)===1n,"exceptional local split");
   ck(val(c-root**L)>=Number(v)+2,"root precision");exceptional++;
  }
  for(let m of [p,4,p*p])if(q%m&&r%m){let a=inv(q,m),b=inv(r,m),c=mod(-a*b,m);
   // Test exponents in abstract norm compatibility: n=x_norm=y_norm.
   for(let x=0;x<m;x++)for(let y=0;y<m;y++){let n=mod(2*x+3*y,m);ck(mod(q*a*x+(b+q*c)*n,m)===x,"left norm");ck(mod(r*b*y+(a+r*c)*n,m)===y,"right norm");compatibility++;}
  }
 }
 return {status:"PASS",absoluteNorms:norms,partialNorms,rootFixtures,uniqueRootPairs:roots,exceptionalFixtures:exceptional,compatibilityFixtures:compatibility,scope:"algebraic identities; not proof of uniform Beal obstruction"};
}
console.log(JSON.stringify(auditF59(),null,2));

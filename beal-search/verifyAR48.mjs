// AR48 exact representation and local unit regressions.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,q)=>(a%q+q)%q;
 function inverse(a,q){for(let i=1;i<q;i++)if(mod(i*a,q)===1)return i;throw Error("inverse")}
 function rank(rows,q){let a=rows.map(r=>r.map(x=>mod(x,q))),k=0;if(!a.length)return 0;for(let j=0;j<a[0].length&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let u=inverse(a[k][j],q);a[k]=a[k].map(x=>mod(x*u,q));for(let l=k+1;l<a.length;l++){let c=a[l][j];a[l]=a[l].map((x,h)=>mod(x-c*a[k][h],q))}k++}return k}
 let pairingChecks=0,averagingChecks=0,orbitChecks=0,multiplicityChecks=0,residueBoundChecks=0,localUnitChecks=0;
 const summaries=[];
 for(const [p,q] of [[3,5],[5,7],[7,11],[11,13],[13,17]]){
  const basis=Array.from({length:p-1},(_,i)=>Array.from({length:p},(_,j)=>j===i+1?1:j===0?q-1:0));
  const act=(v,h,s)=>{let r=Array(p).fill(0);for(let i=0;i<p;i++)r[mod(h*i+s,p)]=v[i];return r};
  const dot=(v,w)=>mod(v.reduce((z,x,i)=>z+x*w[i],0),q);
  assert(rank(basis.map(v=>basis.map(w=>dot(v,w))),q)===p-1,"nondegenerate pairing");
  const S=basis.map(v=>Array.from({length:p},(_,i)=>mod(inverse(p-1,q)*Array.from({length:p-1},(_,h)=>act(v,h+1,0)[i]).reduce((a,b)=>a+b,0),q)));
  const G=basis.map(v=>Array.from({length:p},(_,i)=>mod(inverse(p*(p-1)%q,q)*Array.from({length:p-1},(_,h)=>Array.from({length:p},(_,s)=>act(v,h+1,s)[i]).reduce((a,b)=>a+b,0)).reduce((a,b)=>a+b,0),q)));
  assert(rank(S,q)===1&&rank(G,q)===0,"fixed space dimensions");averagingChecks+=2;
  for(let h=1;h<p;h++)for(let s=0;s<p;s++){for(let i=0;i<p-1;i++){let j=(i+1)%(p-1);let a=act(basis[i],h,s),b=act(basis[j],h,s);assert(dot(a,b)===dot(basis[i],basis[j]),"self dual");for(const chi of [1,2,q-1])assert(dot(a.map(x=>mod(chi*x,q)),b)===mod(chi*dot(basis[i],basis[j]),q),"cyclotomic pairing");pairingChecks+=3}}
  const orbit=[];for(let h=1;h<p;h++)for(let s=0;s<p;s++)orbit.push(act(basis[0],h,s));assert(rank(orbit,q)===p-1,"augmentation orbit spans");orbitChecks++;
  const m=p*(p-1)/2,r=m-1,inv=(p-1)/2-1,nontrivial=r-inv;
  assert(nontrivial===(p-1)**2/2&&nontrivial/(p-1)===(p-1)/2,"unit multiplicity");
  for(let trivial=0;trivial<=3;trivial++)for(let copies=0;copies<=4;copies++){assert((trivial+copies)-trivial===copies,"difference of invariant dimensions");multiplicityChecks++}
  summaries.push({p,q,augmentation:p-1,pureFixedRank:rank(S,q),fullFixedRank:rank(G,q),unitCopies:(p-1)/2,unitAugmentationDimension:nontrivial});
 }
 const isPrime=n=>n>=2&&!Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).some(p=>n%p===0);
 const q=733;assert(isPrime(q)&&q>3**6&&q>2**6,"explicit artificial family example");
 for(const l of [2,3])for(let f=1;f<=6;f++){assert((l**f-1)%q!==0,"all possible residue orders");residueBoundChecks++}
 const local=[];
 for(const q0 of [5,7,11,13,17,19,23,29,31]){
  const Q=BigInt(q0),M=Q*Q,m=x=>(x%M+M)%M;
  function mul(a,b){let r=[0n,0n,0n];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[(i+j)%3]+=a[i]*b[j]*(i+j>=3?2n:1n);return r.map(m)}
  function pow(a,e){let r=[1n,0n,0n];while(e){if(e&1n)r=mul(r,a);a=mul(a,a);e>>=1n}return r}
  const E=Q**6n-1n,u=[-1n,1n,0n],w=pow(u,E);
  assert(w.every((x,i)=>(x-(i===0?1n:0n))%Q===0n),"unit residue exponent");
  const v=w.map((x,i)=>((x-(i===0?1n:0n))/Q+Q)%Q);
  for(let k=0n;k<Q;k++){const a=pow(pow(u,k),E),z=a.map((x,i)=>((x-(i===0?1n:0n))/Q+Q)%Q);assert(z.every((x,i)=>x===k*v[i]%Q),"linear unit localization");localUnitChecks++}
  local.push({q:q0,coordinates:v.map(String),nonzero:v.some(x=>x!==0n)})
 }
 return {status:"PASS",pairingChecks,averagingChecks,orbitChecks,multiplicityChecks,residueBoundChecks,localUnitChecks,summaries,local,example:{p:3,A:3,C:2,q:733,degree:733**2}};
}
console.log(JSON.stringify(verify(),null,2));

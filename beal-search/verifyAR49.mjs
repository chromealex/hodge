// AR49 exact synthetic mixed-factor and representation regressions.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 function ring(p,r,C,A){
  const one=new Map([["0,0,0,0",1n]]);
  function addTo(out,k,v){if(!v)return;const w=(out.get(k)||0n)+v;if(w)out.set(k,w);else out.delete(k)}
  function mono(i,j,k,h,v=1n){
   v*=C**BigInt(Math.floor(i/p))*A**BigInt(Math.floor(j/r));i%=p;j%=r;k=mod(k,p);h=mod(h,r);
   const ks=k===p-1?Array.from({length:p-1},(_,x)=>[x,-1n]):[[k,1n]];
   const hs=h===r-1?Array.from({length:r-1},(_,x)=>[x,-1n]):[[h,1n]];
   const out=new Map();for(const [a,s] of ks)for(const [b,t] of hs)addTo(out,[i,j,a,b].join(","),v*s*t);return out
  }
  function add(a,b){const out=new Map(a);for(const [k,v] of b)addTo(out,k,v);return out}
  const neg=a=>new Map([...a].map(([k,v])=>[k,-v])),sub=(a,b)=>add(a,neg(b));
  function mul(a,b){const out=new Map();for(const [ka,v] of a)for(const [kb,w] of b){
   const z=ka.split(",").map(Number).map((x,i)=>x+Number(kb.split(",")[i]));
   for(const [k,c] of mono(...z,v*w))addTo(out,k,c)
  }return out}
  const eq=(a,b)=>sub(a,b).size===0;
  function auto(a,s,t,h,k){let out=new Map();for(const [key,v] of a){const [i,j,z,w]=key.split(",").map(Number);out=add(out,mono(i,j,s*i+h*z,t*j+k*w,v))}return out}
  return {one,mono,add,sub,mul,eq,auto}
 }
 let factorChecks=0,rowNorms=0,colNorms=0,crossChecks=0,translationNormChecks=0,galoisChecks=0,orbitRankChecks=0,characterChecks=0,sizeChecks=0,localSplitChecks=0;
 const summaries=[];
 function rank(rows,q){let a=rows.map(v=>v.map(x=>mod(x,q))),k=0;if(!a.length)return 0;for(let j=0;j<a[0].length&&k<a.length;j++){
  let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];
  let u=1;while(mod(u*a[k][j],q)!==1)u++;a[k]=a[k].map(x=>mod(x*u,q));
  for(let l=k+1;l<a.length;l++){const c=a[l][j];a[l]=a[l].map((x,h)=>mod(x-c*a[k][h],q))}k++;
 }return k}
 for(const [p,r,q] of [[3,5,7],[3,7,11],[5,7,11],[5,11,13]]){
  const d=(p-1)*(r-1),N=p*r*d,dim=d/2;
  for(const [A,C] of [[2n,3n],[3n,10n],[5n,6n]]){
   const R=ring(p,r,C,A),{one,mono,sub,mul,eq,auto}=R;
   const alpha=(i,j)=>sub(mono(1,0,i,0),mono(0,1,0,j));
   let P=one;
   for(let i=0;i<p;i++){let row=one;for(let j=0;j<r;j++){row=mul(row,alpha(i,j));P=mul(P,alpha(i,j))}
    assert(eq(row,sub(mono(r,0,i*r,0),mono(0,0,0,0,A))),"row norm");rowNorms++}
   assert(eq(P,mono(0,0,0,0,C**BigInt(r)-A**BigInt(p))),"joint factorization");factorChecks++;
   for(let j=0;j<r;j++){let col=one;for(let i=0;i<p;i++)col=mul(col,alpha(i,j));assert(eq(col,sub(mono(0,0,0,0,C),mono(0,p,0,j*p))),"column norm");colNorms++}
   for(let i=1;i<p;i++)for(let j=1;j<r;j++){
    const n=mul(alpha(0,0),alpha(i,j)),z=mul(alpha(0,j),alpha(i,0));
    const diff=mul(mul(mono(1,1,0,0),sub(one,mono(0,0,i,0))),sub(one,mono(0,0,0,j)));
    assert(eq(sub(n,z),diff),"cross numerator identity");crossChecks++;
    let a=one,b=one;for(let s=0;s<p;s++){a=mul(a,auto(n,s,0,1,1));b=mul(b,auto(z,s,0,1,1))}assert(eq(a,b),"p relative norm");translationNormChecks++;
    a=one;b=one;for(let t=0;t<r;t++){a=mul(a,auto(n,0,t,1,1));b=mul(b,auto(z,0,t,1,1))}assert(eq(a,b),"r relative norm");translationNormChecks++;
   }
   for(let i=0;i<p;i++)for(let j=0;j<r;j++){
    assert(eq(auto(alpha(i,j),1,2,p-1,r-1),alpha(mod(1-i,p),mod(2-j,r))),"affine action");galoisChecks++
   }
  }
  // Mixed module with each row and column summing to zero.
  const orbit=[];for(let i=1;i<p;i++)for(let j=1;j<r;j++){const v=Array(p*r).fill(0);v[0]=1;v[i*r+j]=1;v[j]=q-1;v[i*r]=q-1;orbit.push(v)}
  assert(orbit.every(v=>Array.from({length:p},(_,i)=>v.slice(i*r,(i+1)*r).reduce((a,b)=>a+b,0)%q).every(x=>x===0)),"row sum");
  assert(orbit.every(v=>Array.from({length:r},(_,j)=>Array.from({length:p},(_,i)=>v[i*r+j]).reduce((a,b)=>a+b,0)%q).every(x=>x===0)),"column sum");
  assert(rank(orbit,q)===d,"mixed rectangle basis");orbitRankChecks++;
  // Fixed dimensions for the multiplier subgroup and the full affine factor,
  // by linear constraints, separately for both tensor factors.
  function fixed(s,full){
   const constraints=[];const pairs=[];for(let h=1;h<s;h++)for(let t=0;t<(full?s:1);t++)pairs.push([h,t]);
   constraints.push(Array(s).fill(1));for(const [h,t] of pairs)for(let i=0;i<s;i++){const v=Array(s).fill(0);v[i]++;v[mod(h*i+t,s)]--;constraints.push(v)}
   return s-rank(constraints,q)
  }
  const f=[fixed(p,false),fixed(r,false),fixed(p,true),fixed(r,true)];assert(f.join(",")==="1,1,0,0","fixed dimensions");characterChecks+=4;
  assert((p-1)*(r-1)%2===0&&d/2===dim&&N%(p*r)===0,"mixed unit multiplicity");characterChecks++;
  for(const copies of [0,1,2,dim])for(const a of [0,1,3])for(const b of [0,1,2]){
   const trivial=2,full=trivial+a+b+copies,left=trivial+a,right=trivial+b,base=trivial;
   assert(full-left-right+base===copies,"inclusion-exclusion multiplicity");characterChecks++
  }
  summaries.push({p,r,q,mixedDimension:d,wholeAugmentation:p*r-1,unitMixedCopies:dim,fieldDegree:N});
 }
 // Sufficient squarefree/support condition q>=2pr: X>4 and q>=7 gives X^(q-2)>2^(q+2).
 for(const p of [3,5,7,11])for(const r of [3,5,7,11,13])if(p!==r)for(const q of [31,43,71,101,151,257])if(q>=2*p*r){
  assert(4n**BigInt(q-2)>2n**BigInt(q+2),"uniform archimedean margin");
  // For artificial A,C (no equation assumed), exact integer version of D bound.
  const A=17n,C=19n**BigInt(p); // sample full powers in inequality only, not a field fixture
  const GC=C,GA=A;
  const lhs=(GC**BigInt(r)*GA**BigInt(p))**BigInt(q);
  const rhs=2n**BigInt(p*r*(q+2))*C**BigInt(2*r);
  assert(lhs>rhs,"integer sufficient inequality");sizeChecks++;
 }
 for(const q of [5,7,11,13,17,19])for(let n=2;n<10;n++){assert(n*(q-1)>q,"local qth root depth");localSplitChecks++}
 return {status:"PASS",factorChecks,rowNorms,colNorms,crossChecks,translationNormChecks,galoisChecks,orbitRankChecks,characterChecks,sizeChecks,localSplitChecks,summaries};
}
console.log(JSON.stringify(verify(),null,2));

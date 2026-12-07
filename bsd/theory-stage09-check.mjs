function ck(ok,msg){if(!ok)throw Error(msg)}

function pow(p,r){return p**r}

function same(x,y){return x.length===y.length&&x.every((v,i)=>v===y[i])}

function zero(v){return v.every(x=>x===0n)}

function shift(v,k){const n=v.length,k0=((k%n)+n)%n;return v.map((_,i)=>v[(i+n-k0)%n])}

function plus(a,b){return a.map((v,i)=>v+b[i])}

function minus(a,b){return a.map((v,i)=>v-b[i])}

function scale(v,c){return v.map(x=>x*c)}

function sumShift(v,step,count){let z=v.map(()=>0n);for(let k=0;k<count;k++)z=plus(z,shift(v,k*step));return z}

function normTo(v,p,r,j){return sumShift(v,pow(p,j),pow(p,r-j))}

function component(v,p,r,j){return minus(scale(normTo(v,p,r,j),BigInt(p)),normTo(v,p,r,j-1))}

function active(v,p,r){return Array.from({length:r},(_,i)=>i+1).filter(j=>!zero(component(v,p,r,j)))}

function projector(v,p,S){let z=v;for(const j of S)z=sumShift(z,pow(p,j-1),p);return z}

function run(){
 let supportChecks=0,projectorChecks=0,sharpChecks=0,derivativeChecks=0;
 const rows=[];
 for(const p of [2,3,5])for(const r of [1,2,3,4]){
  const n=pow(p,r),e=Array.from({length:n},(_,i)=>i===0?1n:0n),ones=e.map(()=>1n);
  const blocks=Array.from({length:r},(_,i)=>component(e,p,r,i+1));
  for(let mask=0;mask<2**r;mask++){
   const S=Array.from({length:r},(_,i)=>i+1).filter(j=>mask&2**(j-1));
   for(const c of [-2n,0n,3n]){
    let v=scale(ones,c);
    for(const j of S)v=plus(v,scale(blocks[j-1],BigInt(j)));
    ck(same(active(v,p,r),S),"support extraction");supportChecks++;
    ck(same(projector(v,p,S),scale(ones,c*BigInt(p)**BigInt(S.length))),"integer projector");projectorChecks++;
   }
  }
  // In augmentation ideal I, w=N_G - n e_0 is invariant mod nI,
  // has exact additive order n and no nonzero invariant lift.
  const w=minus(ones,scale(e,BigInt(n)));
  ck(w.reduce((a,b)=>a+b,0n)===0n&&same(active(w,p,r),Array.from({length:r},(_,i)=>i+1)),"augmentation support");
  ck(same(minus(shift(w,1),w),scale(minus(e,shift(e,1)),BigInt(n))),"augmentation invariance");
  ck(w[1]===1n&&zero(projector(w,p,active(w,p,r))),"sharp invariant order");
  sharpChecks++;
  // D = sum k sigma^k obeys (sigma-1)D=n-N_G; it is
  // invertible on every nontrivial rational character block.
  for(let j=1;j<=r;j++){
   const v=blocks[j-1];let d=v.map(()=>0n);
   for(let k=0;k<n;k++)d=plus(d,scale(shift(v,k),BigInt(k)));
   ck(same(minus(shift(d,1),d),scale(v,BigInt(n))),"weighted derivative");
   ck(same(active(d,p,r),[j]),"no conductor filtering");derivativeChecks++;
  }
  rows.push({p,r,groupOrder:n,subsets:2**r});
 }
 return {rows,supportChecks,projectorChecks,sharpChecks,derivativeChecks,checks:supportChecks+projectorChecks+sharpChecks+derivativeChecks,tests:"PASS"};
}

console.log(JSON.stringify(run(),null,2));

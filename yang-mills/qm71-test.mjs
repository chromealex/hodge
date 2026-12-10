// QM-71: finite affine constraint controls, not Wilson vacuum simulation.
const parity=x=>{let p=0;while(x){p^=1;x&=x-1}return p};
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<1e-10,m)};
 let seed=7101;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const pop=x=>{let n=0;while(x){n++;x&=x-1}return n};
 for(let trial=0;trial<200;trial++){
  const n=1+Math.floor(rng()*6),m=1+Math.floor(rng()*7),rows=Array.from({length:m},()=>Math.floor(rng()*2**n)),b=Math.floor(rng()*2**m),t=Math.floor(rng()*2**m),B=Math.floor(rng()*2**n),J=Array.from({length:m},()=>3*rng()),F=((1<<n)-1)^B;
  const dx=x=>rows.reduce((s,r,i)=>s|(parity(r&x)<<i),0);
  let G=0,z=[0,0],direct=[0,0],tv=0;const M=[new Map(),new Map()];
  for(let x=0;x<2**n;x++)for(let k=0;k<2;k++)direct[k]+=Math.exp(J.reduce((s,j,i)=>s+j*(1-2*(((dx(x)^b^(k?t:0))>>i)&1)),0))/2**n;
  for(let A=0;A<2**m;A++){
   const w=J.reduce((s,j,i)=>s*Math.exp(-j)*((A>>i&1)?Math.expm1(2*j):1),1);
   const img=new Set();for(let x=0;x<2**n;x++)if(!(x&B))img.add(dx(x)&A);
   const rank=Math.log2(img.size);ok(Number.isInteger(rank),"rank");
   const good=img.has(t&A);
   for(let y=0;y<2**n;y++)if(!(y&F)){
    const val=[0,0];
    for(let k=0;k<2;k++){
     let count=0;const c=(b^(k?t:0)^dx(y))&A;
     for(let x=0;x<2**n;x++)if(!(x&B)&&((dx(x)&A)===c))count++;
     const expected=img.has(c)?2**(pop(F)-rank):0;ok(count===expected,"affine count");
     val[k]=w*count/2**n;z[k]+=val[k];M[k].set(A+":"+y,val[k]);
    }
    if(good){near(val[0],val[1],"common weight");G+=val[0]}else ok(val[0]*val[1]===0,"disjoint support");
   }
  }
  for(let k=0;k<2;k++)near(z[k],direct[k],"partition expansion");
  for(const [key,v] of M[0])tv+=Math.abs(v/z[0]-M[1].get(key)/z[1])/2;
  near(tv,1-G/Math.max(...z),"exact total variation");
  let obs=[0,0];for(let k=0;k<2;k++)for(const [key,v] of M[k])obs[k]+=parity(Number(key.split(":")[1]))*v/z[k];ok(Math.abs(obs[0]-obs[1])<=tv+1e-10,"preserved bounded probe");
 }
 for(const J of [.1,1,3,6,12]){
  const Z=1;
  const G=Math.exp(-4*J)*(1+2*Math.expm1(2*J));
  near(G/Z,2*Math.exp(-2*J)-Math.exp(-4*J),"frustrated control common mass");
  ok(1-G/Z>=0&&1-G/Z<=1,"control total variation");
 }
 return {status:"PASS",checks,trials:200,maxResidual};
}
console.log(JSON.stringify(main(),null,2));

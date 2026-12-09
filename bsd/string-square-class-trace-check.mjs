// Exact F2 sign-character trace model. Not a geometric existence test.
const assert=(x,m)=>{if(!x)throw Error(m)};
const parity=x=>((x&1)+((x>>1)&1)+((x>>2)&1))%2;
let subspaces=0,checks=0,nonzero=0;
for(let mask=1;mask<256;mask++){
 const H=Array.from({length:8},(_,i)=>i).filter(i=>(mask>>i)&1);
 if(!H.includes(0)||!H.every(a=>H.every(b=>H.includes(a^b))))continue;
 subspaces++;
 for(let character=0;character<8;character++){
  const sum=H.reduce((s,h)=>s+(-1)**parity(h&character),0);
  const trivial=H.every(h=>parity(h&character)===0);
  assert(sum===(trivial?H.length:0),"character trace");checks++;
  if(character===7&&sum)nonzero++;
 }
}
assert(subspaces===16,"subspace count");
assert(nonzero===5,"even-sign subgroups");
const g=x=>x*(x-34n)*(x+34n);
const m=(x,t)=>x*(x-1n)*(x-t);
let parityWitnesses=0;
// At b=34, x1=b and x2=b isolate the first two g factors;
// x3=b isolates the third. Check simple roots and nonvanishing of other
// factors at sample transverse points; no claim about arbitrary models.
for(const t of [2n,3n,5n,7n,11n,13n]){
 const b=34n,z=101n;
 const rows=[[b,z],[z,b],[z,b-z-t]];
 for(let i=0;i<3;i++){
  const [x,y]=rows[i],u=[x,y,x+y+t];
  assert(u[i]===b&&g(u[i])===0n&&3n*b*b-1156n!==0n,"simple zero");
  assert(u.every((v,j)=>j===i||g(v)!==0n),"isolated zero");
  assert(m(x,t)!==0n&&m(y,t)!==0n,"modular factors unramified");
  parityWitnesses++;
 }
}
console.log(JSON.stringify({status:"PASS_EXACT_SIGN_MODEL",subspaces,characterChecks:checks,nonzeroProductCharacterSubgroups:nonzero,parityWitnesses,scope:"sign and sample valuation checks only; no nonzero correspondence"}));

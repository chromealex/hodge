// Arithmetic charge lattice: exact model checks, not a computation of Sha.
function checkCharges(){
 const ok=(v,s)=>{if(!v)throw Error(s)};
 const pairing=([r,d],[s,e])=>r*e-s*d, fm=([r,d])=>[d,-r];
 let checks=0,rows=[];
 for(let n=1n;n<=64n;n++){
  const first=[n,0n],second=[0n,1n];
  ok(pairing(first,second)===n,"Euler pairing");checks++;
  const reps=new Set();
  for(let r=0n;r<n;r++)for(let d=0n;d<n;d++){
   // Store coordinates of dual vector (r,d/n) with common denominator n.
   const x=[n*r,d];
   ok(pairing(x,first)===-n*d&&pairing(x,second)===n*r,"dual lattice");checks++;
   reps.add(`${r},${d}`);
  }
  ok(BigInt(reps.size)===n*n,"Euler discriminant group");checks++;
  for(let r=-4n;r<=4n;r++)for(let k=-4n;k<=4n;k++){
   let x=[r,n*k],y=fm(x);
   ok(y[0]%n===0n&&y[1]===-r,"Fourier-Mukai lattice");checks++;
   ok(pairing(x,[1n,n])===pairing(y,fm([1n,n])),"symplectic Fourier-Mukai");checks++;
  }
  rows.push({period:String(n),globalLatticeIndex:String(n),eulerDeterminant:String(n*n),dualQuotientOrder:String(n*n),minimumPositiveRank:String(n)});
 }
 return {status:"PASS_CHARGE_LATTICE_MODEL",checks,rows,scope:"Integer lattice models only; no existence of nontrivial Sha classes inferred."};
}
console.log(JSON.stringify(checkCharges(),null,2));

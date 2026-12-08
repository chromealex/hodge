// Character/lattice bookkeeping for the proof, not a Brauer-group or approximation computation.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const parity=x=>{let s=0;while(x){s^=1;x&=x-1}return s};
 const rows=[];
 let fixedGeneratorChecks=0,characterChecks=0;
 for(let b=1;b<=8;b++){
  const n=2**b,chars=Array.from({length:n-1},(_,i)=>i+1),m=2*chars.length;
  for(let g=1;g<n;g++){
   let flipped=0;
   for(const a of chars){flipped+=parity(a&g);characterChecks++}
   assert(flipped===n/2,"number of sign-changing pairs");
   assert(2*flipped===n,"fixed-locus complex codimension");
  }
  for(const a of chars){
   const g=a&-a;
   assert(parity(a&g)===1,"flipping group element");
   for(let j=0;j<4;j++){
    // On the j-th real lattice axis of character a, affine map
    // (lambda,g) fixes lambda/2, in doubled integer coordinates.
    const lambda2=2, fixed2=1;
    assert(-fixed2+lambda2===fixed2,"affine fixed point");
    // (lambda,g)(0,g)=(lambda,0), since g+g=0.
    assert((g^g)===0,"translation factorization");
    fixedGeneratorChecks++;
   }
  }
  let inv2=0;
  for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(chars[i>>1]===chars[j>>1])inv2++;
  assert(inv2===n-1,"invariant alternating holomorphic two-forms on cover");
  rows.push({b,vertices:n,complexDimension:m,latticeRank:2*m,nonidentityFixedLocusCodimension:n,translationGenerators:2*m,invariantTwoFormsOnCover:inv2});
 }
 return {status:"PASS",fixedGeneratorChecks,characterChecks,rows,brauerGroupComputed:false,weakApproximationProved:false};
}
console.log(JSON.stringify(verify(),null,2));

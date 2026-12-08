function auditF15(){
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const bound=600,primes=[3,5,7,11,13,17,19,23,29,31];
 function factor(n){
  const out=[];
  for(let l=2;l*l<=n;l++){let v=0;while(n%l===0){n/=l;v++;}if(v)out.push([l,v]);}
  if(n>1)out.push([n,1]);return out;
 }
 const factors=Array.from({length:bound+1},(_,i)=>i?factor(i):[]);
 let triples=0,oddGcdOne=0,oddGcdTwo=0,trivial=0,witnessChecks=0,exceptionalOnly=0,normalFormChecks=0;
 for(let X=1;X<=bound/2;X++)for(let Y=X;X+Y<=bound;Y++){
  if(gcd(X,Y)!==1)continue;
  const Z=X+Y;
  const vals=[...factors[X],...factors[Y],...factors[Z]];
  const odd=vals.filter(([l])=>l!==2);
  if(new Set(vals.map(([l])=>l)).size!==vals.length)throw Error("primitive support");
  const twos=vals.filter(([l])=>l===2);
  if(twos.length!==1)throw Error("parity");
  triples++;
  if(!odd.length){if(X!==1||Y!==1||Z!==2)throw Error("exception");trivial++;continue;}
  const d=odd.reduce((d,[l,v])=>gcd(d,v),0);
  if(d===1)oddGcdOne++;else if(d===2)oddGcdTwo++;else throw Error("odd gcd");
  for(const m of primes){
   const witnesses=odd.filter(([l,v])=>v%m!==0);
   if(!witnesses.length)throw Error("missing witness");
   const conductor=witnesses.filter(([l])=>l!==m);
   if(!conductor.length){if(witnesses.length!==1||witnesses[0][0]!==m)throw Error("characteristic exception");exceptionalOnly++;}
   witnessChecks++;
  }
  // Factor the triple into M-th powers and coefficients with exponent
  // residues modulo M; test support from the union of tame conductors
  // and the exceptional set 2,3,5,7, using actual integer valuations.
  const ms=[3,5,7],M=105;
  const S=new Set([2,...ms]);
  for(const [l,v] of odd)if(ms.some(m=>l!==m&&v%m!==0))S.add(l);
  for(const N of [X,Y,Z]){
   let coeff=1n,base=1n;
   for(const [l,v] of factors[N]){
    if(v%M&&!S.has(l))throw Error("outside support");
    coeff*=BigInt(l)**BigInt(v%M);
    base*=BigInt(l)**BigInt(Math.floor(v/M));
   }
   if(coeff*base**BigInt(M)!==BigInt(N))throw Error("normal form");
   normalFormChecks++;
  }
 }
 if(oddGcdTwo===0)throw Error("missing gcd-two example");
 return {status:"PASS",bound,primitiveTriples:triples,trivial,oddGcdOne,oddGcdTwo,witnessChecks,exceptionalOnly,normalFormChecks};
}
console.log(JSON.stringify(auditF15(),null,2));

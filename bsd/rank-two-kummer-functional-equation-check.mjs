// Exact orbit-involution and coefficient-identity replay; no root numbers or L-values are numerically evaluated.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 return {status:"PASS",rows:[5,13].map(p=>{
  const q=p-1,lines=Array.from({length:p+1},(_,i)=>i),reps=[];
  // 0 is absent row; projective directions numbered 1..p+1.
  for(let a=0;a<q;a++)for(let b=0;b<q;b++)reps.push({key:`z:${a}:${b}`,dual:`z:${(q-b)%q}:${(q-a)%q}`,rank:0,dim:1,stab:q*q});
  for(const w of lines){
   for(let a=0;a<q;a++){
    reps.push({key:`a:${w}:${a}`,dual:`b:${w}:${(q-a)%q}`,rank:1,dim:q,stab:q,line:w});
    reps.push({key:`b:${w}:${a}`,dual:`a:${w}:${(q-a)%q}`,rank:1,dim:q,stab:q,line:w});
   }
   reps.push({key:`d:${w}:${w}`,dual:`d:${w}:${w}`,rank:1,dim:q*q,stab:1,line:w});
   for(const v of lines)if(v!==w)reps.push({key:`d:${w}:${v}`,dual:`d:${v}:${w}`,rank:2,dim:q*q,stab:1});
  }
  const dict=new Map(reps.map(r=>[r.key,r]));
  let fixed=[0,0,0],pairs=[0,0,0],sumdim=0,coeffChecks=0;
  for(const r of reps){
   const s=dict.get(r.dual);
   ok(s&&s.dual===r.key&&s.rank===r.rank&&s.dim===r.dim&&s.stab===r.stab,"involution");
   if(r.key===r.dual)fixed[r.rank]++;
   else if(r.key<r.dual)pairs[r.rank]++;
   sumdim+=r.dim**2;
   // Compare coefficients of independent formal central orders in the field-rank identity.
   const L=r.rank===0?r.dim:0, W=r.rank===0?(p+1)*r.dim:r.rank===1?r.dim:0, M=r.dim;
   const numerator=p*W-M-(p*p+p-1)*L;
   const expected=r.rank===0?0:r.rank===1?q*q*q/r.stab:-q*q/r.stab;
   ok(numerator===expected,"field-rank identity coefficient");coeffChecks++;
  }
  ok(fixed[0]===q&&fixed[1]===p+1&&fixed[2]===0,"fixed point counts");
  ok(pairs[1]===q*(p+1)&&pairs[2]===p*(p+1)/2,"pair counts");
  ok(sumdim===p**4*q*q,"dimension sum");
  return {p,irreducibles:reps.length,fixed,pairs,coefficientChecks:coeffChecks,dimensionSquareSum:sumdim};
 })};
}
console.log(JSON.stringify(verify(),null,2));

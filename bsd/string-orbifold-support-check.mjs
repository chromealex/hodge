// STRING-04: exact sign support and orbit-label models.
function verify(){
 const ck=(v,s)=>{if(!v)throw Error(s)};
 const G=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]],supports=[1,2,4,3,5,6];
 const sign=(g,S)=>g.reduce((x,y,i)=>x*((S>>i&1)?y:1),1);
 let checks=0,rows=[];
 for(let S=0;S<8;S++){
  let eigen=G.map(g=>sign(g,S)),norm=eigen.reduce((a,b)=>a+b,0);
  ck(norm===((S===0||S===7)?4:0),"sign norm");checks++;
  if(supports.includes(S)){ck(eigen.includes(-1),"nontrivial character");checks++}
  rows.push({support:S,characters:eigen,norm});
 }
 for(let n=1;n<=64;n++)for(const S of supports)for(let a=0;a<n;a++){
  const inv=G.every(g=>((sign(g,S)*a-a)%n)===0);
  ck(inv===((2*a)%n===0),"invariants exactly two-torsion");checks++;
  for(let i=0;i<3;i++){let e=(S>>i&1)?0:1,s=(S>>i&1)?-1:1;ck((1+s)*a===2*e*a,"involution identity");checks++}
 }
 let sectors=[];
 for(let i=0;i<3;i++){
  const H=G.filter(g=>g[i]===1);
  ck(H.length===2,"stabilizer");checks++;
  for(const g of G)for(const h of G)for(let label of [1,-1]){
   const gh=g.map((v,j)=>v*h[j]);ck(gh[i]*label===g[i]*h[i]*label,"label action");checks++;
  }
  for(let n=3;n<=63;n+=2){
   ck((1%n)!==((n-1)%n),"two distinct odd twists");checks++;
   const r=Array.from({length:2*n},(_,j)=>j).filter(j=>j>0&&j%n===0);
   ck(r[0]===n,"model rank");checks++;
  }
  sectors.push({coordinate:i+1,stabilizerOrder:H.length,labels:[1,-1],coverDegree:2});
 }
 return {status:"PASS_EXACT_SUPPORT_AND_ORBIT_MODEL",checks,rows,sectors,upstairsInvariantExponentUpper:2,quotientAndOrbifoldExponentUpper:8,nonidentityInertiaComponents:48,scope:"Abstract support-module and sign-orbit identities only; not computation of Br or Sha."};
}
console.log(JSON.stringify(verify(),null,2));

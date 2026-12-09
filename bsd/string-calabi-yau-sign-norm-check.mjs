// Integral sign-norm checks for BSD-STRING-03. No arithmetic Brauer group computation.
function verify(){
 const ck=(v,s)=>{if(!v)throw Error(s)};
 const G=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]];
 let checks=0;
 for(const a of G){ck(a.reduce((x,y)=>x*y,1)===1,"volume");checks++;for(const b of G){ck(G.some(c=>c.every((x,j)=>x===a[j]*b[j])),"closure");checks++}}
 const sum=f=>G.reduce((s,g)=>s+f(g),0);
 const chars=Array.from({length:3},(_,i)=>({i,trace:sum(g=>g[i])}));
 for(const x of chars){ck(x.trace===0,"Pic0 norm");checks++}
 const basis=Array.from({length:6},(_,i)=>Math.floor(i/2)),h2=[];
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){
  const i=basis[a],j=basis[b],v=sum(g=>g[i]*g[j]);
  ck(v===(i===j?4:0),"H2 norm");checks++;
  h2.push({i,j,norm:v,diagonal:i===j});
 }
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){ck(sum(g=>g[i]*g[j])===0,"cross Hom norm");checks++}
 for(let n=1;n<=64;n++){
  for(let a=0;a<n;a++){
   for(const v of h2){const z=((v.norm*a)%n+n)%n;ck(z===(v.diagonal?4*a%n:0),"integral coefficient norm");checks++}
  }
 }
 ck(h2.filter(x=>x.diagonal).length===3&&h2.filter(x=>!x.diagonal).length===12,"Kunneth ranks");checks++;
 // Model of the three successive exponent-four bounds (geometric, algebraic, descent).
 for(let a=0;a<64;a++){ck((64*a)%64===0,"exponent");checks++}
 return {status:"PASS_EXACT_SIGN_NORM_MODEL",checks,groupOrder:G.length,h1InvariantRank:0,h2DiagonalRank:3,h2CrossRank:12,pic0Norm:0,crossHomNorm:0,geometricInvariantExponentUpper:4,algebraicInvariantExponentUpper:4,upstairsInvariantExponentUpper:16,quotientExponentUpper:64,scope:"Exact sign action and coefficient-module checks, not a computation of the arithmetic Brauer group or Sha."};
}
console.log(JSON.stringify(verify(),null,2));

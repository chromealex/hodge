function verifyAR65(){
 const assert=(b,m)=>{if(!b)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 const norm=(a,b,c,D)=>a**3+D*b**3+D*D*c**3-3*D*a*b*c;
 let normChecks=0,minkowskiChecks=0,tameChecks=0,localChecks=0,twistChecks=0;const summaries=[];
 for(const [D,gs,upper] of [[2,[[0,1,0,2]],3],[3,[[-1,1,0,2],[0,1,0,3]],5],[5,[[-3,0,1,-2],[-2,1,0,-3],[0,1,0,5]],8]]){
  assert(64*27*D*D*10000<81*314*314*upper*upper,"Minkowski bound");minkowskiChecks++;
  for(const [a,b,c,n] of gs){assert(norm(a,b,c,D)===n,"principal ideal generator norm");normChecks++}
 }
 for(const D of [2,3,4,5]){
  const m=121;
  const mul=(a,b,M=m)=>{let c=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[(i+j)%3]=mod(c[(i+j)%3]+a[i]*b[j]*(i+j>=3?D:1),M);return c};
  const pow=(a,n,M=m)=>{let b=[1,0,0];while(n){if(n%2)b=mul(a,b,M);a=mul(a,a,M);n=Math.floor(n/2)}return b};
  const u={2:[-1,1,0],3:[-2,0,1],4:[-1,0,61],5:[1,-4,2]}[D];
  if(D===4){assert(norm(-2,0,1,4)===8,"unit norm scaled");}else assert(norm(...u,D)===1,"unit norm");normChecks++;
  const U=pow(u,120);
  assert(U.every((v,i)=>mod(v-(i===0?1:0),11)===0),"unit 120th power");
  const L=U.map((v,i)=>mod((v-(i===0?1:0))/11,11));
  assert(L[0]===0&&L[1]!==0&&L[2]!==0,"unit direction");localChecks++;
  assert(Array.from({length:7},(_,i)=>mod(i**3-D,7)).every(Boolean),"7 inert");localChecks++;
  const roots=Array.from({length:11},(_,i)=>i).filter(i=>mod(i**3-D,11)===0);assert(roots.length===1&&roots[0]!==0,"11 splitting 1+2");localChecks++;
  if(D!==3)for(const r of [1,5]){assert(![1,8].includes(mod(D**r,9)),"3 tame exception");tameChecks++}
  for(const r of [1,2]){
    const twist=r===2?1:2;assert((11*twist)%3!==0&&(r+11*twist)%3!==0&&(11*twist)%3!==(r+11*twist)%3,"trace twist");twistChecks++;
    const invX=pow([0,1,0],119,11),v=pow(invX,r,11);assert(v[0]===0&&(v[1]===0)!==(v[2]===0),"single monomial");
    for(let s=1;s<11;s++){
      const W=[1+11*s*v[0],11*s*v[1],11*s*v[2]],W120=pow(W,120);
      assert(W120.every((x,i)=>mod(x-(i===0?1:0),11)===0),"principal unit");
      const log=W120.map((x,i)=>mod((x-(i===0?1:0))/11,11));
      assert(mod(log[1]*L[2]-log[2]*L[1],11)!==0,"separation");localChecks++;
    }
  }
  summaries.push({D,unitMod121:u,unitPowerMod121:U,unitLog:L,shallowDirectionsExcluded:2});
 }
 return {status:"PASS_EXACT_LOCAL_ARITHMETIC",normChecks,minkowskiChecks,tameChecks,localChecks,twistChecks,summaries};
}
console.log(JSON.stringify(verifyAR65(),null,2));

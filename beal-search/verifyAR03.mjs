function auditAR03(){
 const ck=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
 const lcm=(a,b)=>a/gcd(a,b)*b;
 function inv(a,m){if(m===1)return 0;for(let i=1;i<m;i++)if(mod(i*a,m)===1)return i;throw Error("inverse")}
 function local(es,leg,h){let n=es[leg],others=es.filter((_,i)=>i!==leg),L=lcm(...others),g=gcd(n,L);if(h%g)return null;return L*mod(-(h/g)*inv(L/g,n/g),n/g)}
 function factors(n){let out={};for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++}if(e)out[p]=e}if(n>1)out[n]=1;return out}
 const divs=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
 let residueChecks=0,compatibleResidues=0,incompatibleResidues=0,reductionChecks=0,triples=0,lifts=0,blocked=0,scaleChecks=0,unitChecks=0,kernelChecks=0;
 const esList=[];
 for(let p=3;p<=10;p++)for(let q=3;q<=10;q++)for(let r=3;r<=10;r++){
   let es=[p,q,r],n=lcm(lcm(p,q),r);esList.push(es);
   for(let j=0;j<3;j++)for(let h=1;h<=12;h++){
     let d=local(es,j,h),brute=null;
     for(let e=0;e<n;e++)if(es.every((v,i)=>(e+(i===j?h:0))%v===0)){brute=e;break}
     ck(d===brute,"general CRT residue");residueChecks++;
     if(d===null){incompatibleResidues++;continue}compatibleResidues++;
     for(let p1 of divs(p))for(let q1 of divs(q))for(let r1 of divs(r)){
       let red=[p1,q1,r1],n1=lcm(lcm(p1,q1),r1);
       ck(local(red,j,h)===d%n1,"signature reduction");reductionChecks++;
     }
   }
 }
 for(let z=2;z<=24;z++)for(let x=1;x<=z/2;x++){
  let y=z-x;if(gcd(x,y)!==1)continue;triples++;
  const fs=[x,y,z].map(factors);
  for(let es of esList.filter(es=>es.every(e=>e<=7))){
   let n=lcm(lcm(es[0],es[1]),es[2]),D=1n,ok=true;
   for(let j=0;j<3;j++)for(let [p,h] of Object.entries(fs[j])){
     let d=local(es,j,h);if(d===null){ok=false;continue}D*=BigInt(p)**BigInt(d);
   }
   if(!ok){blocked++;continue}
   let roots=[1n,1n,1n];
   for(let j=0;j<3;j++)for(let [p,h] of Object.entries(fs[j])){
    let d=local(es,j,h);
    for(let i=0;i<3;i++)roots[i]*=BigInt(p)**BigInt((d+(i===j?h:0))/es[i]);
   }
   ck(roots.every((a,i)=>a**BigInt(es[i])===D*BigInt([x,y,z][i])),"exact lifted triple");
   for(let m of [2n,3n]){
    ck(roots.every((a,i)=>(a*m**BigInt(n/es[i]))**BigInt(es[i])===D*m**BigInt(n)*BigInt([x,y,z][i])),"weighted scale");scaleChecks++;
   }
   lifts++;
  }
 }
 // Unit identity classification on the punctured line; exact polynomial coefficients.
 function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
 function poly(i,j){let a=Array(i+1).fill(0n);a[i]=1n;for(let k=0;k<j;k++)a=mul(a,[1n,-1n]);return a}
 const mons=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(let c of [-2n,-1n,1n,2n])mons.push({i,j,c});
 const P=poly(3,3);
 const polys=mons.map(({i,j,c})=>poly(i+3,j+3).map(x=>x*c));
 const matches=[];
 for(let a=0;a<mons.length;a++)for(let b=0;b<mons.length;b++){
  let v=polys[a],w=polys[b];unitChecks++;
  if(!Array.from({length:Math.max(v.length,w.length,P.length)},(_,i)=>(v[i]||0n)+(w[i]||0n)===(P[i]||0n)).every(Boolean))continue;
  const u=mons[a],s=mons[b];
  if(u.i===0&&u.j===0&&s.i===0&&s.j===0)continue;
  const key=[u.i,u.j,String(u.c),s.i,s.j,String(s.c)].join(",");
  matches.push(key);
 }
 const expected=["1,0,1,0,1,1","0,1,1,1,0,1","-1,0,1,-1,1,-1","-1,1,-1,-1,0,1","0,-1,1,1,-1,-1","1,-1,-1,0,-1,1"];
 ck(matches.length===6&&expected.every(k=>matches.includes(k)),"six nonconstant unit pairs");
 for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)for(let i=-12;i<=12;i++)for(let j=-12;j<=12;j++){
  const trivial=i%a===0&&j%b===0&&i*b===j*a;
  const multiple=Array.from({length:25},(_,k)=>k-12).some(k=>i===a*k&&j===b*k);
  ck(trivial===multiple,"kernel lattice");kernelChecks++;
 }
 return {status:"PASS",residueChecks,compatibleResidues,incompatibleResidues,reductionChecks,triples,lifts,blocked,scaleChecks,unitChecks,nonconstantUnitPairs:matches,kernelChecks,scope:"exact generalized CRT, symbolic unit identities, kernel-lattice regressions; no Beal exclusion or descent"};
}
console.log(JSON.stringify(auditAR03(),null,2));

function auditF54(){
 const assert=(a,m)=>{if(!a)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const pow=(a,n,p)=>{let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r};
 const prime=p=>{if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true};
 const F=a=>{let b=pow(a,6,49);assert((b-1)%7===0,"Fermat quotient");return (b-1)/7};
 assert(F(31)===0&&F(2)===2,"characteristic 7");
 for(let a=1;a<49;a++)if(a%7)for(let b=1;b<49;b++)if(b%7)assert(F(a*b)===mod(F(a)+F(b),7),"multiplicativity");
 let rows=[];
 for(let t=1;t<7;t++)for(let k=1;k<7;k++)for(let e=0;e<217;e++)rows.push([t,k,e]);
 const initial=rows.length,steps=[];
 for(let l of [29,43,71,1303,3907,5209]){
  assert(prime(l)&&l!==7&&l!==31,"prime");
  const d=(l-1)%7?1:7,p=(l-1)%31?1:31;
  assert(d===7,"seven character active");
  const c7=x=>pow(x,(l-1)/d,l),c31=x=>pow(x,(l-1)/p,l);
  const K=(a,b,c)=>[a,b,c].join(",");
  const chars=new Set(),witnesses={};
  for(let u=1;u<l-1;u++){let key=K(c31(u),c7(u),c7(u+1));chars.add(key);witnesses[key]=u;}
  let before=rows.length,removed=[],counts=[0,0,0,0];
  const two7=c7(2),seven7=c7(7),thirtyone7=c7(31),two31=c31(2);
  rows=rows.filter(([t,k,e])=>{
   const a=pow(thirtyone7,t,l),c=pow(seven7,k,l)*pow(two7,e,l)%l,cp=pow(two31,mod(-e,p),l),q=a*pow(c,l-2,l)%l,s=pow(c,l-2,l);
   // Cases ell|C, ell|A, ell|B, or all units. Preserve every possible placement.
   const predicates=[a===1,c===1,cp===1&&q===1,chars.has(K(cp,q,s))];
   predicates.forEach((v,i)=>{if(v)counts[i]++});
   if(!predicates.some(Boolean)){removed.push([t,k,e]);return false}
   return true;
  });
  assert(removed.length+rows.length===before,"partition");
  steps.push({l,d,p,before,after:rows.length,zeroE:rows.filter(r=>r[2]===0).length,placementCounts:counts,characterCount:chars.size,characterWitnesses:witnesses,removed});
 }
 assert(rows.length===2521&&rows.filter(r=>r[2]===0).length===12,"certificate count");
 return {status:"PASS",F7:{two:F(2),thirtyone:F(31)},initial,steps,remaining:rows.length,remainingOddC:rows.filter(r=>r[2]===0),remainingProfiles:rows};
}
console.log(JSON.stringify(auditF54(),null,2));

function auditF26(){
 const p=31,mod=(a,l)=>(a%l+l)%l;
 function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
 function prime(l){if(l<2)return false;for(let i=2;i*i<=l;i++)if(l%i===0)return false;return true;}
 function trace(a,b,l){let s=0;for(let x=0;x<l;x++){let v=mod(x*(x-a)*(x+b),l);s+=v===0?0:pow(v,(l-1)/2,l)===1?1:-1;}return -s;}
 function traceDirect(a,b,l){let sq=Array(l).fill(0);for(let y=0;y<l;y++)sq[y*y%l]++;let n=1;for(let x=0;x<l;x++)n+=sq[mod(x*(x-a)*(x+b),l)];return l+1-n;}
 let all=Array.from({length:p},(_,s)=>({s,t:mod(7*(s-4),p)})).filter(x=>x.t!==0);
 let profiles=all,steps=[],directChecks=0,ratioChecks=0,coefficientChecks=0,permutationChecks=0;
 for(const l of [311,373]){
  if(!prime(l)||l%p!==1)throw Error("auxiliary prime");
  const ref=trace(-1,32,l);
  if(traceDirect(-1,32,l)!==ref||[l+1,-l-1].some(t=>mod(t-ref,p)===0))throw Error("forced good");directChecks++;
  const H=[...new Set(Array.from({length:l-1},(_,i)=>pow(i+1,p,l)))].sort((a,b)=>a-b);
  if(H.length!==(l-1)/p||!H.some(a=>pow(a,(l-1)/2,l)===l-1))throw Error("power subgroup size or twist");
  const hs=new Set(H),char=x=>pow(x,(l-1)/p,l);
  const agrees=t=>mod(t-ref,p)===0||mod(-t-ref,p)===0;
  let ratios=[],possible=new Set(),directCosets=new Set(),pairs=[],ratioTable=[];
  for(const u of H){if(u===l-1)continue;const t=trace(u,1,l);
   if(t!==traceDirect(u,1,l))throw Error("ratio trace mismatch");directChecks++;ratioChecks++;
   ratioTable.push({u,trace:t,character:char(u+1),agrees:agrees(t)});
   if(agrees(t)){const ch=char(u+1);possible.add(ch);ratios.push({u,trace:t,character:ch});}
  }
  for(const a of H)for(const b of H){
   const c=mod(a+b,l);if(!c)continue;
   const t=traceDirect(a,b,l);directChecks++;
   const triple=[a,b,mod(-c,l)];
   let match=false;
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(const sign of [1,-1]){
    const tp=traceDirect(sign*triple[i],sign*triple[j],l);directChecks++;permutationChecks++;
    if(tp!==t&&tp!==-t)throw Error("permutation twist");
    if(mod(tp-ref,p)===0)match=true;
   }
   if(match&&!agrees(t))throw Error("sign or trace consistency");
   if(match){directCosets.add(char(c));pairs.push({a,b,c,trace:t});}
  }
  if(JSON.stringify([...possible].sort((a,b)=>a-b))!==JSON.stringify([...directCosets].sort((a,b)=>a-b)))throw Error("coset mismatch");
  let admissible=[];
  for(const {s,t} of all){
   const D=mod(pow(2,s,l)*pow(31,t,l),l);
   const v=possible.has(char(D));
   const w=pairs.some(x=>hs.has(mod(x.c*pow(D,l-2,l),l)));
   if(v!==w)throw Error("coefficient test mismatch");coefficientChecks++;
   if(v)admissible.push({s,t,character:char(D)});
  }
  const old=profiles;profiles=profiles.filter(x=>admissible.some(y=>x.s===y.s&&x.t===y.t));
  steps.push({l,referenceTrace:ref,multiplicativeResidues:[mod(l+1,p),mod(-l-1,p)],powerSubgroup:H,ratioTable,ratios,possibleCharacters:[...possible],admissible,removed:old.filter(x=>!profiles.includes(x)),remaining:profiles,directPairs:pairs.length});
 }
 if(steps[0].remaining.length!==1||steps[0].remaining[0].s!==24||steps[0].remaining[0].t!==16||profiles.length)throw Error("exclusion not reproduced");
 return {status:"PASS",initialProfiles:all.length,steps,remaining:profiles,directChecks,ratioChecks,coefficientChecks,permutationChecks};
}
console.log(JSON.stringify(auditF26(),null,2));

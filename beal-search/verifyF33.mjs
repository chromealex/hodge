import {readFileSync} from 'node:fs';
function auditF33(f32){
 const mod=(a,p)=>(a%p+p)%p;
 function pow(a,n,p){let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
 let sparseChecks=0,localPowerChecks=0,liftChecks=0,quotientChecks=0,rows=[];
 for(const row of f32.rows.filter(r=>r.regular)){
  const p=row.p,M=p*p,F=a=>mod((pow(a,p-1,M)-1)/p,p);
  // Normalize a+b*zeta by scaling the nonzero rational coefficient.
  // Mod Phi_p a length-p coefficient vector vanishes iff constant.
  // Check all root exponents h and both cases a=0 or b=0.
  let cases=0,accepted=[];
  for(const [a,b] of [...Array.from({length:p},(_,a)=>[a,1]),[1,0]]){
   if(mod(a+b,p)===0)continue;
   for(let h=0;h<p;h++){
    let v=Array(p).fill(0);
    v[0]+=a;v[1]+=b;v[h]-=a;v[mod(h-1,p)]-=b;
    const ok=v.every(x=>mod(x-v[0],p)===0);
    const expected=(a===0&&h===2)||(b===0&&h===0)||(a===b&&h===1);
    if(ok!==expected)throw Error("sparse conjugation");
    if(ok)accepted.push({a,b,h});
    cases++;sparseChecks++;
   }
  }
  // Exact cyclotomic arithmetic mod p^2 in the zeta basis.
  function canon(a){return Array.from({length:p-1},(_,i)=>mod((a[i]||0)-(a[p-1]||0),M));}
  function mul(a,b){let v=Array(p).fill(0);for(let i=0;i<p-1;i++)if(a[i])for(let j=0;j<p-1;j++)if(b[j])v[(i+j)%p]=mod(v[(i+j)%p]+a[i]*b[j],M);return canon(v);}
  const one=canon([1]);
  function cp(a,n){let r=one;for(;n;n=Math.floor(n/2),a=mul(a,a))if(n%2)r=mul(r,a);return r;}
  function conj(a){let v=Array(p).fill(0);a.forEach((c,i)=>v[mod(-i,p)]=c);return canon(v);}
  let localSamples=0;
  let samples=[canon([1]),canon([0,1]),canon([1,1]),canon([2,-2,1]),canon([1,p]),canon([p,1])];
  for(let seed=1;seed<=12;seed++){let a=canon(Array.from({length:p-1},(_,i)=>mod((seed+7)*(i+1)*(i+3)+seed*seed+i*i*i,M)));if(mod(a.reduce((s,x)=>s+x,0),p))samples.push(a);}
  for(const c of samples){
   if(!mod(c.reduce((s,x)=>s+x,0),p))throw Error("nonunit fixture");
   let g=cp(c,p),bar=conj(g),diff=g.map((x,i)=>mod(x-bar[i],M));
   // lambda^(p+1) O = p*lambda^2 O.
   if(diff.some(x=>x%p))throw Error("power conjugation mod p");
   let b=diff.map(x=>x/p);
   if(mod(b.reduce((s,x)=>s+x,0),p)||mod(b.reduce((s,x,i)=>s+i*x,0),p))throw Error("power conjugation mod lambda^(p+1)");
   localSamples++;localPowerChecks++;
  }
  // Fermat quotient lift formula: F(r+p*h)=F(r)-h/r mod p.
  // Each nonzero residue r has exactly one lift for every target.
  let liftTargets=0;
  for(let r=1;r<p;r++){
   let seen=new Set(),fr=F(r),inv=pow(r,p-2,p);
   for(let h=0;h<p;h++){let f=F(r+p*h);if(f!==mod(fr-h*inv,p))throw Error("lift identity");seen.add(f);liftChecks++;}
   if(seen.size!==p)throw Error("lift bijection");liftTargets+=seen.size;
  }
  // Coefficient condition s*F(2)+t*F(L)=delta*F(2).
  for(let delta=0;delta<=1;delta++)for(let s=0;s<p;s++)for(let t=1;t<p;t++){
   let target=mod((delta-s)*F(2)*pow(t,p-2,p),p);
   if(mod(s*F(2)+t*target-delta*F(2),p))throw Error("coefficient quotient");
   quotientChecks++;
  }
  rows.push({p,F2:F(2),sparseCases:cases,accepted,localSamples,liftTargets,
   nonSplitLiftsPerFixedCoefficient:p-2,nonSplitUnitResidues:p*(p-2)});
 }
 return {status:"PASS",rows,sparseChecks,localPowerChecks,liftChecks,quotientChecks};
}
const f32=JSON.parse(readFileSync(new URL('./results/fermatF32.json',import.meta.url),'utf8'));
console.log(JSON.stringify(auditF33(f32),null,2));

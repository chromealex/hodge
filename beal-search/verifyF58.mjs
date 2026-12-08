function auditF58(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 function pow(a,n,m){let x=1n;a=mod(a,m);while(n){if(n%2n)x=x*a%m;a=a*a%m;n/=2n}return x}
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function val(a,p){assert(a!==0n,"zero valuation");let v=0;while(a%p===0n){a/=p;v++}return v}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
 const primes=[3,5,7,11,13,17,19,23,29,31],results=[];
 let unitTests=0,localSplitFixtures=0,carryTests=0,discriminantTests=0;
 for(const q of primes){
  const Q=BigInt(q),M=Q*Q;
  const powers=new Set();
  for(let x=1n;x<M;x++)if(x%Q)powers.add(String(pow(x,Q,M)));
  assert(powers.size===q-1,"unit power count");
  for(let D=1n;D<M;D++)if(D%Q){const split=pow(D,Q-1n,M)===1n;assert(split===powers.has(String(D)),"q-adic unit criterion");if(!split)assert(val(D**Q-D,Q)===1,"Eisenstein constant");unitTests++;}
  // All exponent patterns at a ramified prime: exact integral basis index and multiplication carry.
  for(let e=1;e<q;e++){
   const h=Array.from({length:q},(_,i)=>Math.floor(e*i/q));
   assert(h.reduce((a,b)=>a+b,0)===(q-1)*(e-1)/2,"index formula");
   const residues=h.map((_,i)=>e*i%q);
   assert(new Set(residues).size===q,"valuation classes");
   assert((q-1)*e-2*h.reduce((a,b)=>a+b,0)===q-1,"discriminant exponent");
   discriminantTests++;
   for(let i=0;i<q;i++)for(let j=0;j<q;j++){
    const a=(i+j)%q;
    assert(e*Math.floor((i+j)/q)+h[a]-h[i]-h[j]===Math.floor((residues[i]+residues[j])/q),"multiplication carry");carryTests++;
   }
  }
  // Recover a q-adic root by exact digit lifting, independently of the valuation formula.
  for(const p of primes)if(p!==q)for(const h of [1,2]){
   const n=p*h,base=2n+Q,z=3n%Q===0n?2n:3n;
   const D=base**Q+Q**BigInt(n+1),b=-base*z+Q**BigInt(n-1);
   const A=b**Q+D*z**Q;
   assert(A!==0n&&val(A,Q)===n&&gcd(b,z)===1n,"fixture");
   let root=mod(D,Q);assert(pow(root,Q,M)===mod(D,M),"initial lift");
   for(let k=2;k<=n+1;k++){
    const step=Q**BigInt(k-1),next=Q**BigInt(k+1);
    let list=[];for(let d=0n;d<Q;d++){const t=root+d*step;if(pow(t,Q,next)===mod(D,next))list.push(t)}
    assert(list.length===1,"unique digit");root=list[0];
   }
   assert(val(b+root*z,Q)===n-1,"linear prime valuation");
   assert(n-val(b+root*z,Q)===1,"cyclotomic norm valuation");
   localSplitFixtures++;
  }
  results.push({q,unitResidues:q*(q-1),qPowerUnitResidues:powers.size,integralBasisPatterns:q-1});
 }
 // Genuine primitive norm equation with exceptional q-valuation; not a Beal solution.
 const D=242n;assert(1n+D===3n**5n&&pow(D,2n,9n)===1n,"example");
 let finiteLocalFixtures=0;
 const ps=[2,3,5,7,11,13];
 function crt(a,m,b,n){assert(gcd(m,n)===1n,"crt coprime");let x=a;while(mod(x,n)!==mod(b,n))x+=m;return mod(x,m*n)}
 for(const [p,q,r] of [[3,5,7],[5,7,11],[7,3,5],[11,13,3],[13,31,17]]){
  const P=BigInt(p),Q=BigInt(q),R=BigInt(r);
  for(const d0 of [2,6,14,98,242,2310]){
   let DD=BigInt(d0),remaining=DD,fs=new Map();
   for(let l=2;l<=d0;l++)if(prime(l)){let e=0;while(remaining%BigInt(l)===0n){remaining/=BigInt(l);e++}if(e)fs.set(l,e);}
   assert(remaining===1n,"factor");if([...fs.values()].some(e=>e>=q))continue;
   let z=1n,c=1n,M=1n;
   for(const l of new Set([...ps,...fs.keys()])){
    const L=BigInt(l),d=fs.get(l)||0,precision=ps.includes(l)?(l===p?4:2):0;
    let v=precision;while((d+q*v)%r)v++;
    z*=L**BigInt(v);c*=L**BigInt((d+q*v)/r);
    if(precision)M*=L**BigInt(precision);
   }
   const w=17n===P&&fs.has(17)?19n:37n,b=w**P;
   assert(gcd(b,DD*z)===1n&&DD*z**Q===c**R,"global perfect-power shape");
   let a=mod(w**Q,M),m=M;
   for(const l of new Set([...fs.keys(),Number(w)]))if(m%BigInt(l)!==0n){a=crt(a,m,1n,BigInt(l));m*=BigInt(l);}
   a+=m;
   assert(gcd(a,b)===1n&&gcd(a,c)===1n&&gcd(b,c)===1n,"primitive bases");
   assert(mod(a**P-b**Q-c**R,M)===0n,"finite residue lift");
   for(const l of ps){const L=BigInt(l);assert(z%L===0n&&gcd(b,L)===1n,"unit b");assert(val(z,L)>2*(l===p?1:0),"Hensel threshold");}
   finiteLocalFixtures++;
  }
 }
 return {status:"PASS",unitTests,localSplitFixtures,integralBasisPatterns:discriminantTests,carryTests,finiteLocalFixtures,example:{p:5,q:3,D:242,b:1,z:1,a:3,linearValuation:4,cyclotomicValuation:1},results};
}
console.log(JSON.stringify(auditF58(),null,2));

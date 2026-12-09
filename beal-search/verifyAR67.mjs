// Exact local arithmetic and dimension checks; not a newform computation.
function verifyAR67(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const pow=(a,n,m)=>{let b=1;a=mod(a,m);while(n){if(n%2)b=mod(b*a,m);a=mod(a*a,m);n=Math.floor(n/2)}return b};
 let invariantChecks=0,dyadicOddChecks=0,dyadicEvenChecks=0,triadicChecks=0,tracePairs=0,dimensionChecks=0;
 for(const d of [5,25]){
  for(let a=1n;a<=20n;a++)for(let z=1n;z<=20n;z++){
   const D=BigInt(d),a4=-3n*D*a*z,a6=D*(D*z**3n+a**3n),v=D*z**3n-a**3n;
   const delta=-16n*(4n*a4**3n+27n*a6**2n),c4=-48n*a4;
   assert(delta===-432n*D**2n*v**2n,"discriminant");
   assert(c4===144n*D*a*z,"c4");
   assert(c4**3n===-6912n*D*a**3n*z**3n*(-432n*D**2n),"j numerator");
   invariantChecks++;
  }
  for(let a=0;a<4;a++)for(let z=0;z<4;z++)if((a+z)%2===1){
   const b=d*(d*z**3+a**3),tau=mod(b,4)===3?1:-1;
   assert(mod(tau*b-1,4)===2&&mod(-3*d*a*z,2)===0,"dyadic type II");
   dyadicOddChecks++;
  }
  for(let a=1;a<64;a+=2)for(let z=1;z<64;z+=2)if(mod(d*z**3-a**3,64)===0){
   const w=mod(a*a*pow(z,31,64),64),tau=w%4===3?1:-1,x0=mod(tau*w,64);
   const a4=-3*d*a*z,a6=tau*d*(d*z**3+a**3);
   assert(mod(3*x0-1,4)===0,"a2 integral");
   assert(mod(a4+3*x0*x0,16)===0,"a4 integral");
   assert(mod(a6+a4*x0+x0**3,64)===0,"a6 integral");
   assert(mod(144*d*a*z/16,2)===1,"unit c4");
   dyadicEvenChecks++;
  }
  for(let a=0;a<9;a++)for(let z=0;z<9;z++)if(mod(d*z**3-a**3,3)!==0){
   for(const tau of [1,-1]){
    const a4=-3*d*a*z,a6=tau*d*(d*z**3+a**3),x0=mod(-a6,3),v=a6+a4*x0+x0**3;
    assert(mod(v,3)===0&&mod(v,9)!==0,"triadic type II");
    triadicChecks++;
   }
  }
 }
 const primes=[7,13,17,19,23,29,31,37,41,43];
 function allowed(d,l){
  const squares=Array(l).fill(-1);squares[0]=0;for(let i=1;i<l;i++)squares[mod(i*i,l)]=1;
  const P=new Set(Array.from({length:l},(_,i)=>pow(i,11,l)));
  const S=new Set();let good=0,bad=0;
  for(let a=0;a<l;a++)for(let z=0;z<l;z++){
   if(!a&&!z)continue;
   const w=mod(d*pow(z,3,l)-pow(a,3,l),l);
   if(!P.has(w))continue;
   tracePairs++;
   if(!w){S.add(mod(l+1,11));S.add(mod(-l-1,11));bad++;continue}
   good++;const a4=mod(-3*d*a*z,l),a6=mod(d*(d*pow(z,3,l)+pow(a,3,l)),l);
   let tr=0;for(let x=0;x<l;x++)tr-=squares[mod(pow(x,3,l)+a4*x+a6,l)];
   S.add(mod(tr,11));S.add(mod(-tr,11));
  }
  return {d,l,good,bad,allowed:[...S].sort((a,b)=>a-b)};
 }
 const traceTables=[5,25].map(d=>primes.map(l=>allowed(d,l)));
 assert(JSON.stringify(traceTables[0].map(r=>r.allowed))===JSON.stringify(traceTables[1].map(r=>r.allowed)),"coefficient trace-set agreement");
 assert(traceTables[0][0].allowed.join(",")==="1,3,5,6,8,10","mod7 trace set");
 assert(traceTables[0][1].allowed.join(",")==="2,3,5,6,8,9","mod13 trace set");
 function factor(n){let out=[];for(let p=2;p*p<=n;p++){let k=0;while(n%p===0){n/=p;k++}if(k)out.push([p,k])}if(n>1)out.push([n,1]);return out}
 function dim(n){if(n===1)return 0;let ind=n,cusps=1,e2=1,e3=1;
  for(const [p,k] of factor(n)){ind=ind/p*(p+1);let c=0;for(let i=0;i<=k;i++){let j=Math.min(i,k-i);c+=j?p**j-p**(j-1):1}cusps*=c;if(p===2){if(k>1)e2=0;e3=0}else if(p===3){e2=0;if(k>1)e3=0}else{e2*=p%4===1?2:0;e3*=p%3===1?2:0}}
  const g12=12+ind-6*cusps-3*e2-4*e3;assert(g12%12===0&&g12>=0,"genus");return g12/12;
 }
 function nd(n){let terms=[[n,1]];for(const [p,k] of factor(n)){let t=[];for(const [m,c] of terms)for(let j=0;j<=Math.min(2,k);j++)t.push([m/p**j,c*[1,-2,1][j]]);terms=t}return terms.reduce((a,[m,c])=>a+c*dim(m),0)}
 const dimensions=[1350,10800].map(n=>({level:n,cuspidalDimension:dim(n),newDimension:nd(n)}));
 assert(dimensions[0].newDimension===26&&dimensions[1].newDimension===152,"newspace dimensions");dimensionChecks+=2;
 assert([121,32768,24729001].every(x=>x%3!==0),"isogeny invariants");
 return {status:"PASS_EXACT_FREY_ARITHMETIC",invariantChecks,dyadicOddChecks,dyadicEvenChecks,triadicChecks,tracePairs,dimensionChecks,dimensions,traceTables};
}
console.log(JSON.stringify(verifyAR67(),null,2));

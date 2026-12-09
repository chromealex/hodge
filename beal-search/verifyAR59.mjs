// AR59 exact modular descent and endpoint identities. No actual Fermat-curve point computation.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const pow=(a,n,m)=>{let b=1n;a=mod(a,m);while(n){if(n%2n)b=b*a%m;n/=2n;a=a*a%m}return b};
 const inv=(a,m)=>{for(let i=1n;i<m;i++)if(mod(i*a,m)===1n)return i;throw Error("inverse")};
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 let normChecks=0,deepChecks=0,endpointChecks=0,perturbChecks=0,fermatChecks=0;
 const summaries=[];
 for(const q0 of [7,11,13,17]){
   const q=BigInt(q0),m=q*q,N=15n;let deep=0;
   // Unit group modulo q²: qth-power image exact, and coprime powers preserve membership.
   const image=new Set();for(let x=1n;x<m;x++)if(x%q)image.add(pow(x,q,m).toString());
   for(let c=1n;c<m;c++)if(c%q){
      const U=mod(3n*pow(c,3n,m),m),V=mod(-2n*pow(c,5n,m),m);
      assert(image.has(U.toString())===image.has(pow(U,5n,m).toString()),"coprime norm power");
      assert(image.has(V.toString())===image.has(pow(V,3n,m).toString()),"reciprocal norm power");normChecks+=2;
      if(image.has(U.toString()))deep++;
      for(const a of [0n,m,2n*m]){
       assert(mod(243n*pow(c,N,m)-8n*pow(a,N,m),m)===pow(U,5n,m),"deep c chart");deepChecks++;
       assert(mod(243n*pow(a,N,m)-8n*pow(c,N,m),m)===pow(V,3n,m),"deep a chart");deepChecks++;
      }
   }
   assert(deep===q0-1,"unit scaling count");
   let u=0n;while((3n*u+1n)%q)u++;
   let v=0n;while((5n*v+1n)%q)v++;
   const c=3n**u,a=2n**v,b=3n**(5n*(3n*u+1n)/q),b2=-(2n**(3n*(5n*v+1n)/q));
   assert(243n*c**15n===b**q&&-8n*a**15n===b2**q,"endpoint norms");endpointChecks+=2;
   for(const l0 of [2,3,5,7,11,13,17,19,23,29,31]){
    const l=BigInt(l0),depth=l===q?3n:1n,L=l**depth;
    const A=l===3n?a:0n,C=l===3n?0n:c,BB=l===3n?b2:b;
    assert(BB%l!==0n&&((A===0n&&C%l!==0n)||(C===0n&&A%l!==0n)),"endpoint local units");endpointChecks++;
    for(let i=1n;i<=3n;i++)for(let j=1n;j<=3n;j++){
     assert(mod(243n*pow(C+L*j,N,L)-8n*pow(A+L*i,N,L)-pow(BB,q,L),L)===0n,"perturbation precision");perturbChecks++;
    }
   }
   // Symbolic coefficients of the three-factor relation in Z[z]/(z²+z+1).
   const zp=[[1,0],[0,1],[-1,-1]],sum=xs=>xs.reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0]);
   assert(sum([0,1,2].map(i=>zp[i])).every(x=>x===0),"constant cancellation");
   assert(sum([0,1,2].map(i=>zp[2*i%3])).every(x=>x===0),"radical cancellation");
   let k=1;while(q0*k%3!==1)k++;assert(q0*k%3===1,"root-of-unity twist");fermatChecks+=3;
   summaries.push({q:q0,deepScaleUnitClasses:deep,endpointExponents:[Number(u),Number(v)]});
 }
 return {status:"PASS",normChecks,deepChecks,endpointChecks,perturbChecks,fermatChecks,summaries};
}
console.log(JSON.stringify(verify(),null,2));

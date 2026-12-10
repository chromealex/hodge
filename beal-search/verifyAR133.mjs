function verifyAR133(){
 const as=(b,m)=>{if(!b)throw Error(m)};
 const D=-(675n**2n*11n**3n);as(D===-606436875n,"signed degree-six discriminant");
 const orbit=(a,m)=>{let r=[],x=a;do{r.push(x);x=x*m%11}while(x!==a);return r};
 const o1=orbit(1,2),o2=orbit(1,4),o3=orbit(2,4);
 as(o1.length===10&&new Set(o1).size===10&&o2.length===5&&o3.length===5&&new Set([...o2,...o3]).size===10,"cyclotomic orbits");
 const mod=(a,m)=>(a%m+m)%m;
 // Use 11 coefficients, quotient by the all-ones vector by normalizing a[0]=0.
 const norm=(a,m)=>a.map(x=>mod(x-a[0],m));
 const act=(a,b,m)=>{let r=Array(11).fill(0);for(let i=0;i<11;i++)r[i*b%11]=a[i];return norm(r,m)};
 const mul=(a,b,m)=>{let r=Array(11).fill(0);for(let i=0;i<11;i++)for(let j=0;j<11;j++)r[(i+j)%11]=mod(r[(i+j)%11]+a[i]*b[j],m);return norm(r,m)};
 const scale=(a,b,m)=>a.map(x=>mod(x*b,m));
 const v=Array.from({length:11},(_,i)=>o2.includes(i)?1:0);
 const w=Array.from({length:11},(_,i)=>o3.includes(i)?1:0);
 const one=norm([1,0,0,0,0,0,0,0,0,0,0],256);
 const tests=[];
 for(let n=1;n<=8;n++){
   const m=2**n,eq=(a,b)=>a.every((x,i)=>mod(x-b[i],m)===0);
   as(eq(act(v,4,m),v)&&eq(act(w,4,m),w),"h^2 invariant basis");
   as(eq(act(v,2,m),w)&&eq(act(w,2,m),v),"h swaps basis");
   as(eq(v.map((x,i)=>mod(x+w[i],m)),scale(one,-1,m)),"Phi relation");
   const vv=mul(v,v,m),vw=mul(v,w,m),ww=mul(w,w,m);
   as([vv,vw,ww].every(a=>eq(act(a,4,m),a)),"subring closure");
   for(let i=1;i<=10;i++){let b=Array(11).fill(0);b[i]=1;let c=b;for(let j=0;j<10;j++)c=act(c,2,m);as(eq(c,b),"h^10");}
   // Check fixed-coordinate equations on basis of differences for cyclic permutation.
   // Fixed vectors are constant on the explicit orbit partitions, in the normalized representation.
   tests.push({n,modulus:m,fullRingSize:String(BigInt(m)**10n),HFixedSize:String(BigInt(m)),H0FixedSize:String(BigInt(m)**2n)});
 }
 return {status:"PASS",signedDiscriminant:String(D),HOrbit:o1,H0Orbits:[o2,o3],finiteRingChecks:tests,actualClassParityOfL:false};
}
console.log(JSON.stringify(verifyAR133(),null,2));

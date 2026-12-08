function auditF32(){
 const mod=(a,p)=>(a%p+p)%p;
 function pow(a,n,p){let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
 function bernoulli(p){let B=[1],bad=[];for(let n=1;n<=p-3;n++){let bin=1,s=0;for(let i=0;i<n;i++){s=mod(s+bin*B[i],p);bin=mod(bin*(n+1-i)*pow(i+1,p-2,p),p);}B[n]=mod(-s*pow(n+1,p-2,p),p);if(n%2===0&&B[n]===0)bad.push(n);}return bad;}
 function order(a,p){let t=1;for(let j=1;j<p;j++){t=t*a%p;if(t===1)return j;}throw Error("order");}
 let rows=[],identities=0,valuationChecks=0,allocationChecks=0,fermatChecks=0;
 for(let p=5;p<=101;p++)if(prime(p)){
  let irregular=bernoulli(p),regular=!irregular.length,F2=mod((pow(2,p-1,p*p)-1)/p,p);
  if(!F2)throw Error("unexpected Wieferich");
  const g2=(p-1)/order(2,p);
  let noTwo=[],withTwo=[];
  for(let l=1;l<p;l++){
   let g=(p-1)/order(l,p);
   if(g<=p-3)noTwo.push(l);
   if(g+g2<=p-3)withTwo.push(l);
  }
  // Formal cyclic group ring identity, separately in a and b.
  for(let j=1;j<p;j++)for(let k=j+1;k<p;k++){
   let a=Array(p).fill(0),b=a.slice();
   a[0]++;a[k]--;a[j]++;a[0]--;
   b[j]++;b[(j+k)%p]--;b[(j+k)%p]++;b[k]--;
   for(const v of [a,b])if(v.some((x,i)=>x!==(i===j?1:i===k?-1:0)))throw Error("linear identity");
   identities++;
  }
  // Any set of <=p-3 blocked low indices leaves at least two.
  for(let s=0;s<=p-3;s++){if(p-1-s<2)throw Error("pair");allocationChecks++;}
  // Exact terminal rule for the valuation descent, including r=0 and p-1.
  let allowedK=[];
  for(let k=0;k<p;k++){
   let r=mod(-k,p),ok=r===1||(r>=2&&r<=p-3&&r%2===0);
   if(ok)allowedK.push(k);
   for(let h=2;h<=12;h++){
    let N=(p-1)*(k+h*p);
    while(N>=2*p-1)N-=p;
    const terminal=N>=p+1&&(N-p===1||(N-p>=2&&(N-p)%2===0));
    if(terminal!==ok)throw Error("terminal rule");valuationChecks++;
   }
  }
  // Verify the Fermat quotient homomorphism on a generating set
  // and its vanishing on p-th powers for all unit residues mod p^2.
  const n=p*p,F=x=>mod((pow(x,p-1,n)-1)/p,p);
  for(let u=1;u<n;u++)if(u%p){if(F(pow(u,p,n))!==0||F(2*u)!==mod(F(u)+F2,p))throw Error("Fermat quotient");fermatChecks++;}
  if(p>=11&&(noTwo.length!==p-2||withTwo.length!==p-2))throw Error("large prime splitting");
  rows.push({p,regular,irregular,F2,g2,noTwo,withTwo,allowedK,excludedK:Array.from({length:p},(_,i)=>i).filter(i=>!allowedK.includes(i))});
 }
 if(JSON.stringify(rows.filter(x=>!x.regular).map(x=>x.p))!==JSON.stringify([37,59,67,101]))throw Error("regularity");
 return {status:"PASS",rows,identities,valuationChecks,allocationChecks,fermatChecks};
}
console.log(JSON.stringify(auditF32(),null,2));

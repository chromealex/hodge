function auditF34(){
 const mod=(a,p)=>(a%p+p)%p;
 function pow(a,n,p){let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
 function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
 let rows=[],polynomialChecks=0,liftChecks=0,coefficientChecks=0,splitChecks=0;
 for(let p=5;p<=101;p++)if(prime(p)){
  const M=p*p,F=a=>mod((pow(a,p-1,M)-1)/p,p);
  const C=u=>mod((mod(pow(u,p,M)+pow(1-u,p,M)-1,M))/p,p);
  const coeff=Array.from({length:p-1},(_,i)=>mod(-pow(i+1,p-2,p),p));
  const values=Array.from({length:p},(_,u)=>C(u)),image=[...new Set(values.slice(2))].sort((a,b)=>a-b);
  for(let u=0;u<p;u++){
   const direct=mod(coeff.reduce((s,c,i)=>mod(s+c*pow(u,i+1,p),p),0),p);
   if(direct!==values[u]||C(1-u)!==values[u])throw Error("polynomial symmetry");
   if(u&&C(pow(u,p-2,p))!==mod(-C(u)*pow(u,p-2,p),p))throw Error("reciprocal");
   polynomialChecks++;
   for(let h=0;h<p;h++){if(C(u+p*h)!==values[u])throw Error("lift");liftChecks++;}
  }
  for(let s=0;s<p;s++)for(let t=1;t<p;t++){
   const target=new Set(image.map(c=>mod((s*F(2)+c)*pow(t,p-2,p),p)));
   let accepted=0;
   for(let h=0;h<p;h++){
    let pass=image.some(c=>mod(t*F(1+p*h)+s*F(2)+c,p)===0);
    if(pass!==target.has(h))throw Error("coefficient lift");
    if(pass)accepted++;
    coefficientChecks++;
   }
   if(accepted!==image.length)throw Error("lift count");
  }
  const roots=Array.from({length:p-2},(_,i)=>i+2).filter(u=>C(u)===0);
  for(let x=1;x<=20;x++)for(let y=1;y<=20;y++){
   if(gcd(x,y)!==1||(x+y)%p===0)continue;
   for(let l=2;l<=101;l++)if(prime(l)&&l!==p){
    let Q=0;for(let i=0;i<p;i++)Q=mod(Q+(i%2?-1:1)*pow(x,p-1-i,l)*pow(y,i,l),l);
    if(Q===0&&(l%p!==1||mod(x+y,l)===0))throw Error("splitting");
    splitChecks++;
   }
  }
  rows.push({p,F2:F(2),image,imageSize:image.length,roots,zeroExcluded:roots.length===0,allowedFraction:image.length/p});
 }
 return {status:"PASS",rows,polynomialChecks,liftChecks,coefficientChecks,splitChecks};
}
console.log(JSON.stringify(auditF34(),null,2));

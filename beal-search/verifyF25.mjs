function auditF25(){
 const p=31,n=p*p;
 const mod=(a,m=p)=>(a%m+m)%m;
 function pow(a,e,m){let r=1;a=mod(a,m);for(;e;e=Math.floor(e/2),a=mod(a*a,m))if(e%2)r=mod(r*a,m);return r;}
 function F(a){if(a%p===0)throw Error("nonunit");return mod((pow(a,p-1,n)-1)/p);}
 const units=Array.from({length:n-1},(_,i)=>i+1).filter(u=>u%p);
 let homChecks=0,powerChecks=0;
 for(const u of units){if(F(pow(u,p,n)))throw Error("31st power");powerChecks++;
  for(const v of units){if(F(u*v)!==mod(F(u)+F(v)))throw Error("hom");homChecks++;}
 }
 const A=[...new Set(units.map(u=>pow(u,p,n)))];
 if(A.length!==30||A.some(u=>F(u)))throw Error("Teichmuller");
 const q2=F(2),inv=(u,m=n)=>pow(u,m===n?929:29,m);
 function qUnit(a,b,c,leg,U){let S=mod(a*a+a*b+b*b,n);
  let normalized=[a,b,c].map((x,i)=>i===leg?U:mod(x,n));
  let num=normalized.reduce((x,y)=>mod(x*y,n),1);
  return mod(num*num*inv(mod(256*pow(S,3,n),n)),n);
 }
 const referenceUnit=qUnit(-1,32,31,2,1);
 if(q2!==6||F(referenceUnit)!==15||referenceUnit!==593||F(referenceUnit)!==mod(-13*q2))throw Error("reference unit");
 // Any signed triple with divisible term 31^k U, k>=2:
 // mod 31^2 the divisible term vanishes. All 930 possible U
 // and all 30 possible 31st-power units A are covered on each leg.
 let modelChecks=0;
 for(const U of units)for(const a of A)for(let leg=0;leg<3;leg++){
  const t=n*U; // representative of 31^k U for k>=2, only unit and residue matter
  let s=leg===0?[t,a,t+a]:leg===1?[a,t,a+t]:[a,t-a,t];
  const q=qUnit(...s,leg,U);
  if(q!==mod(pow(U,2,n)*inv(pow(a,2,n))*inv(256),n))throw Error("unit identity");
  if(F(q)!==mod(2*F(U)-8*q2))throw Error("Kummer coordinate");modelChecks++;
 }
 const allowed=[],oddDivisible=[],evenDivisible=[];
 for(let e=0;e<p;e++)for(let k=1;k<p;k++){
  const eT=e; // even leg is the 31-divisible leg
  if(mod((2*eT-8)*q2-k*F(referenceUnit))===0)evenDivisible.push({e,k,type:pow(mod(e-4),15,p)===1?"symplectic":"antisymplectic"});
  if(e===0&&mod(-8*q2-k*F(referenceUnit))===0)oddDivisible.push({e,k,type:pow(mod(e-4),15,p)===1?"symplectic":"antisymplectic"});
  if(e!==4&&k===mod(7*(e-4)))allowed.push({e,k});
 }
 if(evenDivisible.length!==30||oddDivisible.length!==1||oddDivisible[0].k!==3||oddDivisible[0].type!=="antisymplectic")throw Error("profiles");
 if(evenDivisible.some(({e,k})=>k!==mod(7*(e-4))||pow(k,15,p)!==pow(mod(e-4),15,p)))throw Error("symplectic consistency");
 const degree=p*(p*p-1)/2,cusps=(p*p-1)/2,genus=1+degree/12-cusps/2;
 if(genus!==1001)throw Error("genus");
 return {status:"PASS",p,unitCount:units.length,homChecks,powerChecks,modelChecks,referenceUnit,q2,referenceFermatQuotient:F(referenceUnit),oddDivisible,evenDivisible,allowed,modularCurve:{degree,cusps,genus}};
}
console.log(JSON.stringify(auditF25(),null,2));

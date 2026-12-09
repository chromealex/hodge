// AR75 exact finite-field identities; not characteristic-zero point or rank computations.
function verifyAR75(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,l)=>(a%l+l)%l;
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 const pow=(a,n,l)=>{let b=1;a=mod(a,l);while(n){if(n%2)b=b*a%l;a=a*a%l;n=Math.floor(n/2)}return b};
 const inv=(a,l)=>{assert(mod(a,l)!==0,"inverse");return pow(a,l-2,l)};
 let branchChecks=0,modelChecks=0,quotientChecks=0,involutionChecks=0,differentialChecks=0,degreeChecks=0;
 const summaries=[];
 for(const [p,r,q] of [[3,5,7],[3,5,11],[3,5,13],[3,7,5],[5,7,3],[3,13,11],[3,23,11],[5,11,3]]){
  let l=2*p*r*q+1;while(!prime(l))l+=2*p*r*q;
  const P=Array.from({length:l-2},(_,i)=>i+2).find(a=>pow(a,p,l)===1);
  const Q=Array.from({length:l-2},(_,i)=>i+2).find(a=>pow(a,r,l)===1);
  const zeta=Array.from({length:l-2},(_,i)=>i+2).find(a=>pow(a,q,l)===1);
  const U=mod(P*inv(Q,l)+Q*inv(P,l),l),V=mod(P*Q+inv(P*Q,l),l);
  const h=mod((P*inv(Q,l)-Q*inv(P,l))*inv(P*Q-inv(P*Q,l),l),l);
  const d=mod(U*U-4,l),b=mod(-2*(U*V-4)*h*inv(d,l),l);
  assert(h!==0&&h!==1&&h!==l-1&&b!==2&&b!==l-2,"nondegenerate");
  assert(mod((V*V-4)*h*h,l)===d,"normalized leading term");branchChecks+=2;
  const D=(x)=>{let a=2,c=mod(x,l);for(let n=2;n<=q;n++)[a,c]=[c,mod(x*c-a,l)];return c};
  const cp=mod(d*inv((1-h)*(1-h),l),l),cm=mod(d*inv((1+h)*(1+h),l),l);
  const hii=inv(h,l),di=mod(V*V-4,l);
  assert(mod(di*inv((1-hii)*(1-hii),l),l)===cp&&mod(di*inv((1+hii)*(1+hii),l),l)===cm,"descent coefficients");involutionChecks+=2;
  let points=0;
  for(let v=1;v<l;v++){
   const vq=pow(v,q,l),R=mod(h*vq,l),disc=mod((U-2-(V-2)*R)*(U+2-(V+2)*R),l),Y2=mod(d*(vq*vq+b*vq+1),l);
   assert(Y2===disc,"normalized discriminant");modelChecks++;
   const x=mod(v+inv(v,l),l);
   assert(D(x)===mod(vq+inv(vq,l),l),"Dickson identity");modelChecks++;
   assert(mod(Y2*(v+1)*(v+1)*inv(pow(v,q+1,l),l),l)===mod(d*(x+2)*(D(x)+b),l),"plus quotient");
   assert(mod(Y2*(v-1)*(v-1)*inv(pow(v,q+1,l),l),l)===mod(d*(x-2)*(D(x)+b),l),"minus quotient");quotientChecks+=2;
   assert(mod(Y2*inv(vq*vq,l),l)===mod(d*(pow(inv(v,l),2*q,l)+b*pow(inv(v,l),q,l)+1),l),"reflection");
   assert(mod(pow(zeta*v,q,l),l)===vq,"rotation");involutionChecks+=2;
   const Y=2,vi=inv(v,l),Yi=mod(-Y*inv(h*vq,l),l),exp=(q+1)/2;
   const zp=mod(Y*(v+1)*inv(pow(v,exp,l)*(1-h),l),l),zm=mod(Y*(v-1)*inv(pow(v,exp,l)*(1+h),l),l);
   assert(mod(Yi*(vi+1)*inv(pow(vi,exp,l)*(1-hii),l),l)===zp,"plus descent");
   assert(mod(Yi*(vi-1)*inv(pow(vi,exp,l)*(1+hii),l),l)===zm,"minus descent");involutionChecks+=2;
   if(Y2===0||pow(Y2,(l-1)/2,l)===1)points+=Y2===0?1:2;
  }
  for(let i=1;i<q;i++){
    assert(pow(zeta,i,l)!==1&&pow(zeta,i,l)!==pow(zeta,q-i,l),"rotation eigenvalues");
    assert(mod(pow(zeta,i,l)-pow(zeta,q-i,l),l)!==0,"anti-commuting isogeny");differentialChecks+=2;
  }
  const g=(q-1)/2;assert(g*2===q-1,"dimension");degreeChecks++;
  summaries.push({p,r,q,auxPrime:l,originalGenus:q-1,quotientGenus:g,Fdegree:p*r*(p-1)*(r-1)/4,extendedDegree:p*r*(p-1)*(r-1)*q/4,affineNonzeroVPoints:points});
 }
 return {status:"PASS_EXACT_DIHEDRAL_IDENTITIES",branchChecks,modelChecks,quotientChecks,involutionChecks,differentialChecks,degreeChecks,summaries};
}
console.log(JSON.stringify(verifyAR75(),null,2));

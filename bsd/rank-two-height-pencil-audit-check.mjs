// Exact finite-field checks for the height pencil only, not a proof of arithmetic inputs.
function verify(){
 const mod=(a,p)=>(a%p+p)%p,ok=(a,m)=>{if(!a)throw Error(m)};
 let rows=[],checks=0;
 for(const p of [3,5,13]){
  let count=0,isotropic=0,noniso=0;
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
   const det=mod(a*c-b*b,p);if(!det)continue;
   for(let u=0;u<p;u++)for(let v=0;v<p;v++){
    if(!u&&!v)continue;
    const q=[v,mod(-u,p)],Q=mod(a*v*v-2*b*u*v+c*u*u,p);
    ok(mod(u*q[0]+v*q[1],p)===0,"kernel");checks++;
    const Hq=[mod(a*q[0]+b*q[1],p),mod(b*q[0]+c*q[1],p)];
    ok(mod(q[0]*Hq[0]+q[1]*Hq[1],p)===Q,"height norm");checks++;
    // evaluate det([[aX,bX,uY],[bX,cX,vY],[uY,vY,hX]]) at X=Y=1,h=1.
    const d=mod(a*(c-v*v)-b*(b-u*v)+u*(b*v-c*u),p);
    ok(d===mod(det-Q,p),"cubic pencil");checks++;
    if(Q){noniso++;ok(Hq.some(Boolean),"nonzero direction");checks++}else isotropic++;
    count++;
   }
  }
  rows.push({p,cases:count,isotropic,nonisotropic:noniso});
 }
 return {status:"PASS",checks,rows,actualDerivedClassesComputed:false,complexComparisonProved:false};
}
console.log(JSON.stringify(verify(),null,2));

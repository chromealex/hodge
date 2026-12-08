// Finite-field verification of algebraic identities only; not a computation of Euler-system classes.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const p=13,mod=x=>(x%p+p)%p;
 const inv=x=>{for(let i=1;i<p;i++)if(mod(i*x)===1)return i;throw Error("inverse")};
 const dot=(x,y)=>mod(x[0]*y[0]+x[1]*y[1]);
 const mul=(H,x)=>H.map(r=>dot(r,x));
 const wedge=(x,y)=>mod(x[0]*y[1]-x[1]*y[0]);
 const sample=(a,b,c,l,m)=>{let H=[[a,b],[b,c]],lambda=[l,m],q=[mod(-m),l],v=[mod(c*l-b*m),mod(a*m-b*l)],det=mod(a*c-b*b);
  ok(dot(lambda,q)===0,"fine kernel");ok(dot(q,mul(H,q))===dot(lambda,v),"fine norm");ok(dot(lambda,v)===mod(-wedge(v,q))||dot(lambda,v)===wedge(v,q),"wedge sign diagnostic");
  ok(wedge(v,q)===dot(lambda,v),"oriented wedge");ok(mul(H,v).every((x,i)=>x===mod(det*lambda[i])),"adjugate");
  ok(dot(q,mul(H,v))===0,"orthogonality");
  if(det){ok(v.some(Boolean),"nonzero regulator vector");const w=v.map(x=>mod(x*inv(det)));ok(mul(H,w).every((x,i)=>x===lambda[i]),"height dual");ok((dot(q,mul(H,q))!==0)===(wedge(w,q)!==0),"transversality");}
  return {H,lambda,q,v,det,fineNorm:dot(q,mul(H,q)),wedge:wedge(v,q)};
 };
 let cases=0,nondegenerate=0,isotropic=0;for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let l=0;l<p;l++)for(let m=0;m<p;m++){if(!l&&!m)continue;const r=sample(a,b,c,l,m);cases++;if(r.det){nondegenerate++;if(!r.fineNorm)isotropic++}}
 const r=sample(11,4,4,1,12),dual=r.v.map(x=>mod(x*inv(r.det)));
 ok(r.det===2&&r.fineNorm===10&&dual[0]===4&&dual[1]===12&&wedge(r.q,dual)===8,"previous certificate");
 return {status:"PASS",p,cases,nondegenerate,isotropic,fixture:{...r,dual,orderedBasisDeterminant:wedge(r.q,dual)},katoClassComputed:false,complexDerivativeComputed:false};
}
console.log(JSON.stringify(verify(),null,2));

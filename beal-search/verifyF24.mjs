function auditF24(q=31){
 const mod=x=>(x%q+q)%q;
 const byDet=Array.from({length:q},(_,det)=>({det,total:0,plus:0,minus:0,both:0,union:0}));
 for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++)for(let d=0;d<q;d++){
  const det=mod(a*d-b*c);if(!det)continue;
  const t=mod(a+d),x=byDet[det],plus=t===mod(det+1),minus=t===mod(-det-1);
  x.total++;if(plus)x.plus++;if(minus)x.minus++;if(plus&&minus)x.both++;if(plus||minus)x.union++;
 }
 for(const x of byDet.slice(1)){
  if(x.total!==q*(q*q-1)||x.union!==(x.det===1?2*q*q:x.det===q-1?q*(q+1):2*q*(q+1)))throw Error("determinant count");
 }
 const sums=Object.fromEntries(["total","plus","minus","both","union"].map(k=>[k,byDet.reduce((s,x)=>s+x[k],0)]));
 if(sums.total!==(q*q-1)*(q*q-q)||sums.plus!==q*(q*q-2)||sums.minus!==sums.plus||sums.both!==q*(q+1)||sums.union!==q*(2*q*q-q-5))throw Error("formula");
 return {status:"PASS",q,...sums,byDet:byDet.slice(1)};
}
console.log(JSON.stringify(auditF24(),null,2));

// Exact rank-two adjugate/transversality identities, not an analytic rank test.
function verify(){
 const p=13,mod=x=>(x%p+p)%p;
 let count=0,nondeg=0,isotropic=0,transverse=0;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let d=0;d<p;d++)for(let x=0;x<p;x++)for(let y=0;y<p;y++){
  if(!x&&!y)continue;
  const det=mod(a*d-b*b),q=[mod(-y),x],R=[mod(d*x-b*y),mod(a*y-b*x)];
  const Hq=[mod(a*q[0]+b*q[1]),mod(b*q[0]+d*q[1])];
  const HR=[mod(a*R[0]+b*R[1]),mod(b*R[0]+d*R[1])];
  const hq=mod(q[0]*Hq[0]+q[1]*Hq[1]),cross=mod(q[0]*HR[0]+q[1]*HR[1]);
  if(HR[0]!==mod(det*x)||HR[1]!==mod(det*y)||cross||mod(x*R[0]+y*R[1])!==hq||mod(q[0]*R[1]-q[1]*R[0])!==mod(-hq))throw Error("adjugate identity");
  count++;
  if(det){nondeg++;if(R.every(t=>!t))throw Error("zero");if(hq===0)isotropic++;else transverse++;}
 }
 const a=11,b=4,d=4,x=1,y=12,q=[mod(-y),x],R=[mod(d*x-b*y),mod(a*y-b*x)];
 const actual={H:[[a,b],[b,d]],l:[x,y],q,R,det:mod(a*d-b*b),lambdaR:mod(x*R[0]+y*R[1]),wedge:mod(q[0]*R[1]-q[1]*R[0])};
 if(count!==369096||nondeg!==340704||isotropic!==26208||transverse!==314496||actual.det!==2||actual.lambdaR!==10||actual.wedge!==3)throw Error("coverage");
 return {status:"PASS",count,nondeg,isotropic,transverse,actual,complexRankCertified:false};
}
console.log(JSON.stringify(verify(),null,2));

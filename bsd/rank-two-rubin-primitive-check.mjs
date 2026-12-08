// Arithmetic consequences of the earlier exact height/logarithm residues; no computation of the elliptic-unit classes themselves.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const inv=(a,p)=>{for(let x=1;x<p;x++)if(mod(a*x,p)===1)return x;throw Error("inverse")};
 const inputs=[{D:34,p:5,M:8,t:[14,9],H0:[[2,4],[4,4]],q:1},{D:210,p:13,M:20,t:[43,49],H0:[[5,2],[2,2]],q:3}];
 return {status:"PASS",rows:inputs.map(({D,p,M,t,H0,q})=>{
  const H=H0.map(r=>r.map(a=>mod(-2*a,p))),d=mod(H[0][0]*H[1][1]-H[0][1]**2,p);
  const squares=new Set(Array.from({length:p},(_,i)=>mod(i*i,p)));
  ok(!squares.has(d)&&d!==0,"nonsquare determinant");
  const l=t.map(a=>mod(a*inv(M,p),p)),w=[l[1],mod(-l[0],p)];
  const fine=mod(w[0]**2*H[0][0]+2*w[0]*w[1]*H[0][1]+w[1]**2*H[1][1],p);
  ok(fine!==0&&q!==0,"unit fine height and quotient");
  const r=Array.from({length:p},(_,i)=>i).find(i=>mod(i*i+1,p)===0);
  ok(r!==undefined,"split prime");
  for(let j=0;j<p;j++){
   const k=mod(j*inv(r,p),p);
   const A=[[H[0][0],mod(H[0][1]+k,p)],[mod(H[0][1]-k,p),H[1][1]]];
   const delta=mod(A[0][0]*A[1][1]-A[0][1]*A[1][0],p);
   ok(delta===mod(d-j*j,p)&&delta!==0,"all skew corrections invertible");
   const u=[mod(A[1][1]*l[0]-A[0][1]*l[1],p),mod(-A[1][0]*l[0]+A[0][0]*l[1],p)];
   ok(u.some(Boolean)&&mod(l[0]*u[0]+l[1]*u[1],p)===fine,"primitive image and nonzero log");
  }
  return {D,p,HDivP:H,detDivP2:d,logDivP:l,fineHeightDivP3:fine,skewResiduesChecked:p,actualSkewHeightComputed:false,deltaValuation:2,derivedRubinVectorValuation:0,derivedRubinLogValuation:1};
 })};
}
console.log(JSON.stringify(verify(),null,2));

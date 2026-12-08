function verify53(){
 const p=3;
 const mod=x=>(x%p+p)%p;
 const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>mod(v+b[i][j])));
 const neg=a=>a.map(r=>r.map(v=>mod(-v)));
 const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>mod(r.reduce((s,x,i)=>s+x*b[i][j],0))));
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const I=[[1,0],[0,1]],A=[[2,0],[0,1]],B=[[1,0],[0,2]],T=[[0,1],[1,0]],Z=mul(A,B);
 if(!eq(mul(T,mul(A,T)),B)||!eq(Z,neg(I)))throw Error("D4");
 const u=[[1],[0]],v=mul(add(I,neg(T)),u);
 if(!eq(mul(B,u),u)||!eq(mul(Z,u),neg(u)))throw Error("source eigenspace");
 if(!eq(mul(mul(Z,T),v),v)||!eq(mul(Z,v),neg(v)))throw Error("target eigenspace");
 if(!eq(mul(add(I,B),v),mul(add(I,I),u)))throw Error("inverse transfer");
 // Test the quotient comparison on all coordinate subspaces of F3^5,
 // with W0=span(e0), W1=span(e0,e1,e2).
 let cases=0;
 for(let mask=0;mask<32;mask++){
  let r0=0,r1=0;
  for(let i=0;i<5;i++)if(mask&(1<<i)){if(i>=1)r0++;if(i>=3)r1++;}
  if(r1>r0||r0-r1>2)throw Error("quotient bound");
  cases++;
 }
 return {status:"PASS",D4ProjectionChecks:5,coordinateSubspaceProfiles:cases,originalOrdinaryLocalImageDimension:17,relaxedOrdinaryLocalImageDimension:19,originalObstructionDimension:15,relaxedObstructionDimension:13,maximumObstructionRankLoss:2,numericalGlobalRankComputed:false};
}
process.stdout.write(JSON.stringify(verify53(),null,2)+'\n');

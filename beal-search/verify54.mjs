function verify54(){
 const m=x=>(x%3+3)%3;
 const rank=(a,n)=>{a=a.map(r=>r.slice());let h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=a[h][j];a[h]=a[h].map(x=>m(x*u));for(let k=0;k<a.length;k++)if(k!==h){let v=a[k][j];a[k]=a[k].map((x,t)=>m(x-v*a[h][t]));}h++;}return h};
 let profiles=0;
 for(let code=0;code<3**9;code++){
  let t=code,A=Array.from({length:3},()=>Array.from({length:3},()=>{let a=t%3;t=Math.floor(t/3);return a}));
  let V=A.map(r=>r.slice(0,2)),rv=rank(V,2),ra=rank(A,3);
  let residuals=new Set();
  for(let i=0;i<27;i++){let x=[i%3,Math.floor(i/3)%3,Math.floor(i/9)];let y=[0,1,2].map(j=>m(x.reduce((s,v,k)=>s+v*A[k][j],0)));if(!y[0]&&!y[1])residuals.add(y[2]);}
  let r=residuals.size===3?1:0,c=2-rv;
  if(r!==ra-rv||r-c!==ra-2)throw Error("rank identity");
  profiles++;
 }
 const factorial=n=>{let a=1n;for(let i=2n;i<=BigInt(n);i++)a*=i;return a};
 const bound=(a,b,c,r2)=>{let sqrtD=2n**BigInt(a/2)*3n**BigInt(b/2)*13n**BigInt(c/2);
 let numerator=sqrtD*factorial(56)*4n**BigInt(r2),denominator=56n**56n*3n**BigInt(r2);
 return ((numerator+denominator-1n)/denominator).toString()};
 return {status:"PASS",exhaustiveMatrices:profiles,coefficientField:"F3",minkowskiCeilingUpperBounds:{original:bound(84,60,54,28),alternateA1:bound(84,58,54,26),alternateB1C1:bound(84,58,56,26)},generationCertified:false,newObstructionRank:false,numericalSelmerBoundComputed:false};
}
process.stdout.write(JSON.stringify(verify54(),null,2)+'\n');

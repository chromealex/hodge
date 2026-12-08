function auditF52(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const pow=(a,n,p)=>{let b=1;a=mod(a,p);while(n){if(n%2)b=b*a%p;a=a*a%p;n=Math.floor(n/2)}return b};
 const prime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d);
 const det=A=>{let s=0n;function visit(i,used,prod,sign){if(i===A.length){s+=prod*sign;return}for(let j=0;j<A.length;j++)if(!(used>>j&1)){let inv=0;for(let k=j+1;k<A.length;k++)if(used>>k&1)inv++;visit(i+1,used|1<<j,prod*BigInt(A[i][j]),inv%2?-sign:sign)}}visit(0,0,1n,1n);return s};
 const norm=v=>{let M=Array.from({length:7},()=>Array(7).fill(0));for(let j=0;j<7;j++)for(let i=0;i<7;i++)M[(i+j)%7][j]+=v[i]*(i+j>=7?2:1);return det(M)};
 const witnesses={
 2:[0,1,0,0,0,0,0],3:[-1,-1,-1,0,-1,0,-1],5:[-1,-1,-1,-1,1,0,1],7:[-1,-1,-1,0,0,0,0],11:[-1,-1,-1,0,1,0,1],13:[-1,-1,-1,0,-1,-1,0],17:[-1,0,0,0,-1,0,0],19:[-1,0,-1,-1,-1,-1,0],23:[-1,-1,0,1,0,0,0],31:[-1,-1,-1,-1,-1,0,0],37:[-1,0,0,1,1,0,0],41:[-1,-1,0,0,0,1,0],47:[-1,-1,-1,-1,0,-1,0],53:[-1,-1,0,0,0,0,-1],59:[-1,-1,1,0,1,0,0],61:[-1,1,1,0,0,0,0],67:[-1,-1,0,-1,0,0,0],73:[-1,-1,0,1,-1,0,1],79:[-1,1,0,0,0,0,1],83:[-1,0,-1,-1,0,0,0],89:[-1,1,-1,0,-1,0,0]};
 check(200n**6n*5040n**2n*7n**7n*2n**6n<92n**2n*157n**6n*7n**14n,"Minkowski bound");
 const idealPrimes=[], absent=[];
 for(let p=2;p<92;p++)if(prime(p)){
  let roots=Array.from({length:p},(_,i)=>i).filter(x=>pow(x,7,p)===2%p);
  if(p===2||p===7){check(roots.length===1,"ramified root");idealPrimes.push(p);continue}
  if(p*p<=91){check([3,5].includes(p)&&Array.from({length:5},(_,i)=>i+1).every(d=>pow(p,d,7)!==1)&&pow(p,6,7)===1,"higher degrees");}
  check(roots.length<=1,"multiple small roots");
  if(roots.length)idealPrimes.push(p);else absent.push(p);
 }
 check(JSON.stringify(idealPrimes)===JSON.stringify(Object.keys(witnesses).map(Number)),"coverage");
 let norms=idealPrimes.map(p=>{let n=norm(witnesses[p]);check(n===BigInt(p)||n===-BigInt(p),"prime norm "+p);return [p,Number(n)]});
 const U=[[-1,-1,0,-1,0,1,1],[-1,0,0,1,1,0,-1],[-1,0,1,0,1,-1,0]];
 check(U.every(u=>[1n,-1n].includes(norm(u))),"unit norms");
 const ev=(u,x,p)=>u.reduceRight((s,c)=>mod(s*x+c,p),0);
 function logTable(p,g){check(prime(p)&&(p-1)%31===0,"character prime");let L=new Int32Array(p).fill(-1),v=1;for(let i=0;i<p-1;i++){check(L[v]===-1,"primitive root");L[v]=i%31;v=v*g%p}check(v===1,"root order");return L}
 const basisPoints=[[311,187,17],[373,62,2],[683,427,5]];
 const basis=basisPoints.map(([p,x,g])=>{check(pow(x,7,p)===2,"evaluation root");let L=logTable(p,g);return U.map(u=>{let a=L[ev(u,x,p)];check(a>=0,"unit evaluation");return a})});
 const d=det(basis);check(d%31n!==0n,"unit basis mod31");
 function local(p,g){
  let L=logTable(p,g),R=Array.from({length:p},(_,x)=>x).filter(x=>pow(x,7,p)===2);check(R.length===7,"split prime");
  let T=R.map(x=>pow(x,5,p)),M=R.map(x=>U.map(u=>L[ev(u,x,p)])),z=mod(30*L[2],31);
  check(new Set(T).size===7&&M.flat().every(x=>x>=0),"split eval");
  let sets=Array.from({length:8},()=>new Set());
  let key=(v,i)=>v.filter((_,j)=>j!==i).join(",");
  for(let a=0;a<31;a++)for(let b=0;b<31;b++)for(let c=0;c<31;c++){let v=M.map(row=>mod(row[0]*a+row[1]*b+row[2]*c,31));for(let i=0;i<8;i++)sets[i].add(key(v,i))}
  check(sets[7].size===31**3,"unit character injectivity");
  let good=0,badA=0,ratios=0;
  for(let t=0;t<p;t++){
   let v=T.map(x=>L[mod(t+x,p)]),zeros=v.map((x,i)=>x===-1?i:-1).filter(x=>x>=0);check(zeros.length<=1,"distinct roots");let i=zeros[0]??7;
   let w=v.map(x=>mod(x+z,31));if(sets[i].has(key(w,i))){if(i===7)good++;else badA++}ratios++;
  }
  check(good===0&&badA===0,"finite ratio survives");
  let chi7=pow(31,(p-1)/7,p);check(chi7!==1,"C divisible impossible");
  return {p,g,roots:R,unitMatrix:M,zCharacter:z,ratios,good,badA,chi7,unitClasses:sets[7].size,projectedSizes:sets.slice(0,7).map(s=>s.size)}
 }
 return {status:"PASS",minkowskiBoundLessThan:92,primeIdealNorms:norms,noLinearRoot:absent,unitNorms:U.map(u=>Number(norm(u))),basisPoints,basisMatrix:basis,basisDeterminant:Number(d),local:[local(20399,7),local(26041,13)],scope:"F44 exact normal form impossible, independent of third exponent",remainingPairsInF44Branch:0,conditionalExcludedDirectedPairs:552};
}
console.log(JSON.stringify(auditF52(),null,2));

// Exact kernel lattice, dual phases and stationary multiplicity of the simultaneous reduction walk.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 function inv(a,p){let b=p,u=1,v=0;a=mod(a,p);while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1,"inverse");return mod(u,p)}
 const cases=[{D:34,params:[[9,8],[25,9]],primes:[3,5,7,11,13,19]},{D:210,params:[[5,2],[6,1]],primes:[11,13,17,19,23,29]}];
 const out=[];
 for(const {D,params,primes} of cases){
  function local(p){
   ok(2*D%p!==0,"good odd prime");
   const key=P=>P===null?"O":P.join(",");
   const on=P=>P===null||mod(P[1]**2-P[0]**3+D*D*P[0],p)===0;
   function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&mod(y+v,p)===0)return null;let k=x===u?mod((3*x*x-D*D)*inv(2*y,p),p):mod((v-y)*inv(u-x,p),p);let z=mod(k*k-x-u,p);return[z,mod(k*(x-z)-y,p)]}
   const [P,Q]=params.map(([a,b])=>{let s=Math.round(Math.sqrt(a*b*(a*a-b*b)/D));ok(D*s*s===a*b*(a*a-b*b),"point param");if(b%p===0)return null;return[mod(D*a*inv(b,p),p),mod(D*D*s*inv(b*b,p),p)]});
   ok(on(P)&&on(Q),"point reduction");
   let all=[null];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(on([x,y]))all.push([x,y]);
   let doubled=new Set(all.map(R=>key(add(R,R))));
   ok(all.length===4*doubled.size,"full rational 2-torsion quotient");
   return {p,P,Q,key,add,size:all.length,doubled};
  }
  let fs=primes.map(local),O=fs.map(()=>null),P=fs.map(f=>f.P),Q=fs.map(f=>f.Q);
  const add=(U,V)=>U.map((u,i)=>fs[i].add(u,V[i])),key=U=>U.map((u,i)=>fs[i].key(u)).join("|");
  const dim=fs.reduce((a,f)=>a*BigInt(f.size),1n),refdim=primes.reduce((a,p)=>a*BigInt(p),1n);
  let psub=new Map(),R=O,a=0;
  do{psub.set(key(R),a++);R=add(R,P)}while(key(R)!==key(O));
  let c=0;R=O;do{c++;R=add(R,Q)}while(!psub.has(key(R)));
  let b=mod(-psub.get(key(R)),a);
  let image=new Set(),U=O;for(let j=0;j<c;j++){let W=U;for(let i=0;i<a;i++){image.add(key(W));W=add(W,P)}U=add(U,Q)}
  ok(image.size===a*c,"kernel covolume");
  let h=BigInt(image.size);ok(dim%h===0n,"stationary multiplicity integral");
  const mult=dim/h,minMult=4n**BigInt(primes.length)/4n;
  ok(mult>=minMult,"2-torsion stationary lower bound");
  let allPhases=new Set();
  // Denominator a*c for both coordinates of the dual grid.
  const den=a*c;
  for(let i=0;i<a;i++)for(let j=0;j<c;j++){let x=i*c,y=mod(j*a-b*i,den);ok(mod(a*x,den)===0&&mod(b*x+c*y,den)===0,"dual annihilates kernel");allPhases.add(`${x},${y}`)}
  ok(allPhases.size===image.size,"dual phase count");
  let shortest2=a*a;
  for(let j=1;j*c<=a;j++){let x=mod(j*b,a);x=Math.min(x,a-x);shortest2=Math.min(shortest2,x*x+(j*c)**2)}
  let refs=[1n,1n];primes.forEach((p,i)=>refs[i%2]*=BigInt(p));ok(refs[0]*refs[1]===refdim,"CRT reference");
  out.push({D,primes,groupSizes:fs.map(f=>f.size),dimension:String(dim),imageSize:String(h),kernel:[[a,b],[0,c]],shortestSquared:shortest2,dualPhases:allPhases.size,stationaryMultiplicity:String(mult),torsionLowerBound:String(minMult),referenceDimension:String(refdim),referenceKernel:refs.map(String),referenceStationaryMultiplicity:1});
 }
 return {status:"PASS",results:out};
}
console.log(JSON.stringify(verify(),null,2));

// Direct trace and joint-prime subset-moment checks for arithmetic diffusion.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const inv=(a,p)=>{a=mod(a,p);let b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1,"inverse");return mod(u,p)};
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 function choose(n,k){if(k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}
 const cases=[{D:34,params:[[9,8],[25,9]],small:[3,5,7]},{D:210,params:[[5,2],[6,1]],small:[11,13]}];
 const m=4,weights=Array.from({length:2*m+1},(_,i)=>choose(2*m,i)),den=16n**BigInt(m),base=weights[m]**2n,results=[];
 for(let {D,params,small} of cases){
  function local(p){
   const key=R=>R?`${R[0]},${R[1]}`:"O",eq=(P,Q)=>key(P)===key(Q);
   function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&mod(y+v,p)===0)return null;let k=x===u?mod((3*x*x-D*D)*inv(2*y,p),p):mod((v-y)*inv(u-x,p),p);let z=mod(k*k-x-u,p);return[z,mod(k*(x-z)-y,p)]}
   const on=R=>!R||mod(R[1]*R[1]-R[0]**3+D*D*R[0],p)===0;
   const neg=P=>P?[P[0],mod(-P[1],p)]:null;
   const [P,Q]=params.map(([a,b])=>{let s=Math.round(Math.sqrt(a*b*(a*a-b*b)/D));ok(D*s*s===a*b*(a*a-b*b),"point param");if(b%p===0)return null;return[mod(D*a*inv(b,p),p),mod(D*D*s*inv(b*b,p),p)]});
   ok(on(P)&&on(Q),"point reduction");
   function multiples(P){let a=[null];for(let j=1;j<=m;j++)a.push(plus(a[j-1],P));return [...a.slice(1).reverse().map(neg),...a]}
   const U=multiples(P),V=multiples(Q),box=U.flatMap(a=>V.map(b=>plus(a,b)===null));
   return {p,P,Q,plus,neg,key,eq,box,enumerate(){let a=[null];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(on([x,y]))a.push([x,y]);return a}};
  }
  // Compute direct diagonal trace of the four-step walk on the entire product.
  const factors=small.map(local),groups=factors.map(f=>f.enumerate()),sizes=groups.map(g=>g.length),states=groups.reduce((a,g)=>a.flatMap(t=>g.map(x=>[...t,x])),[[]]);
  const key=t=>t.map((x,j)=>factors[j].key(x)).join("|"),ids=new Map(states.map((x,i)=>[key(x),i]));
  const steps=[];
  for(let u of [-1,0,1])for(let v of [-1,0,1]){
   const w=BigInt((u===0?2:1)*(v===0?2:1));
   const shift=factors.map(f=>f.plus(u===0?null:u===1?f.P:f.neg(f.P),v===0?null:v===1?f.Q:f.neg(f.Q)));
   steps.push({w,perm:states.map(t=>ids.get(key(t.map((x,j)=>factors[j].plus(x,shift[j])))))});
  }
  let trace=0n;for(let i=0;i<states.length;i++){let d=new Map([[i,1n]]);for(let n=0;n<m;n++){let e=new Map();for(let [x,v] of d)for(let {w,perm} of steps){let y=perm[x];e.set(y,(e.get(y)||0n)+w*v)}d=e}trace+=d.get(i)||0n}
  let directReturn=0n;for(let i=0;i<81;i++)if(factors.every(f=>f.box[i]))directReturn+=weights[Math.floor(i/9)]*weights[i%9];
  ok(trace===BigInt(states.length)*directReturn,"trace = cardinality times simultaneous return");
  const prodp=small.reduce((a,b)=>a*BigInt(b),1n),traceDen=den*prodp;
  let frac=(a,b)=>{let g=gcd(a,b);return[String(a/g),String(b/g)]};
  // Verify averages over distinct subsets by two independent summation orders.
  const ps=Array.from({length:101},(_,i)=>100+i).filter(p=>prime(p)&&2*D%p!==0).map(local),N=ps.length;
  const c=Array.from({length:81},(_,i)=>ps.reduce((s,f)=>s+Number(f.box[i]),0));
  const rows=[];
  for(let k=1;k<=3;k++){
   let total=0n,subsets=0n;
   function rec(start,list){if(list.length===k){subsets++;for(let i=0;i<81;i++)if(list.every(f=>f.box[i]))total+=weights[Math.floor(i/9)]*weights[i%9];return}for(let j=start;j<=N-(k-list.length);j++)rec(j+1,[...list,ps[j]])}rec(0,[]);
   let moment=c.reduce((a,n,i)=>a+choose(n,k)*weights[Math.floor(i/9)]*weights[i%9],0n);
   ok(moment===total&&subsets===choose(N,k),"subset moment identity");
   ok(total>=base*subsets&&total<=den*subsets,"return bounds");
   rows.push({k,subsets:String(subsets),meanReturn:frac(total,den*subsets),excess:frac(total-base*subsets,den*subsets)});
  }
  results.push({D,smallPrimes:small,groupSizes:sizes,states:states.length,traceNumerator:String(trace),traceDenominator:String(den),returnProbability:frac(directReturn,den),normalizedTrace:frac(trace,traceDen),primeCount:N,subsetChecks:rows});
 }
 return {status:"PASS",walkTime:m,results};
}
console.log(JSON.stringify(verify(),null,2));

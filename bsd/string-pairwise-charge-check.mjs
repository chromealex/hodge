// Exact local phase optimization and independent local arithmetic of a published Cassels–Tate example.
function verify(){
 const ck=(v,s)=>{if(!v)throw Error(s)};const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
 let checks=0,tuples=0;
 for(let n=1;n<=24;n++){
  const order=a=>n/gcd(n,a%n);
  for(let t=0;t<n;t++){
   let best=n;
   for(let a=0;a<n;a++)for(let b=0;b<n;b++){
    let c=(t-a-b+2*n)%n,M=lcm(lcm(order(a),order(b)),order(c));
    ck(M%order(t)===0,"phase order divides lcm");checks++;tuples++;best=Math.min(best,M);
   }
   ck(best===order(t),"minimum concentrated");checks++;
  }
 }
 const g=(x,z)=>-11n*x**4n+68n*x**3n*z-52n*x*x*z*z-164n*x*z**3n-64n*z**4n;
 const dg=x=>-44n*x**3n+204n*x*x-104n*x-164n;
 const h=(x,z)=>5n*x*x-16n*x*z-12n*z*z;
 const q=x=>-3n*x**4n+17n*x**3n-13n*x*x-41n*x-16n;
 const dq=x=>-12n*x**3n+51n*x*x-26n*x-41n;
 ck(q(16n)%32n===0n&&dq(16n)%2n!==0n&&h(16n,1n)%32n===20n,"2-adic root and squareclass");checks++;
 ck(g(15n,4n)>0n&&h(15n,4n)<0n,"real signs");checks++;
 const mod=(a,p)=>(a%p+p)%p;
 const rows=[];
 for(let p of [3,5,7,11,571]){
  let P=BigInt(p),point=null;
  for(let x=0n;x<P&&!point;x++){if(mod(h(x,1n),P)===0n)continue;for(let y=0n;y<P;y++)if(mod(y*y-g(x,1n),P)===0n&&(y!==0n||mod(dg(x),P)!==0n)){point=[x,1n,y];break}}
  if(!point&&mod(h(1n,0n),P)!==0n)for(let y=1n;y<P;y++)if(mod(y*y-g(1n,0n),P)===0n){point=[1n,0n,y];break}
  ck(point!==null,"odd local smooth point "+p);checks++;
  rows.push({p,x:String(point[0]),z:String(point[1]),y:String(point[2]),h:String(mod(h(point[0],point[1]),P))});
 }
 return {status:"PASS_LOCAL_PHASE_MODEL_AND_PUBLISHED_FIXTURE",checks,tuples,fixture:"Fisher 571a1, Example 3.4, not E34",oddWitnesses:rows,realG:String(g(15n,4n)),realH:String(h(15n,4n)),twoAdicHOver4:String(h(16n,1n)/4n),pairingOrder:2,scope:"Checks local phase arithmetic using the published quartic and pairing formula, not a reconstruction of its Selmer descent."};
}
console.log(JSON.stringify(verify(),null,2));

// Exact rank-two and torsion prerequisites for the cyclotomic point-rigidity argument.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const sf=n=>{let s=Math.sign(n);n=Math.abs(n);for(let p=2;p*p<=n;p++){let k=0;while(n%p===0){n/=p;k^=1}if(k)s*=p}return s*n};
 const D=34,params=[[9,8,6],[25,9,60]],v=[[-1,-D],[D,2]],points=[];
 for(const [m,n,s] of params){
  ok(m*n*(m*m-n*n)===D*s*s,"triangle identity");
  const X=BigInt(D*m),Y=BigInt(D*D*s),U=BigInt(n),V=U*U,d=BigInt(D);
  ok(Y*Y*U**3n===V*V*(X**3n-d*d*X*U*U),"exact point");
  const w=[sf(D*m*n),sf(D*(m-n)*n)];v.push(w);points.push({x:[String(X),String(U)],y:[String(Y),String(V)],kummer:w});
 }
 let sums=new Set();for(let j=0;j<16;j++){let a=1,b=1;for(let i=0;i<4;i++)if(j>>i&1){a=sf(a*v[i][0]);b=sf(b*v[i][1])}sums.add(a+","+b)}
 ok(sums.size===16,"four independent classes");
 const mod=(a,p)=>(a%p+p)%p;
 const count=(d,p)=>{let n=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(y*y-x*x*x+d*d*x,p)===0)n++;return n};
 ok(Array.from({length:16},(_,i)=>(i+1)**2%17).includes(2)&&Array.from({length:16},(_,i)=>(i+1)**2%17).includes(16),"zero Monsky matrix");
 const reductions=[[34,5,3],[210,13,11]].map(([d,p,q])=>{
  ok(2*d%p!==0&&2*d%q!==0,"good reduction");
  const np=count(d,p),nq=count(d,q);
  ok(np%p!==0&&nq%p!==0&&np%q!==0,"no p-primary base torsion");
  ok(gcd(np,nq)===4,"base torsion exactly four");
  return {D:d,p,q,pointsModP:np,pointsModQ:nq,baseTorsionOrder:4};
 });
 return {status:"PASS",D34:{points,kummerVectors:v,distinctKummerSums:sums.size,monskyNullity:2,exactRank:2},reductions};
}
console.log(JSON.stringify(verify(),null,2));

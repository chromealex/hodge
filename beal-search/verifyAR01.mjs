function auditAR01(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const abs=x=>x<0n?-x:x;
 const mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function inv(a,m){let x=0n,y=1n,b=m;a=mod(a,m);while(a){let q=b/a;[b,a]=[a,b%a];[x,y]=[y,x-q*y]}ck(b===1n,"inverse");return mod(x,m)}
 function crt(a,m,b,n){return [a+m*mod((b-a)*inv(m,n),n),m*n]}
 function pow(a,n,m){a=mod(a,m);let b=1n;while(n){if(n%2n)b=b*a%m;a=a*a%m;n/=2n}return b}
 function val(a,l){ck(a!==0n,"zero valuation");let e=0;while(a%l===0n){a/=l;e++}return e}
 function root(a,e,l,N){
  let h=val(a,l);ck(h%e===0&&N>h,"power valuation");
  let u=a/l**BigInt(h),x=1n;
  while(x<l&&pow(x,BigInt(e),l)!==mod(u,l))x++;
  ck(x<l,"unit root");
  let M=l;for(let i=1;i<N-h;i++){let next=M*l,found=[];for(let j=0n;j<l;j++)if(pow(x+j*M,BigInt(e),next)===mod(u,next))found.push(x+j*M);ck(found.length===1,"unique lift");x=found[0];M=next}
  x*=l**BigInt(h/e);ck(pow(x,BigInt(e),l**BigInt(N))===mod(a,l**BigInt(N)),"root congruence");return x
 }
 const maps=[
  {name:"t^2",eval:(x,z)=>[x*x,z*z],places:[[13n,12n,2,"difference",1]]},
  {name:"t^3",eval:(x,z)=>[x**3n,z**3n],places:[[13n,3n,2,"difference",1]]},
  {name:"t/(t+1)",eval:(x,z)=>[x,x+z],places:[[13n,12n,2,"denominator",1]]},
  {name:"Lattes degree 4",eval:(x,z)=>[(x-z)*(x+z)**3n,z*(2n*x-z)**3n],places:[[13n,12n,2,"numerator",3],[17n,1n-17n**7n,9,"numerator",7]]}
 ];
 const p=5,q=7,r=11;
 let fixtures=[],localChecks=0,permutationChecks=0,lattesIdentities=0,branchChecks=0;
 for(let f of maps){
  for(let extra of [0,2,6]){
   let a=1n,b=1n,M=4n,places=[];
   for(let [l,t,N0,leg,v] of f.places){
    let N=N0+extra,L=l**BigInt(N),aa=root(t,p,l,N),bb=root(1n-t,q,l,N);
    [a]=crt(a,M,aa,L);[b,M]=crt(b,M,bb,L);places.push({l,t,N,L,leg,v});
   }
   a+=M;let cop=a;for(let {l} of places)while(cop%l===0n)cop/=l;
   ck(gcd(cop,M)===1n,"CRT modulus");
   if(cop>1n){[b]=crt(b,M,1n,cop);b+=M*cop;}else b+=M;
   let X=a**BigInt(p),Y=b**BigInt(q),Z=X+Y;
   ck(gcd(a,b)===1n&&Z%4n===2n,"primitive exact additive and global nonpower");
   let [U,V]=f.eval(X,Z),g=gcd(U,V);U/=g;V/=g;
   ck(U!==0n&&V!==0n&&U!==V,"nondegenerate");
   let D=V-U;
   let values={numerator:U,denominator:V,difference:D},legs=[];
   for(let {l,t,N,L,leg,v} of places){
    ck(X%L===mod(t,L)&&Y%L===mod(1n-t,L)&&Z%L===1n,"exact local data");
    ck(val(values[leg],l)===v,"output valuation");
    legs.push({prime:String(l),leg,valuation:v,precision:N});localChecks++;
   }
   const G=legs.reduce((s,x)=>gcd(s,BigInt(x.valuation)),0n);
   ck(legs.every(l=>l.leg===legs[0].leg)&&G<=2n,"certified output not depth>=3");
   fixtures.push({map:f.name,extra,baseDigits:[String(a).length,String(b).length],ZDigits:String(Z).length,legs,depthDivides:String(G)});
  }
 }
 for(let z=2n;z<=60n;z++)for(let x=1n;x<z;x++)if(gcd(x,z)===1n){
  let [u,v]=maps[3].eval(x,z);
  ck(u-v===x*(x-2n*z)**3n,"Lattes identity");lattesIdentities++;
  let y=z-x;for(let [n,d] of [[x,z],[y,z],[z,x],[z,y],[-x,y],[-y,x]]){
   ck(gcd(n,d)===1n&&[abs(n),abs(d),abs(d-n)].sort((a,b)=>a<b?-1:a>b?1:0).join(",")===[x,y,z].sort((a,b)=>a<b?-1:a>b?1:0).join(","),"S3 height");permutationChecks++;
  }
 }
 // Enumerate only the number of boundary points in each fibre, and confirm the equality-case combinatorial restrictions.
 for(let d=1;d<=100;d++)for(let i=0;i<=3;i++)for(let j=0;j<=3-i;j++){
   let k=3-i-j;if([i,j,k].some(b=>b>d||(d-b)%3!==0))continue;
   ck((d%3===1&&i===1&&j===1&&k===1)||(d%3===0&&[i,j,k].includes(3)),"fibre boundary count");branchChecks++;
 }
 return {status:"PASS",fixtures:fixtures.length,localChecks,lattesIdentities,permutationChecks,branchChecks,details:fixtures,scope:"explicit non-solutions with two global powers and local third power; general ramification theorem proved separately"};
}
console.log(JSON.stringify(auditAR01(),null,2));

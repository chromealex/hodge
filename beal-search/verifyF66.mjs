function auditF66(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,M)=>(a%M+M)%M;
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function inv(a,M){let x=0n,y=1n,b=M;a=mod(a,M);while(a){let q=b/a;[b,a]=[a,b%a];[x,y]=[y,x-q*y]}ck(b===1n,"inverse");return mod(x,M)}
 function pow(a,n,M){a=mod(a,M);let b=1n;while(n){if(n%2n)b=b*a%M;a=a*a%M;n/=2n}return b}
 function B(x,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(x-i+1)/BigInt(i);return a}
 function indices(d){let a=[];for(let i=0;i<d;i++)for(let j=0;j<d-i;j++)a.push([i,j]);return a}
 function rank(A,L){let B=A.map(r=>r.map(a=>mod(a,L))),n=0;for(let j=0;j<B[0].length&&n<B.length;j++){let i=n;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[n],B[i]]=[B[i],B[n]];let u=inv(B[n][j],L);for(let k=j;k<B[n].length;k++)B[n][k]=mod(u*B[n][k],L);for(let i=n+1;i<B.length;i++){let c=B[i][j];for(let k=j;k<B[i].length;k++)B[i][k]=mod(B[i][k]-c*B[n][k],L)}n++}return n}
 function geom(v){let S=[],set=new Set();for(let [i,j] of indices(9))for(let x=-8;x<=8;x++)if(0<=4*x+v[0]*i+v[1]*j&&4*x+v[0]*i+v[1]*j<8)for(let d of [0,1]){let key=[x+d,i,j].join(",");if(!set.has(key)){set.add(key);S.push([x+d,i,j])}}return S}
 const T=indices(3),Aidx=[];for(let r=0;2*r<6;r++)for(let [i,j] of indices(6-2*r))Aidx.push([r,i,j]);
 function Arows(S){return Aidx.map(([r,i,j])=>S.map(([x,y,z])=>B(x,r)*B(y,i)*B(z,j)))}
 function leading(S,t,u,w,L){return T.map(([b,c])=>S.map(([x,y,z])=>{let s=0n;for(let r=0;2*r<=6-b-c;r++)for(let i=0;i<=6-b-c-2*r;i++){let j=6-b-c-2*r-i;s+=B(x,r)*B(y,b+i)*B(z,c+j)*B(b+i,b)*B(c+j,c)*t**BigInt(r)*u**BigInt(i)*w**BigInt(j)}return mod(s,L)}))}
 function rootUnit(a,p,L,N){let x=1n;while(x<L&&pow(x,BigInt(p),L)!==mod(a,L))x++;ck(x<L,"unit root");let M=L;for(let i=1;i<N;i++){let next=M*L,found=[];for(let j=0n;j<L;j++)if(pow(x+j*M,BigInt(p),next)===mod(a,next))found.push(x+j*M);ck(found.length===1,"unique lift");x=found[0];M=next}return x}
 function val(a,L){ck(a!==0n,"zero valuation");let e=0;while(a%L===0n){a/=L;e++}return e}
 function root(a,p,L,N){let e=val(a,L);ck(e%p===0&&N>e,"valuation");let x=rootUnit(a/L**BigInt(e),p,L,N-e);return x*L**BigInt(e/p)}
 function crt(a,m,b,n){return [a+m*mod((b-a)*inv(m,n),n),m*n]}
 let rankChecks=0,localChecks=0,fixtures=[];
 for(let L of [7n,11n,13n])for(let v of [[0,1],[2,1],[0,-1],[-2,1]]){
  let S=geom(v),A=Arows(S);ck(rank(A,L)===34&&rank([...A,...leading(S,1n,1n,1n,L)],L)===40,"rank certificate");rankChecks++;
 }
 for(let exps of [[17,19,23],[23,29,31],[37,41,43]])for(let extra of [1,3,7]){
  let [p,q,r]=exps,aa=0n,bb=0n,mm=1n,places=[];
  for(let i=0;i<3;i++){
   let L=[7n,11n,13n][i],k=exps[i],Q=L**BigInt(k),N=2*k+extra,M=L**BigInt(N),X,Y,Z;
   if(i===0){Z=1n+Q;X=-(Q**2n);Y=Z-X}
   if(i===1){Z=1n+Q;Y=-(Q**2n);X=Z-Y}
   if(i===2){Y=1n+Q;Z=-(Q**2n);X=Z-Y}
   let a=root(X,p,L,N),b=root(Y,q,L,N),c=root(Z,r,L,N);
   ck(pow(a,BigInt(p),M)===mod(X,M)&&pow(b,BigInt(q),M)===mod(Y,M)&&pow(c,BigInt(r),M)===mod(Z,M),"local roots");
   [aa]=crt(aa,mm,a,M);[bb,mm]=crt(bb,mm,b,M);
   places.push({i,L,k,Q,N,M,c});
  }
  let a=aa+mm,b=bb;
  let cop=a;for(let L of [7n,11n,13n])while(cop%L===0n)cop/=L;
  if(cop>1n){[b]=crt(b,mm,1n,cop);b+=mm*cop}else b+=mm;
  ck(gcd(a,b)===1n,"global coprimality");
  let X=a**BigInt(p),Y=b**BigInt(q),Z=X+Y;
  ck(gcd(X,Y)===1n&&gcd(X,Z)===1n&&gcd(Y,Z)===1n,"additive primitive");
  let info=[];
  for(let {i,L,k,Q,N,M,c} of places){
   ck(pow(c,BigInt(r),M)===Z%M,"third local root");
   let target=[X,Y,Z][i],den=i===2?Y:Z,num=i===0?Y:i===1?X:-X;
   ck(val(target,L)===2*k&&gcd(den,L)===1n,"exact target valuation");
   let P=L**BigInt(2*k+1),z=mod(num*inv(den,P),P);
   ck((z-1n)%(Q**2n)===0n&&mod((z-1n)/(Q**2n),L)===1n,"t=1");
   ck((den-1n)%Q===0n&&mod((den-1n)/Q,L)===1n,"u=1");
   info.push({prime:Number(L),target:i,k,precision:N,smithGcdValuation:28*k});localChecks++;
  }
  fixtures.push({exps,extra,baseDigits:[String(a).length,String(b).length],heightDigits:String(Z).length,places:info});
 }
 return {status:"PASS",rankChecks,fixtureCount:fixtures.length,localChecks,fixtures,scope:"exact additive global triples, two exact powers, third locally r-th power; no assertion of global third power"};
}
console.log(JSON.stringify(auditF66(),null,2));

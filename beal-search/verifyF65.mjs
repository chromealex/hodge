function auditF65(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const L=7n,D=6,K=8;
 const mod=(a,M)=>(a%M+M)%M;
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function inv(a,M){let x=0n,y=1n,b=M;a=mod(a,M);while(a){let q=b/a;[b,a]=[a,b%a];[x,y]=[y,x-q*y]}ck(b===1n,"inverse");return mod(x,M)}
 function pow(a,n,M){a=mod(a,M);let b=1n;while(n){if(n%2n)b=b*a%M;a=a*a%M;n/=2n}return b}
 function bin(x,k){let a=1n;for(let i=1;i<=k;i++){let b=a*BigInt(x-i+1);ck(b%BigInt(i)===0n,"binomial");a=b/BigInt(i)}return a}
 function indices(d){let a=[];for(let i=0;i<d;i++)for(let j=0;j<d-i;j++)a.push([i,j]);return a}
 function rank(A){let B=A.map(r=>r.map(a=>Number(mod(a,L)))),n=0;for(let j=0;j<B[0].length&&n<B.length;j++){let i=n;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[n],B[i]]=[B[i],B[n]];let u=Number(inv(BigInt(B[n][j]),L));for(let k=j;k<B[n].length;k++)B[n][k]=u*B[n][k]%7;for(let i=n+1;i<B.length;i++){let c=B[i][j];for(let k=j;k<B[i].length;k++)B[i][k]=(B[i][k]-c*B[n][k]%7+7)%7}n++}return n}
 function geom(v){let S=[],set=new Set();for(let [i,j] of indices(K+1))for(let x=-K;x<=K;x++)if(0<=4*x+v[0]*i+v[1]*j&&4*x+v[0]*i+v[1]*j<K)for(let d of [0,1]){let key=[x+d,i,j].join(",");if(!set.has(key)){set.add(key);S.push([x+d,i,j])}}return S}
 const T=indices(3),Aidx=[];for(let r=0;2*r<D;r++)for(let [i,j] of indices(D-2*r))Aidx.push([r,i,j]);
 function Arows(S){return Aidx.map(([r,i,j])=>S.map(([x,y,z])=>bin(x,r)*bin(y,i)*bin(z,j)))}
 function leading(S,t,u,w){return T.map(([b,c])=>S.map(([x,y,z])=>{let s=0n;for(let r=0;2*r<=D-b-c;r++)for(let i=0;i<=D-b-c-2*r;i++){let j=D-b-c-2*r-i;s+=bin(x,r)*bin(y,b+i)*bin(z,c+j)*bin(b+i,b)*bin(c+j,c)*t**BigInt(r)*u**BigInt(i)*w**BigInt(j)}return mod(s,L)}))}
 function root(a,p,h){let x=0n;while(x<L&&pow(x,BigInt(p),L)!==mod(a,L))x++;ck(x>0n&&x<L,"root mod L");let M=L;for(let i=1;i<h;i++){let next=M*L,found=[];for(let j=0n;j<L;j++)if(pow(x+j*M,BigInt(p),next)===mod(a,next))found.push(x+j*M);ck(found.length===1,"Hensel");x=found[0];M=next}return x}
 let rankGrid=0,fullRankGrid=0,fixtures=[],polyRanks=[];
 for(let v of [[0,1],[2,1],[0,-1],[-2,1]]){
  let S=geom(v),A=Arows(S);let ar=rank(A);ck(ar===34,"polynomial rank");polyRanks.push(ar);
  for(let t=0n;t<L;t++)for(let u=0n;u<L;u++)for(let w=0n;w<L;w++){
   let k=rank([...A,...leading(S,t,u,w)]);rankGrid++;if(k===40)fullRankGrid++;
   if(t!==0n&&(u!==0n||w!==0n))ck(k===40,"nonzero leading full rank");
  }
  for(let [p,q,r,k] of [[5,11,3,3],[11,5,7,7],[13,17,5,5],[17,19,3,6]]){
   let Q=L**BigInt(k),b=1n+Q,cunit=7n*b-1n,c=cunit*L**BigInt(2*k/r),prec=2*k+3,M0=L**BigInt(prec),target=c**BigInt(r)-b**BigInt(q),a=root(target,p,prec),cop=b*cunit;
   a+=M0*mod((1n-a)*inv(M0,cop),cop)+M0*cop;
   let X=a**BigInt(p),Y=b**BigInt(q),Z=c**BigInt(r);
   ck(gcd(a,b)===1n&&gcd(a,c)===1n&&gcd(b,c)===1n,"primitive bases");ck(mod(X+Y-Z,M0)===0n&&X+Y!==Z,"local not exact");
   let modN=L**BigInt(2*k+1),z=mod(-X*inv(Y,modN),modN),w=mod(Y,modN);
   ck((z-1n)%(Q**2n)===0n&&(w-1n)%Q===0n,"precision");
   let t=mod((z-1n)/(Q**2n),L),u=mod((w-1n)/Q,L);ck(t===1n&&u===BigInt(q)%L&&u!==0n,"leading units");
   ck(rank([...A,...leading(S,t,u,u)])===40,"leading rank");
   let exponents=[...Array(34).fill(0),...T.map(([i,j])=>k*(D-i-j)).sort((a,b)=>a-b)];
   fixtures.push({v,p,q,r,k,columns:S.length,rows:40,leadingRank:40,smithValuationsFromLemma:exponents,determinantalValuationFromLemma:exponents.reduce((a,b)=>a+b,0)});
  }
 }
 return {status:"PASS",rankGrid,fullRankGrid,polyRanks,fixtureCount:fixtures.length,fixtures,scope:"leading rank and primitive congruence only; direct row subtraction not included or certified"};
}
console.log(JSON.stringify(auditF65(),null,2));

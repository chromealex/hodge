// Exact cyclotomic critical-value products, with inherited certified Manin vector.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 const canon=(c,d)=>{let k=1024;for(let u=1;u<32;u+=2)k=Math.min(k,32*mod(c*u,32)+mod(d*u,32));return k};
 const P=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(Math.floor(i/32),i%32)))].sort((a,b)=>a-b);
 const I=new Map(P.map((x,i)=>[x,i])),idx=Array.from({length:1024},(_,i)=>I.get(canon(i>>5,i%32)));
 const vec=[-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1];
 function sym(a,b){a=mod(a,b);const g=gcd(a,b);a/=g;b/=g;let h0=0,h1=1,k0=1,k1=0,out=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];let h=q*h1+h0,k=q*k1+k0,det=h*k1-h1*k;ok(Math.abs(det)===1,"edge");out+=vec[idx[32*mod(det*k,32)+mod(k1,32)]];[h0,h1,k0,k1]=[h1,h,k1,k]}return out}
 function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 function determinant(A){let n=A.length,prev=1n,sgn=1n;for(let j=0;j<n-1;j++){let i=j;while(i<n&&A[i][j]===0n)i++;if(i===n)return 0n;if(i!==j){[A[i],A[j]]=[A[j],A[i]];sgn=-sgn}let a=A[j][j];for(let i=j+1;i<n;i++){for(let k=j+1;k<n;k++){let v=A[i][k]*a-A[i][j]*A[j][k];ok(v%prev===0n,"Bareiss exact division");A[i][k]=v/prev}A[i][j]=0n}prev=a}return sgn*A[n-1][n-1]}
 function bgcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a}
 const pow=(a,n,m)=>{let r=1;while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r};
 const bmod=(x,m)=>(x%m+m)%m;
 function inv(a,m){let b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}ok(a===1n,"inverse");return bmod(u,m)}
 function factor(n){let out=[];for(let q=2n;q*q<=n;q+=(q===2n?1n:2n)){if(n%q===0n){let e=0;while(n%q===0n){n/=q;e++}out.push([String(q),e])}}if(n>1n)out.push([String(n),1]);return out}
 const v2=x=>{let v=0;while(x%2n===0n){v++;x/=2n}return v};
 let results=[];
 for(const [D,p] of [[34,5],[210,13]]){
 const disc=4*D,chi=Array.from({length:disc},(_,u)=>u).filter(u=>gcd(u,disc)===1).map(u=>[u,jac(disc,u)]),cache=new Map();
 function twist(a,b){a=mod(a,b);let g=gcd(a,b);a/=g;b/=g;let key=a+"/"+b;if(cache.has(key))return cache.get(key);let v=chi.reduce((s,[u,v])=>s+v*sym(a*disc+u*b,b*disc),0);cache.set(key,v);return v}
 ok(sym(0,1)===1&&twist(0,1)===0,"symbol normalization");
 const delta=64n*BigInt(D)**6n,deltaK=-64n*BigInt(D/2)**6n;
 ok(v2(delta)===12&&2*v2(deltaK)===12&&deltaK*64n===-delta,"discriminants after Gaussian scaling");
 let product=1n,levels=[];
 for(let n=1;n<=2;n++){
  let m=p**n,f=m*p,h=m/p,d=m-h;
  let logs=new Map(),w=1;for(let j=0;j<m;j++){logs.set(w,j);w=w*(1+p)%f}ok(logs.size===m,"principal unit order");
  let iv=Array.from({length:m},(_,i)=>i).find(i=>(p-1)*i%m===1);
  let bins=Array(m).fill(0);
  for(let a=1;a<f;a++)if(a%p){let j=mod(logs.get(pow(a,p-1,f))*iv,m);bins[j]+=twist(a,f)}
  ok(bins.reduce((a,b)=>a+b,0)===0,"central sum");
  const reduced=bins.slice(0,d).map((b,j)=>b-bins[d+j%h]);
  const A=Array.from({length:d},()=>Array(d).fill(0n));
  for(let j=0;j<d;j++)for(let k=0;k<d;k++){let z=(j+k)%m,v=BigInt(reduced[k]);if(z<d)A[z][j]+=v;else for(let u=0;u<p-1;u++)A[z-d+u*h][j]-=v}
  let rawNorm=determinant(A),den=16n**BigInt(d)*BigInt(p*p);
  ok(rawNorm>0n,"positive norm");
  let g=bgcd(rawNorm,den),num=rawNorm/g;den/=g;
  ok(num%BigInt(p)!==0n&&den%BigInt(p)!==0n,"p-unit");
  ok((num-den)%BigInt(m)===0n,"adjacent norm congruence");
  let modulus=BigInt(p)**3n;
  product=bmod(product*bmod(num,modulus)*inv(bmod(den,modulus),modulus),modulus);
  let two=2n**BigInt(m-1),R=bmod(two*product,modulus),U=bmod(two*product*product,modulus);
  ok(U%BigInt(p)===1n,"relative unit residue");
  let record={n,conductor:f,dimension:d,rawNorm:String(rawNorm),adjacentRatio:[String(num),String(den)],adjacentModP3:String(bmod(num*inv(bmod(den,modulus),modulus),modulus)),cumulativeModP3:String(product),oneBranchRModP3:String(R),relativeKModP3:String(U),rawBins:n===1?bins:undefined};
  if(n===1){
   ok(den===1n&&num===(p===5?121n:6876568063755625n),"exact first layer");
   record.factorization=factor(num);
   record.relativeKExact=String(two*num*num);
   ok(two*num*num>1n,"nonidentity of actual relative unit");
   ok(record.relativeKExact===(p===5?"234256":"193688323422059665222777729600000000"),"first K layer");
   ok(U%BigInt(p*p)===(p===5?6n:92n),"first K layer mod p^2");
  }else{
   ok(den===1n,"second adjacent integral");
   ok(product===(p===5?71n:365n)&&U===(p===5?106n:1444n),"second layer residues");
  }
  levels.push(record);
 }
 results.push({D,p,symbols:cache.size,levels});
 }
 return {status:"PASS",results};
}
console.log(JSON.stringify(verify(),null,2));

// Exact primitive cyclotomic norms of unregularized modular-symbol sums for E34.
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
 const D=34,p=5,disc=136,chi=Array.from({length:disc},(_,u)=>u).filter(u=>gcd(u,disc)===1).map(u=>[u,jac(disc,u)]);
 const cache=new Map();
 function twist(a,b){a=mod(a,b);let g=gcd(a,b);a/=g;b/=g;let key=a+"/"+b;if(cache.has(key))return cache.get(key);let v=chi.reduce((s,[u,v])=>s+v*sym(a*disc+u*b,b*disc),0);cache.set(key,v);return v}
 ok(sym(0,1)===1&&twist(0,1)===0,"symbol normalization");
 function determinant(A){let n=A.length,prev=1n,sgn=1n;for(let j=0;j<n-1;j++){let i=j;while(i<n&&A[i][j]===0n)i++;if(i===n)return 0n;if(i!==j){[A[i],A[j]]=[A[j],A[i]];sgn=-sgn}let a=A[j][j];for(let i=j+1;i<n;i++){for(let k=j+1;k<n;k++){let v=A[i][k]*a-A[i][j]*A[j][k];ok(v%prev===0n,"Bareiss exact division");A[i][k]=v/prev}A[i][j]=0n}prev=a}return sgn*A[n-1][n-1]}
 function bgcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a}
 const pow=(a,n,m)=>{let r=1;while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r};
 const results=[];
 let product=[1n,1n];
 for(let n=1;n<=3;n++){
  let m=p**n,f=m*p,h=m/p,d=m-h;
  let logs=new Map(),w=1;for(let j=0;j<m;j++){logs.set(w,j);w=w*6%f}ok(logs.size===m,"principal unit order");
  let iv=Array.from({length:m},(_,i)=>i).find(i=>4*i%m===1);
  let bins=Array(m).fill(0);
  for(let a=1;a<f;a++)if(a%p){let j=mod(logs.get(pow(a,4,f))*iv,m);bins[j]+=twist(a,f)}
  const binGcd=bins.reduce((g,x)=>gcd(g,x),0);
  const reduced=bins.slice(0,d).map((b,j)=>b-bins[d+j%h]);
  const A=Array.from({length:d},()=>Array(d).fill(0n));
  for(let j=0;j<d;j++)for(let k=0;k<d;k++){let z=(j+k)%m,v=BigInt(reduced[k]);if(z<d)A[z][j]+=v;else for(let u=0;u<p-1;u++)A[z-d+u*h][j]-=v}
  let rawNorm=determinant(A),den=16n**BigInt(d)*25n;
  ok(rawNorm>0n,"positive norm from paired complex conjugates");
  let g=bgcd(rawNorm,den),num=rawNorm/g;den/=g;
  ok(num%5n!==0n&&den%5n!==0n,"5-unit");
  ok((num-den)%BigInt(m)===0n,"adjacent norm congruence");
  product=[product[0]*num,product[1]*den];g=bgcd(...product);product=product.map(x=>x/g);
  results.push({n,conductor:f,dimension:d,rawBinGcd:binGcd,rawNorm:String(rawNorm),adjacentRatio:[String(num),String(den)],cumulativeRatio:product.map(String),modulus:m,rawBins:n===1?bins:undefined})
 }
 return {status:"PASS",D,p,symbols:cache.size,results};
}
console.log(JSON.stringify(verify(),null,2));

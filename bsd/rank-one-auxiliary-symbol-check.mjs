// Exact rank-one ordinary measure moments, using the previously certified level-32 Manin vector.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 const pow=(a,n,m)=>{a=mod(a,m);let r=1;while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r};
 const inv=(a,m)=>{for(let x=1;x<m;x++)if(mod(a*x,m)===1)return x;throw Error("inverse")};
 const canon=(c,d)=>{let k=1024;for(let u=1;u<32;u+=2)k=Math.min(k,32*mod(c*u,32)+mod(d*u,32));return k};
 const P=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(Math.floor(i/32),i%32)))].sort((a,b)=>a-b);
 const I=new Map(P.map((x,i)=>[x,i])),idx=Array.from({length:1024},(_,i)=>I.get(canon(i>>5,i%32)));
 const vec=[-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1];
 function sym(a,b){a=mod(a,b);const g=gcd(a,b);a/=g;b/=g;let h0=0,h1=1,k0=1,k1=0,out=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];let h=q*h1+h0,k=q*k1+k0,det=h*k1-h1*k;ok(Math.abs(det)===1,"edge");out+=vec[idx[32*mod(det*k,32)+mod(k1,32)]];[h0,h1,k0,k1]=[h1,h,k1,k]}return out}
 function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 const D=3774,p=5,disc=4*D,chi=Array.from({length:disc},(_,u)=>u).filter(u=>gcd(u,disc)===1).map(u=>[u,jac(disc,u)]),cache=new Map();
 function twist(a,b){a=mod(a,b);let g=gcd(a,b);a/=g;b/=g;let key=a+"/"+b;if(cache.has(key))return cache.get(key);let v=chi.reduce((s,[u,v])=>s+v*sym(a*disc+u*b,b*disc),0);cache.set(key,v);return v}
 ok(sym(0,1)===1&&twist(0,1)===0,"central exact zero");
 let ap=0;for(let x=0;x<p;x++)ap-=jac(x*x*x-D*D*x,p);ok(ap===-2,"trace");
 let levels=[];
 for(let n=1;n<=2;n++){let M=p**n,pp=M*p,alpha=Array.from({length:M},(_,i)=>i).find(a=>mod(a-ap,p)===0&&mod(a*a-ap*a+p,M)===0),iv=inv(alpha,M),logs=new Map(Array.from({length:M},(_,j)=>[pow(1+p,j,pp),j])),bins=Array(M).fill(0);
 for(let a=1;a<pp;a++)if(a%p){let j=mod(logs.get(pow(a,p-1,pp))*inv(p-1,M),M),v=pow(iv,n+1,M)*twist(a,pp)-pow(iv,n+2,M)*twist(a,M);bins[j]=mod(bins[j]+v,M)}
 let moments=[0,1,2].map(k=>mod(bins.reduce((s,v,j)=>s+v*[1,j,j*(j-1)/2][k],0),M));ok(moments[0]===0,"mass");levels.push({n,alpha,moments,bins})
 }
 for(let i=0;i<p;i++)ok(mod(levels[1].bins.reduce((s,v,j)=>s+(j%p===i?v:0),p),p)===levels[0].bins[i],"compatibility");
 return {status:"PASS",D,p,ap,chiTerms:chi.length,symbols:cache.size,levels,canonicalC1Mod25:mod(levels[1].moments[1]*inv(16,25),25)};
}
console.log(JSON.stringify(verify(),null,2));

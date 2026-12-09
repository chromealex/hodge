// Exact first two primitive-character levels of signed CM p-adic L-functions.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 const canon=(c,d)=>{let k=1024;for(let u=1;u<32;u+=2)k=Math.min(k,32*mod(c*u,32)+mod(d*u,32));return k};
 const P=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(Math.floor(i/32),i%32)))].sort((a,b)=>a-b);
 const I=new Map(P.map((x,i)=>[x,i])),idx=Array.from({length:1024},(_,i)=>I.get(canon(i>>5,i%32)));
 const vec=[-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1];
 function sym(a,b){a=mod(a,b);const g=gcd(a,b);a/=g;b/=g;let h0=0,h1=1,k0=1,k1=0,out=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];let h=q*h1+h0,k=q*k1+k0,det=h*k1-h1*k;ok(Math.abs(det)===1,"edge");out+=vec[idx[32*mod(det*k,32)+mod(k1,32)]];[h0,h1,k0,k1]=[h1,h,k1,k]}return out}
 function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 const pow=(a,n,m)=>{let r=1;while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r};
 const choose=(a,b)=>{if(a<b)return 0;let r=1;for(let j=1;j<=b;j++)r=r*(a-j+1)/j;return Math.round(r)};
 function lucas(j,k,p){let r=1;while(j||k){r=mod(r*choose(j%p,k%p),p);j=Math.floor(j/p);k=Math.floor(k/p)}return r}
 const results=[];
 for(let [D,p] of [[34,3],[34,7],[34,11],[210,11],[34,19],[210,19]]){
 const disc=4*D,chi=Array.from({length:disc},(_,u)=>u).filter(u=>gcd(u,disc)===1).map(u=>[u,jac(disc,u)]);
 const twist=(a,b)=>chi.reduce((s,[u,v])=>s+v*sym(a*disc+u*b,b*disc),0);
 ok(twist(0,1)===0,"central exact zero");
 let ap=0;for(let x=0;x<p;x++)ap-=jac(x*x*x-D*D*x,p);ok(ap===0&&gcd(p,2*D)===1,"supersingular");
 const rows=[];
 for(let n=1;n<=2;n++){
 let m=p**n,pp=m*p,logs=new Map(),w=1;for(let j=0;j<m;j++){logs.set(w,j);w=w*(1+p)%pp}ok(logs.size===m,"principal units");
 let iv=Array.from({length:m},(_,i)=>i).find(i=>(p-1)*i%m===1),bins=Array(m).fill(0);
 for(let a=1;a<pp;a++)if(a%p){let j=mod(logs.get(pow(a,p-1,pp))*iv,m);bins[j]+=twist(a,pp)}
 const start=n===1?0:p-1,degree=(p-1)*p**(n-1);
 const moment=k=>mod(bins.reduce((s,v,j)=>s+mod(v,p)*lucas(j,k,p),0),p);
 const raw=Array.from({length:start+3},(_,k)=>moment(k));
 ok(raw.slice(0,start).every(x=>x===0),"signed polynomial divisibility");
 const inverse16=Array.from({length:p},(_,i)=>i).find(i=>16*i%p===1);
 const coeff=start+2<degree?mod((n===1?-1:1)*raw[start+2]*inverse16,p):null;
 rows.push({n,sign:n===1?"+":"-",rawMoments:raw,signedC2:coeff,binCount:m,exactSymbols:pp-m});
 }
 results.push({D,p,ap,rows});
 }
 return {status:"PASS",results}
}
console.log(JSON.stringify(verify(),null,2));

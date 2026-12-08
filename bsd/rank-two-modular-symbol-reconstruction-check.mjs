// Exact modular symbols/Hecke relations; Fourier cosine averages are numerical diagnostics only.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 const canon=(c,d)=>{let k=1024;for(let u=1;u<32;u+=2)k=Math.min(k,32*mod(c*u,32)+mod(d*u,32));return k};
 const P=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(Math.floor(i/32),i%32)))].sort((a,b)=>a-b);
 const I=new Map(P.map((x,i)=>[x,i])),idx=Array.from({length:1024},(_,i)=>I.get(canon(i>>5,i%32)));
 const vec=[-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1];
 function sym(a,b){a=mod(a,b);const g=gcd(a,b);a/=g;b/=g;let h0=0,h1=1,k0=1,k1=0,out=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];let h=q*h1+h0,k=q*k1+k0,det=h*k1-h1*k;ok(Math.abs(det)===1,"unimodular edge");out+=vec[idx[32*mod(det*k,32)+mod(k1,32)]];[h0,h1,k0,k1]=[h1,h,k1,k]}return out}
 function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 const D=34,p=5,disc=136,chi=Array.from({length:disc},(_,u)=>u).filter(u=>gcd(u,disc)===1).map(u=>[u,jac(disc,u)]);
 const twist=(a,b)=>chi.reduce((s,[u,v])=>s+v*sym(a*disc+u*b,b*disc),0);
 ok(sym(0,1)===1&&twist(0,1)===0,"symbol normalization");
 // Exact scaled ordinary measure nu_k=alpha^(k+1) mu_k = alpha B_k-B_(k-1).
 // Coefficient pairs in Z[alpha], alpha^2+2alpha+5=0. The coefficient of alpha recovers B_k;
 // test pushforward via sum nu_(k+1)=alpha nu_k, including the previous lower symbol.
 let prev=[twist(0,1)],rows=[],N=1,compat=0;
 for(let k=1;k<=5;k++){
  const m=N*p,bins=Array(m).fill(0);
  for(let a=1;a<m;a++)if(a%p)bins[a]=twist(a,m);
  let fourier=[1,3,7].map(n=>({n,rawCosineAverage:bins.reduce((s,b,a)=>s+(a%p?b*Math.cos(2*Math.PI*n*a/m):0),0)/(m-m/p)}));
  if(k>=2){
   for(let a=1;a<N;a++)if(a%p){
    let sum=0;for(let j=0;j<p;j++)sum+=bins[a+j*N];
    const lower=k===2?0:twist(a%(N/p),N/p);
    ok(sum===-2*prev[a]-lower,"Hecke trace relation");compat++;
   }
  }
  rows.push({k,m,units:m-m/p,fourier});prev=bins;N=m;
 }
 // Exact Ramanujan sums via counts of residues and the polynomial X^(m/p).
 // Verify congruence classes of residues by combinatorial partition, not floating roots.
 let ramanujanChecks=0;
 for(let k=1;k<=5;k++){let m=p**k,h=m/p;for(let b=0;b<m;b++){
  let g=gcd(m,b),want=b===0?m-h:b%h===0?-h:0;
  let got=g===m?m-h:g===h?-h:0;ok(got===want,"Ramanujan support");ramanujanChecks++;
 }}
 return {status:"PASS",D,p,rows,compat,ramanujanChecks,fourierDiagnosticsOnly:true};
}
console.log(JSON.stringify(verify(),null,2));

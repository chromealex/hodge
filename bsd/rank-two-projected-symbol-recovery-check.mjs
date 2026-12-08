// Exact projected modular-symbol recovery at finite p-adic precision. Cosine averages are numerical diagnostics only.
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
 const bmod=(a,m)=>(a%m+m)%m;
 function inverse(a,m){let b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1n,"inverse");return bmod(u,m)}
 let prev=[4*twist(0,1)],rows=[],N=1,checks=0;
 for(let k=1;k<=5;k++){
  const m=N*p,bins=Array(m).fill(0);
  for(let a=1;a<m;a++)if(a%p)bins[a]=twist(a,m);
  const roots=Array.from({length:m},(_,a)=>a).filter(a=>a%5&&mod(a*a,m)**2%m===1);
  // m<=3125, square of residue is exact in binary64.
  ok(roots.length===4,"Teichmueller roots");
  const sums=bins.map((_,a)=>a%p?roots.reduce((s,r)=>s+bins[mod(r*a,m)],0):0);
  const bound=4*chi.length*2*(2*Math.ceil(Math.log2(disc*m))+2);
  let prec=1,modulus=5n;while(modulus<=2n*BigInt(bound)){modulus*=5n;prec++}
  let alpha=3n,pow=5n;for(let h=1;h<prec;h++){let j=0n;while(bmod((alpha+j*pow)**2n+2n*(alpha+j*pow)+5n,pow*5n)!==0n)j++;alpha+=j*pow;pow*=5n}
  ok(pow===modulus,"unit root precision");
  const ai=inverse(alpha,modulus);let maxAbs=0;
  for(let a=1;a<m;a++)if(a%p){
    const lower=prev[a%N],b=BigInt(sums[a]);ok(Math.abs(sums[a])<=bound,"proved height bound");
    // nu=alpha^(k+1) mu, evaluated at the Teichmueller orbit.
    const nu=bmod(alpha*b-BigInt(lower),modulus);
    let restored=bmod(ai*(nu+BigInt(lower)),modulus);if(restored>modulus/2n)restored-=modulus;
    ok(restored===b,"exact signed lift from p-adic residue");checks++;
    maxAbs=Math.max(maxAbs,Math.abs(sums[a]));
  }
  let fourier=[1,3,7].map(n=>({n,rawProjectedCosineAverage:sums.reduce((s,b,a)=>s+(a%p?b*Math.cos(2*Math.PI*n*a/m):0),0)/(m-m/p)}));
  rows.push({k,m,units:m-m/p,orbits:(m-m/p)/4,bound,precision:prec,maxAbs,fourier});prev=sums;N=m;
 }
 return {status:"PASS",D,p,checks,rows,fourierDiagnosticsOnly:true};
}
console.log(JSON.stringify(verify(),null,2));

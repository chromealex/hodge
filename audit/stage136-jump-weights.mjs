// Stage 136: exact arithmetic for the jump pairing and real Fourier constraints.
function audit(){
 const check=(b,m)=>{if(!b)throw Error(m)};
 // doubled real part of zeta^n for zeta=e^(pi i/3)
 const re2=[2,1,-1,-2,-1,1];
 const a=Array.from({length:3},(_,j)=>Array.from({length:5},(_,i)=>re2[(i*(j+1))%6]));
 const sub=(u,v)=>u.map((x,i)=>x-v[i]);
 check(sub(a[0],a[1]).join()==="0,2,0,-4,0","first constraint");
 check(sub(a[0],a[2]).join()==="0,3,-3,0,-3","second constraint");
 // m_j=j!/(6^j K_j); use the common denominator 13824.
 const num=[4n,1n,1n,3n,1n],den=[27n,6n,18n,256n,512n];
 const b=[1n,-4n,6n,-4n,1n],w=[1n,-27n,64n,-27n,1n];
 for(let j=0;j<5;j++)check(3456n*b[j]*num[j]*num[4-j]===w[j]*den[j]*den[4-j],"jump pairing weights");
 check(w.reduce((s,x)=>s+x,0n)===12n,"weight sum");
 return {status:"PASS",doubleRealFourier:a,constraints:[sub(a[0],a[1]),sub(a[0],a[2])],pairingWeights:w.map(String),sum:"12"};
}
console.log(JSON.stringify(audit(),null,2));

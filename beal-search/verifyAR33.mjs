// AR33 exact BigInt cyclotomic regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const abs=x=>x<0n?-x:x;
 const mod=(a,m)=>(a%m+m)%m;
 function ord(a,p){let t=mod(a,p),k=1;while(t!==1n){t=mod(t*a,p);k++;assert(k<=Number(p),"order")}return k}
 function ring(p){
  const n=p-1;
  const one=Array(n).fill(0n);one[0]=1n;
  function zpow(k){k=((k%p)+p)%p;if(k===n)return Array(n).fill(-1n);let a=Array(n).fill(0n);a[k]=1n;return a}
  const eq=(a,b)=>a.every((x,i)=>x===b[i]);
  const scale=(a,k)=>a.map(x=>x*k);
  const add=(a,b)=>a.map((x,i)=>x+b[i]);
  const sub=(a,b)=>a.map((x,i)=>x-b[i]);
  function mul(a,b,M=0n){const t=Array(2*n-1).fill(0n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)t[i+j]+=a[i]*b[j];for(let i=t.length-1;i>=n;i--){const c=t[i];for(let j=1;j<=n;j++)t[i-j]-=c}const r=t.slice(0,n);return M?r.map(x=>mod(x,M)):r}
  function auto(a,k){let r=Array(n).fill(0n);for(let j=0;j<n;j++)r=add(r,scale(zpow(k*j),a[j]));return r}
  const bar=a=>auto(a,p-1);
  function norm(a){let r=one;for(let i=1;i<p;i++)r=mul(r,auto(a,i));assert(r.slice(1).every(x=>x===0n),"rational norm");return r[0]}
  function pow(a,e,M=0n){let r=one;while(e){if(e&1n)r=mul(r,a,M);e>>=1n;if(e)a=mul(a,a,M)}return r}
  return {n,one,zpow,eq,scale,add,sub,mul,auto,bar,norm,pow};
 }
 let alphaChecks=0,ramified=0,unramified=0,normChecks=0,congruence=0,nonzero=0,residueGroups=0,residueElements=0,torsionChecks=0,exceptionalTorsion=0,normBounds=0,minkowski=0,integerContradictions=0;
 const summaries=[];
 for(const p of [3,5,7,11,13]){
 const R=ring(p),{n,one,zpow,eq,scale,add,sub,mul,bar,norm,pow}=R;
 const z=zpow(1),lambda=sub(one,z),f=ord(2n,BigInt(p)),g=n/f,T=f%2===0?2n**BigInt(f/2)+1n:2n**BigInt(f)-1n;
 assert(norm(lambda)===BigInt(p),"ramification norm");
 for(let s=2n;s<=6n;s++){const U=2n**s;
 for(let A=3n;A<U;A+=2n){
 const d=U-A,e=d%BigInt(p)===0n?1:0;
 const num=sub(scale(one,U),scale(z,A));
 // p/(1-zeta)=sum_{i=0}^{p-2}(p-1-i)zeta^i.
 const a=e?add(scale(one,A),Array.from({length:n},(_,i)=>(d/BigInt(p))*BigInt(p-1-i))):num;
 assert(eq(e?mul(a,lambda):a,num),"integral normalized alpha");alphaChecks++;if(e)ramified++;else unramified++;
 const Q=(U**BigInt(p)-A**BigInt(p))/d;assert(norm(a)===Q/(e?BigInt(p):1n),"exact norm");normChecks++;
 const theta=e?scale(z,-1n):zpow(2),delta=sub(a,mul(theta,bar(a)));
 assert(delta.every(x=>x%U===0n),"ratio congruence");congruence++;
 assert(delta.some(x=>x!==0n),"ratio not equal");nonzero++;
 assert(norm(a)%2n===1n,"unit at 2");
 }}
 // Verify the exact norm estimate on integral numerator differences,
 // equivalent to the fractional norm-one estimate for gamma/bar(gamma).
 for(let i=1n;i<=6n;i++)for(let j=1;j<p;j++){
 const gamma=add(scale(one,i+1n),scale(zpow(j),i)),N=abs(norm(gamma));assert(N>0n,"gamma norm");
 for(const sign of [-1n,1n]){const eta=scale(zpow(j),sign),D=sub(gamma,mul(eta,bar(gamma)));
 assert(abs(norm(D))<=2n**BigInt(n)*N,"CM norm bound");normBounds++}
 }
 const sizes=[];
 for(const M of p<=7?[2n,4n]:[2n]){
 const elems=[];const m=Number(M),total=m**n;
 for(let k=0;k<total;k++){
 let t=k;const a=Array(n);for(let i=0;i<n;i++){a[i]=BigInt(t%m);t=Math.floor(t/m)}
 if(eq(mul(a,bar(a),M),one))elems.push(a);
 }
 const expected=T**BigInt(f%2===0?g:g/2);
 if(M===2n)assert(BigInt(elems.length)===expected,"norm-one group size");
 else {let k=BigInt(elems.length);while(k%2n===0n)k/=2n;assert(expected%k===0n,"odd part of lift group");}
 for(const q of [3n,5n,7n,11n,13n,17n,31n]){
 if(q===BigInt(p))continue;let torsion=0;
 for(const a of elems)if(eq(pow(a,q,M),one))torsion++;
 if(T%q!==0n)assert(torsion===1,"qth-power injectivity");
 else if(M===2n){assert(torsion>1,"real local exception");exceptionalTorsion++}
 torsionChecks++;
 }
 residueGroups++;residueElements+=elems.length;sizes.push({modulus:Number(M),normOne:elems.length});
 }
 for(const q of [3n,5n,7n,11n,13n,17n,31n])if(q!==BigInt(p)){
 assert(2n**((q-2n)*BigInt(n))>BigInt(p),"integer norm contradiction");integerContradictions++}
 summaries.push({p,f,T:Number(T),sizes});
 }
 function factorial(n){let a=1n;for(let i=2n;i<=n;i++)a*=i;return a}
 for(const [p,sqrtUpper,M] of [[3n,2n,2n],[5n,12n,2n],[7n,130n,5n]]){
 const n=p-1n;assert(sqrtUpper**2n>p**(p-2n),"sqrt upper");
 // (4/3)^(n/2)*n!/n^n*sqrtUpper <= M, strict because pi>3.
 assert(4n**(n/2n)*factorial(n)*sqrtUpper<=M*3n**(n/2n)*n**n,"Minkowski bound");minkowski++;
 }
 assert(2n**BigInt(ord(2n,7n))===8n&&3n**BigInt(ord(3n,7n))===729n,"small prime ideal norms");
 assert(ramified>0&&unramified>0&&exceptionalTorsion>0,"branch coverage");
 return {status:"PASS",alphaChecks,ramified,unramified,normChecks,congruence,nonzero,residueGroups,residueElements,torsionChecks,exceptionalTorsion,normBounds,minkowski,integerContradictions,summaries};
}
console.log(JSON.stringify(verify(),null,2));

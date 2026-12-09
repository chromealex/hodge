// AR34 exact BigInt cyclotomic regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function order(a,p){let t=mod(a,p),k=1;while(t!==1n){t=mod(t*a,p);k++;assert(k<=Number(p),"order")}return k}
 function ring(p){
  const n=p-1,one=Array(n).fill(0n);one[0]=1n;
  const zpow=k=>{k=((k%p)+p)%p;if(k===n)return Array(n).fill(-1n);let a=Array(n).fill(0n);a[k]=1n;return a};
  const eq=(a,b)=>a.every((x,i)=>x===b[i]),scale=(a,k)=>a.map(x=>x*k),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);
  function mul(a,b,M=0n){const t=Array(2*n-1).fill(0n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)t[i+j]+=a[i]*b[j];for(let i=t.length-1;i>=n;i--){const c=t[i];for(let j=1;j<=n;j++)t[i-j]-=c}const r=t.slice(0,n);return M?r.map(x=>mod(x,M)):r}
  function auto(a,k){let r=Array(n).fill(0n);for(let j=0;j<n;j++)r=add(r,scale(zpow(k*j),a[j]));return r}
  const bar=a=>auto(a,p-1);
  function norm(a){let r=one;for(let i=1;i<p;i++)r=mul(r,auto(a,i));assert(r.slice(1).every(x=>x===0n),"rational norm");return r[0]}
  function pow(a,e,M){let r=one;while(e){if(e&1n)r=mul(r,a,M);e>>=1n;if(e)a=mul(a,a,M)}return r}
  return {n,one,zpow,eq,scale,add,sub,mul,bar,norm,pow};
 }
 let ratios=0,ramified=0,pModulus=0,groups=0,groupElements=0,torsion=0,normFixtures=0,kummer=0,contradictions=0;
 const summaries=[];
 for(const p of [3,5,7]){
 const R=ring(p),{n,one,zpow,eq,scale,add,sub,mul,bar,norm,pow}=R,z=zpow(1),rho=scale(zpow(-1),-1n);
 for(let U=3n;U<=32n;U++)for(let A=2n;A<U;A++){
 if(gcd(U,A)!==1n)continue;const d=U-A,e=d%BigInt(p)===0n,raw=sub(scale(one,U),scale(z,A));
 const alpha=e?add(scale(one,A),Array.from({length:n},(_,i)=>(d/BigInt(p))*BigInt(p-1-i))):raw;
 assert(eq(e?mul(alpha,sub(one,z)):alpha,raw),"alpha normalization");if(e)ramified++;
 const thetaA=e?rho:one,thetaU=mul(thetaA,zpow(2));
 const deltaA=sub(alpha,mul(thetaA,bar(alpha))),deltaU=sub(alpha,mul(thetaU,bar(alpha)));
 assert(deltaA.every(x=>x%A===0n)&&deltaU.every(x=>x%U===0n)&&deltaA.some(x=>x!==0n)&&deltaU.some(x=>x!==0n),"two exact congruences");
 if(U%BigInt(p)===0n||A%BigInt(p)===0n){assert(!e,"ramified modulus no normalization");pModulus++}
 const Q=(U**BigInt(p)-A**BigInt(p))/d;assert(norm(alpha)===Q/(e?BigInt(p):1n)&&gcd(Q,U*A)===1n,"norm and coprimality");ratios++;
 const N=norm(alpha);const abs=x=>x<0n?-x:x;
 assert(abs(norm(deltaA))<=2n**BigInt(n)*N&&abs(norm(deltaU))<=2n**BigInt(n)*N,"archimedean norm");normFixtures+=2;
 }
 for(const l of [2,3,5]){
 const f=l===p?0:order(BigInt(l),BigInt(p)),T=l===p?2n:f%2===0?BigInt(l)**BigInt(f/2)+1n:BigInt(l)**BigInt(f)-1n;
 for(const a of p===3?[1,2]:[1]){
 const M=BigInt(l)**BigInt(a),total=Number(M)**n;if(total>100000)continue;
 let xs=[];
 for(let k=0;k<total;k++){let t=k;const x=Array(n).fill(0n).map(()=>{let d=t%Number(M);t=Math.floor(t/Number(M));return BigInt(d)});if(eq(mul(x,bar(x),M),one))xs.push(x)}
 if(l!==p&&a===1)assert(BigInt(xs.length)===T**BigInt(f%2===0?n/f:n/(2*f)),"local count");
 if(l===p){let odd=BigInt(xs.length);while(odd%BigInt(p)===0n)odd/=BigInt(p);assert(odd===1n||odd===2n,"ramified prime group");}
 for(const q of [3n,5n,7n,11n,13n])if(q!==BigInt(p)&&q!==BigInt(l)&&T%q!==0n){assert(xs.filter(x=>eq(pow(x,q,M),one)).length===1,"good prime injection");torsion++}
 groups++;groupElements+=xs.length;summaries.push({p,l,a,count:xs.length});
 }}
 for(const q of [3n,5n,7n,11n,13n])if(q!==BigInt(p)){assert(2n**((q-2n)*BigInt(n))>BigInt(p),"integer contradiction");contradictions++}
 // Exact squared-magnitude difference |u-A*zeta^-2|^2-|u-A|^2
 // = u*A*(2-zeta^2-zeta^-2). Verify the coefficient factor is nonzero.
 assert(sub(scale(one,2n),add(zpow(2),zpow(-2))).some(x=>x!==0n),"nontrivial Kummer conjugate");kummer++;
 }
 assert(ramified>0&&pModulus>0&&torsion>0,"branch coverage");
 return {status:"PASS",ratios,ramified,pModulus,groups,groupElements,torsion,normFixtures,kummer,contradictions,summaries};
}
console.log(JSON.stringify(verify(),null,2));

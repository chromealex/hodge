import {readFileSync,writeFileSync} from 'node:fs';
function certificate(base){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const n=14;
 const mod=(a,p)=>(a%p+p)%p;
 const witnesses=[17,29,29],irreduciblePrimes=[5,7,31];
 function rabin(cs,p){
  const f=cs.map(x=>mod(x,p));const d=f.length-1;
  const trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a};
  const inv=x=>{for(let k=1;k<p;k++)if(mod(k*x,p)===1)return k;throw Error("inverse")};
  const rem=(a,b)=>{a=trim(a.map(x=>mod(x,p)));b=trim(b.map(x=>mod(x,p)));while(a.length>=b.length){const k=a.length-b.length,c=mod(a.at(-1)*inv(b.at(-1)),p);for(let i=0;i<b.length;i++)a[i+k]=mod(a[i+k]-c*b[i],p);trim(a)}return a};
  const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],p);return rem(c,f)};
  const pow=(a,e)=>{let r=[1];while(e){if(e%2)r=mul(r,a);a=mul(a,a);e=Math.floor(e/2)}return r};
  const gcd=(a,b)=>{while(b.length)[a,b]=[b,rem(a,b)];return a};
  let z=[0,1],witnesses=[];
  const factors=[];for(let i=2;i<=d;i++)if(d%i===0&&Array.from({length:i-2},(_,j)=>j+2).every(j=>i%j!==0))factors.push(i);
  for(let k=1;k<=d;k++){z=pow(z,p);if(factors.some(q=>d/q===k)){const w=z.slice();while(w.length<2)w.push(0);w[1]=mod(w[1]-1,p);const g=gcd(f,trim(w));check(g.length===1,"not irreducible");witnesses.push({power:k,gcdDegree:g.length-1})}}
  check(String(z)==="0,1","Frobenius identity");return witnesses;
 }
 function traceFromPolynomial(f,m){
  let p=[BigInt(f.length-1)];const d=f.length-1;
  for(let k=1;k<=m;k++){let s=0n;for(let j=1;j<k&&j<=d;j++)s+=f[d-j]*p[k-j];if(k<=d)s+=BigInt(k)*f[d-k];p.push(-s)}
  return p;
 }
 function field(f){
  const z=Array(n).fill(0n),one=z.slice();one[0]=1n;const v=z.slice();v[1]=1n;
  const scalar=a=>{let b=z.slice();b[0]=a;return b};
  const mul=(a,b)=>{const c=Array(2*n-1).fill(0n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)c[i+j]+=a[i]*b[j];for(let i=c.length-1;i>=n;i--)for(let j=0;j<n;j++)c[i-n+j]-=c[i]*f[j];return c.slice(0,n)};
  const add=(a,b)=>a.map((x,i)=>x+b[i]);
  const scale=(a,s)=>a.map(x=>x*s);
  const pow=(a,e)=>{let r=one;while(e){if(e%2)r=mul(r,a);a=mul(a,a);e=Math.floor(e/2)}return r};
  const trBasis=traceFromPolynomial(f,n-1);
  const trace=a=>a.reduce((s,x,i)=>s+x*trBasis[i],0n);
  const mat=a=>{let b=a;const M=Array.from({length:n},()=>[]);for(let i=0;i<n;i++){for(let j=0;j<n;j++)M[j].push(b[j]);b=mul(b,v)}return M};
  const det=A=>{A=A.map(r=>r.slice());let prev=1n,sign=1n;for(let k=0;k<n-1;k++){let i=A.findIndex((r,i)=>i>=k&&r[k]!==0n);if(i<0)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];sign=-sign}let a=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let w=a*A[i][j]-A[i][k]*A[k][j];check(w%prev===0n,"Bareiss");A[i][j]=w/prev}A[i][k]=0n}prev=a}return sign*A[n-1][n-1]};
  const norm=a=>det(mat(a));
  const tracePowers=a=>{let t=[14n],b=one;for(let k=1;k<=n;k++){b=mul(b,a);t.push(trace(b))}return t};
  const charpoly=a=>{const t=tracePowers(a),c=[1n];for(let k=1;k<=n;k++){let sum=0n;for(let j=1;j<=k;j++)sum+=c[k-j]*t[j];check(sum%BigInt(k)===0n,"Newton");c.push(-sum/BigInt(k))}return c};
  return {z,one,v,scalar,mul,add,scale,pow,trace,mat,det,norm,tracePowers,charpoly};
 }
 const models=[];
 let determinantChecks=0,traceChecks=0,projectiveChecks=0;
 for(const [i,m] of base.models.entries()){
  const f0=m.field_polynomial_descending.slice().reverse(),p=witnesses[i],roots=[];
  for(let x=0;x<p;x++)if(f0.reduceRight((s,c)=>mod(s*x+c,p),0)===0)roots.push(x);
  check(roots.length===1,"linear witness");
  const r=roots[0],g=Array(14).fill(0);g[13]=1;for(let k=13;k>=1;k--)g[k-1]=mod(f0[k]+r*g[k],p);check(mod(f0[0]+r*g[0],p)===0,"division");
  const recomposed=Array(15).fill(0);for(let k=0;k<14;k++){recomposed[k]=mod(recomposed[k]-r*g[k],p);recomposed[k+1]=mod(recomposed[k+1]+g[k],p)}check(recomposed.every((x,k)=>x===mod(f0[k],p)),"recomposition");
  const irr=rabin(f0,irreduciblePrimes[i]),factor=rabin(g,p);
  const f=f0.map(BigInt),K=field(f),v1=K.add(K.v,K.scalar(-1n)),T=K.tracePowers(v1);
  check(T[1]===-26n&&T[2]===26n&&K.norm(v1)===13n,"reference traces and norm");
  const cp0=K.charpoly(v1);
  // Compare Newton characteristic polynomial with det(tI-M)
  // at 15 distinct rational integer values, including nonrational controls.
  const tests=[K.one,K.v,v1,K.add(K.pow(K.v,2),K.scalar(3n))];
  for(const a of tests){
   const cp=K.charpoly(a),M=K.mat(a),t=K.tracePowers(a);
   let b=K.one;
   for(let k=1;k<=n;k++){b=K.mul(b,a);const C=K.mat(b);check(t[k]===C.reduce((s,r,i)=>s+r[i],0n),"matrix trace");traceChecks++}
   for(let x=-7;x<=7;x++){let v=BigInt(x),L=M.map((r,i)=>r.map((a,j)=>(i===j?v:0n)-a));check(cp.reduce((s,a)=>s*v+a,0n)===K.det(L),"determinant characteristic check");determinantChecks++}
  }
  const controls=[];
  for(const [name,z] of [["one",K.one],["negativeOne",K.scalar(-1n)],["two",K.scalar(2n)],["generator",K.v],["generatorMinusOne",v1]]){
   const N=K.norm(z),a=K.mul(v1,K.pow(z,14)),t=K.tracePowers(a);
   for(const sign of [1n,-1n]){
    const dif=Array.from({length:12},(_,i)=>t[i+1]-(sign*N)**BigInt(i+1)*T[i+1]);
    const pass=dif.every(x=>x===0n);check(pass===(["one","negativeOne","two"].includes(name)&&sign===1n),"control");
    let j=null;
    if(pass){let den=13n*N**13n,num=BigInt(m.j)*den+sign*t[13]-T[13]*N**13n;check(num%den===0n,"known j integral");j=String(num/den);check(j===String(m.j),"known j");}
    controls.push({name,sign:Number(sign),pass,firstNonzero:dif.findIndex(x=>x!==0n)+1,j});projectiveChecks++;
   }
  }
  // Rational u impossible from first two fixed moments:
  // 14*(T1/14)^2=T1^2/14, which differs from T2.
  check(T[1]*T[1]!==14n*T[2],"rational-u exclusion");
  models.push({name:m.name,j0:m.j,irreducibility:{p:irreduciblePrimes[i],checks:irr},cycle13:{p,root:r,quotientAscending:g,checks:factor},tracePowers:T.map(String),shiftedPolynomialDescending:cp0.map(String),controls});
 }
 return {status:"PASS",models,determinantChecks,traceChecks,projectiveChecks};
}
const base=JSON.parse(readFileSync(new URL('./results/descent13-12.json',import.meta.url),'utf8'));
const out=JSON.stringify(certificate(base),null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);

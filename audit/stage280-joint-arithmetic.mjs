// Stages 279–280: exact common-prime trace comparison and independent torus enumeration.
function audit(){
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
function pow(a,n,p){let r=1;while(n){if(n%2)r=r*a%p;a=a*a%p;n=Math.floor(n/2)}return r}
function count(p,z,brute){
const mod=x=>(x%p+p)%p;
const inv=Array.from({length:p},(_,a)=>a?pow(a,p-2,p):0);
const H=Array.from({length:p},()=>Array(p).fill(0));
for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let c=1;c<p;c++)H[a*b*c%p][(a+b+c)%p]++;
for(let u=1;u<p;u++){
 ck(H[u].reduce((s,v)=>s+v,0)===(p-1)**2,'triple total');
 for(let s=0;s<p;s++){let direct=0;for(let a=1;a<p;a++)for(let b=1;b<p;b++){const c=mod(s-a-b);if(c&&a*b*c%p===u)direct++}
 ck(direct===H[u][s],'independent triple count')}
}
let torus=0;
for(let u=1;u<p;u++)for(let s=0;s<p;s++)torus+=H[u][s]*H[inv[z]*inv[u]%p][mod(6-s)];
if(brute){let direct=0;
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let c=1;c<p;c++)for(let d=1;d<p;d++)for(let e=1;e<p;e++){
  const h=mod(6-a-b-c-d-e);
  if(h&&a*b*c*d*e*h%p===inv[z])direct++;
 }ck(direct===torus,'direct six-variable torus count')
}
const P=BigInt(p);let boundary=0n;
for(let k=1;k<=5;k++){
 const n=(P-1n)**BigInt(k)+(P-1n)*BigInt((-1)**k);
 ck(n%(P*(P-1n))===0n,'projective boundary divisibility');
 boundary+=BigInt([0,6,15,20,15,6][k])*n/(P*(P-1n));
}
const trace=BigInt(torus)+boundary-(1n+P+P**2n+P**3n+P**4n);
return {p,z,torus,boundary:Number(boundary),trace:Number(trace)};
}
const results=[];
for(const [p,T,U] of [[13,-6,79],[19,291,35],[37,1175,-179],[43,-1653,-484]]){
 const z1=1331*pow(8,p-2,p)%p,z2=125*pow(27,p-2,p)%p;
 ck(z1>1&&z2>1,'good reductions');
 const a=count(p,z1,p===13),b=count(p,z2,p===13);
 ck(a.trace===T&&b.trace===U,'trace replay');
 ck(BigInt(T)**2n!==BigInt(U)**2n,'twist-independent obstruction');
 ck(Math.abs(T)<=5*p*p&&Math.abs(U)<=5*p*p,'Weil bound');
 results.push({first:a,second:b});
}
return {status:'PASS',checks,results,tracePairs:results.length,bruteTorusChecks:2};
}

console.log(JSON.stringify(audit(),null,2));

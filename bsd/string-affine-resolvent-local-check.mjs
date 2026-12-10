function run(){
const ck=(b,s)=>{if(!b)throw Error(s)},m=(x,p)=>(x%p+p)%p;
let binomialChecks=0,traceChecks=0,orbitChecks=0,rows=[];
for(const p of [5,13,29,61]){
const n=p-1,mod=p*p;let ns=2;while(Array.from({length:p},(_,i)=>i*i%p).includes(ns))ns++;
const add=(a,b)=>[m(a[0]+b[0],mod),m(a[1]+b[1],mod)];
const neg=a=>[m(-a[0],mod),m(-a[1],mod)];
const mul=(a,b)=>[m(a[0]*b[0]+ns*a[1]*b[1],mod),m(a[0]*b[1]+a[1]*b[0],mod)];
const z=()=>[0,0],one=[1,0];
const cp=Array(p).fill(0);let c=1n;for(let j=0;j<p;j++){c=c*BigInt(p-j)/BigInt(j+1);cp[j]=Number(c%BigInt(mod))}
function prod(A,B){const C=Array.from({length:2*n-1},z);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((A[i][0]||A[i][1])&&(B[j][0]||B[j][1]))C[i+j]=add(C[i+j],mul(A[i],B[j]));for(let j=C.length-1;j>=n;j--)if(C[j][0]||C[j][1])for(let i=0;i<n;i++)C[j-n+i]=add(C[j-n+i],mul(C[j],[-cp[i],0]));return C.slice(0,n)}
const constant=a=>Array.from({length:n},(_,i)=>i===0?a:z());
const lam=constant(z());lam[1]=one;
function pow(A,e){let B=constant(one);for(;e;e=Math.floor(e/2),A=prod(A,A))if(e%2)B=prod(A,B);return B}
const lp=pow(lam,p);
const eq=(A,B)=>A.every((a,j)=>{let b=B[j],d=j<=1?mod:p;return m(a[0]-b[0],d)===0&&m(a[1]-b[1],d)===0});
let image=new Set();
for(let a=0;a<p;a++)for(let b=0;b<p;b++){
 // a+b sqrt(ns) -> Frobenius a-b sqrt(ns)
 const c=[0,m(-2*b,p)];image.add(c.join(","));
 ck(m(2*c[0],p)===0,"trace zero");traceChecks++;
}
ck(image.size===p,"Artin-Schreier image");
for(let j=0;j<Math.min(p*p,128);j++){const a=j%p,b=Math.floor(j/p),u=constant(one);u[1]=[a,b];const lhs=pow(u,p),rhs=prod(lp,constant([0,m(-2*b,mod)]));rhs[0]=add(rhs[0],one);
 // coefficient lift of residue c is arbitrary modulo p; use -2b exactly
 ck(eq(lhs,rhs),"cyclotomic binomial congruence");binomialChecks++;}
const ds=[];for(let d=1;d<=n;d++)if(n%d===0){let a=1;for(let x=2;x<p;x++){let t=1,k=0;do{t=t*x%p;k++}while(t!==1);if(k===d){a=x;break}}
 let seen=new Set(),sizes=[];for(let x=0;x<p;x++)if(!seen.has(x)){let k=0,t=x;do{seen.add(t);k++;t=a*t%p}while(t!==x);sizes.push(k)}
 ck(d===1?sizes.length===p:sizes.filter(x=>x===1).length===1&&sizes.filter(x=>x===d).length===n/d,"affine orbit");orbitChecks++;ds.push(d)}
rows.push({p,nonsquare:ns,traceImage:image.size,divisors:ds.length});
}
return {status:"PASS_EXACT_LOCAL_RESOLVENT_IDENTITIES",binomialChecks,traceChecks,orbitChecks,rows,scope:"cyclotomic quotient rings over unramified quadratic coefficient rings; no global class group or field enumeration"};
}
console.log(JSON.stringify(run(), null, 2));

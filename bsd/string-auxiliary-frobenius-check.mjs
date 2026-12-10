import {readFileSync} from 'node:fs';
function check(prior){
const ok=(b,s)=>{if(!b)throw Error(s)},mod=(a,m)=>(a%m+m)%m;
function gp(a,n){let x=[1n,0n];function mul([a,b],[c,d]){return[a*c-b*d,a*d+b*c]}for(;n;n>>=1n,a=mul(a,a))if(n&1n)x=mul(x,a);return x}
function pow(a,n,m){let r=1n;for(a=mod(a,m);n;n>>=1n,a=a*a%m)if(n&1n)r=r*a%m;return r}
function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1n,"unit");return mod(u,m)}
function vp(x,l){ok(x!==0n,"nonzero");let k=0;while(x%l===0n){x/=l;k++}return k}
let rows=[];
for(const r of prior.rows){
 let p=BigInt(r.p),a=1n,b=0n;for(;a*a<p;a++){for(b=a;b*b+a*a<p;b++);if(a*a+b*b===p)break}ok(a*a+b*b===p,"Gaussian factor");
 const choices=[29n,37n,73n].filter(l=>l!==p).slice(0,2);
 for(const l of choices){
  ok((l-1n)%p!==0n,"prime-to-p tame order");
  let [x,y]=gp([a,b],l-1n);let v=vp(y,l);ok(v>=1,"Fermat");
  let m=l**BigInt(v+1),root=1n;while(mod(root*root+1n,l)!==0n)root++;
  let q=l;while(q<m){root=mod(root-(root*root+1n)/q*inv(2n*root,l)*q,q*l);q*=l}
  ok(mod(root*root+1n,m)===0n,"sqrt minus one");
  let ratio=mod((a+b*root)*inv(a-b*root,m),m),z=pow(ratio,l-1n,m);
  ok(z!==1n&&mod(z-1n,m)%l**BigInt(v)===0n&&pow(z,l,m)===1n,"exact Frobenius order ell");
  rows.push({p:r.p,ell:Number(l),gaussian:[Number(a),Number(b)],v,conductor:String(m),ratio:String(ratio),proEllFrobeniusOrder:Number(l)});
 }
}
ok(rows.length===292,"coverage");
let counts={};for(const r of rows)counts[r.v]=(counts[r.v]||0)+1;
// A monic distinguished square has a uniquely recoverable monic square root.
// Test exact integer polynomial multiplication and recursive comparison of high coefficients.
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function rootMonic(c){if((c.length-1)%2||c[c.length-1]!==1n)return null;let n=(c.length-1)/2,b=Array(n+1).fill(0n);b[n]=1n;for(let i=n-1;i>=0;i--){let d=c[n+i]-mul(b,b)[n+i];if(d%2n)return null;b[i]=d/2n}return mul(b,b).every((x,i)=>x===c[i])?b:null}
let cases=0,negative=0;
for(const p of [5n,13n,61n,997n])for(let n=0;n<=8;n++)for(const seed of [1n,2n,7n]){let h=Array.from({length:n+1},(_,i)=>i===n?1n:p*(BigInt(i+1)*seed+1n));let g=mul(h,h),b=rootMonic(g);ok(b&&b.every((x,i)=>x===h[i]),"monic square");cases++;if(n){g[0]+=p;ok(rootMonic(g)===null,"nonsquare rejected");negative++}}
return {status:"PASS_EXACT_AUXILIARY_FROBENIUS",primeCount:prior.rows.length,auxiliaryChecks:rows.length,depthDistribution:counts,squareChecks:cases,nonsquareChecks:negative,rows};
}
console.log(JSON.stringify(check(JSON.parse(readFileSync(new URL('./string-reversed-control-check.json',import.meta.url),'utf8'))),null,2));

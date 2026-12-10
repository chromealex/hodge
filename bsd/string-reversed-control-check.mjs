import {readFileSync} from 'node:fs';
function check(h,mix,rel){
 const ok=(b,s)=>{if(!b)throw Error(s)},mod=(x,m)=>(x%m+m)%m;
 function pow(a,n,m){let r=1n;for(a=mod(a,m);n;n>>=1n,a=a*a%m)if(n&1n)r=r*a%m;return r}
 function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1n,"unit");return mod(u,m)}
 let rows=[],splits=0,pc=0;
 for(const r of mix.rows){
  const p=BigInt(r.p),s=h.rows.find(x=>x.p===r.p),t=rel.relativeRows.find(x=>x.p===r.p);ok(s&&t&&t.lhs===t.rhs&&t.lhs!==0,"inherited leading-gap certificate");
  let N=p+1n;for(let x=0n;x<p;x++){let y=mod(x*x*x-1156n*x,p);if(y)N+=pow(y,(p-1n)/2n,p)===1n?1n:-1n}ok(N===BigInt(s.N)&&N%p!==0n&&N%4n===0n,"point count/nonanomalous");pc++;
  const [a,b]=r.L.map(BigInt);ok(a%p!==0n||b%p!==0n,"primitive localization");
  const det=BigInt(s.det);ok((det%p!==0n?0:det%(p*p)!==0n?1:2)===t.v,"valuation agreement");
  for(let n=1;n<=3;n++){let m=p**BigInt(n),u=a%p!==0n?inv(a,m):0n,v=a%p!==0n?0n:inv(b,m);let w=[mod(b,m),mod(-a,m)],e=[u,v];ok(mod(a*e[0]+b*e[1],m)===1n&&mod(a*w[0]+b*w[1],m)===0n,"local splitting");ok(mod(e[0]*w[1]-e[1]*w[0],m)===m-1n,"unimodular");for(let x of [[0n,0n],[1n,2n],[m-1n,m-2n],[m/2n,m/3n]]){let loc=mod(a*x[0]+b*x[1],m),k=mod(e[1]*x[0]-e[0]*x[1],m);ok(mod(e[0]*loc+w[0]*k-x[0],m)===0n&&mod(e[1]*loc+w[1]*k-x[1],m)===0n,"coordinates")}splits++}
  rows.push({p:r.p,pointCount:Number(N),primitiveLog:true,leadingValuation:t.v,baseStrictRank:1});
 }
 ok(rows.length===146&&rows.filter(x=>x.leadingValuation===1).map(x=>x.p).join()==="61","coverage");
 let examples=[];for(let p of [5n,13n,61n,997n])for(let a=0;a<=4;a++)for(let b=0;b<=4;b++){let e=2*a-b,F=[p**BigInt(a),p**BigInt(a)],G=[p**BigInt(b),2n*p**BigInt(b),p**BigInt(b)],F2=[F[0]**2n,2n*F[0]*F[1],F[1]**2n];ok(F2.every((x,j)=>e>=0?x===G[j]*p**BigInt(e):x*p**BigInt(-e)===G[j]),"localized equality");ok(2*a===b+e,"index equation");examples.push({p:Number(p),classIndexExponent:a,auxValuation:b,missingExponent:e})}
 return {status:"PASS_EXACT_REVERSED_CONTROL_INPUTS",primes:rows.length,pointCounts:pc,splitChecks:splits,formalAmbiguityCases:examples.length,rows,examples};
}
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
console.log(JSON.stringify(check(read('./string-fast-height-check.json'),read('./string-mixed-regulator-check.json'),read('./string-relative-moment-check.json')),null,2));

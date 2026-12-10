import {readFileSync} from 'node:fs';
function check(h,mix,cmp){
 const ck=(b,s)=>{if(!b)throw Error(s)},mod=(a,m)=>(a%m+m)%m;
 function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"inverse");return mod(u,m)}
 let rows=[];
 for(const r of mix.rows){
  const p=BigInt(r.p),M=p**3n,md=a=>mod(a,M),f=h.rows.find(x=>x.p===r.p),t=cmp.relativeRows.find(x=>x.p===r.p);
  ck(f&&t&&t.lhs===t.rhs&&t.lhs!==0,"inherited relative valuation");
  const a=md(-2n*BigInt(f.hs[0])),b=md(-2n*BigInt(f.cross)),d=md(-2n*BigInt(f.hs[1])),[l,k]=r.L.map(BigInt),j=BigInt(r.j);
  let i=BigInt(r.r),m=p;while(m<M){i=mod(i-(i*i+1n)/m*inv(2n*i,p)*m,m*p);m*=p}ck(md(i*i+1n)===0n,"root lift");
  let v=[md(d*l-b*k),md(a*k-b*l)],w=[k,md(-l)],factor=md(inv(i,M)*j),u=v.map((x,z)=>md(x-factor*w[z]));
  let dot=x=>md(l*x[0]+k*x[1]),det=(x,y)=>md(x[0]*y[1]-x[1]*y[0]),z=BigInt(r.z);
  ck(dot(w)===0n&&dot(v)===z&&dot(u)===z&&det(v,w)===md(-z),"linear identities");
  ck(det(v,u)===md(factor*z)&&u.every((x,k)=>md(v[k]-x)===md(factor*w[k])),"difference and determinant");
  const primitive=x=>x.some(y=>y%p!==0n);
  ck(primitive(v)&&primitive(u)&&primitive(w)&&factor%p!==0n,"primitivity");
  const val=det(v,u)%p!==0n?0:1;ck(det(v,u)%(p*p)!==0n&&val===r.strictValuation,"index valuation");
  ck(md(a*v[0]+b*v[1])===md((a*d-b*b)*l)&&md(b*v[0]+d*v[1])===md((a*d-b*b)*k),"height dual");
  const diff=v.map((x,z)=>md(x-u[z]));ck(primitive(diff),"primitive fine class");
  rows.push({p:r.p,indexExponent:val,cyclotomicVector:v.map(String),rubinVector:u.map(String),strictVector:w.map(String),determinant:String(det(v,u)),strictHeight:String(z),mixedFactor:String(factor)});
 }
 ck(rows.length===146&&rows.filter(x=>x.indexExponent===1).map(x=>x.p).join()==="997","coverage");
 return {status:"PASS_EXACT_GLOBAL_CLASS_LATTICE",primes:rows.length,unitIndex:145,indexP:1,primitiveDifferences:rows.length,rows};
}
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
console.log(JSON.stringify(check(read('./string-fast-height-check.json'),read('./string-mixed-regulator-check.json'),read('./string-relative-moment-check.json')),null,2));

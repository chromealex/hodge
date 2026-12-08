import {readFileSync} from 'node:fs';
function verify(data){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const m2=data.quadraticMonomials,m3=data.cubicMonomials;
 assert(m2.length===28&&m3.length===84&&new Set(m2.map(String)).size===28&&new Set(m3.map(String)).size===84,"monomials");
 const i2=new Map(m2.map((m,i)=>[String(m),i])),i3=new Map(m3.map((m,i)=>[String(m),i]));
 let rows=[];
 for(const r of data.records)for(const p of [101,103,107]){
  const mod=x=>(x%p+p)%p, cv=x=>Number((BigInt(x)%BigInt(p)+BigInt(p))%BigInt(p));
  const inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)===1)return i;throw Error("inverse")};
  const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a};
  const pmul=(a,b)=>{if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c)};
  const prem=(a,b)=>{a=trim(a.slice());b=trim(b.slice());if(!b.length)throw Error("zero divisor");while(a.length>=b.length){const v=mod(a.at(-1)*inv(b.at(-1))),off=a.length-b.length;for(let i=0;i<b.length;i++)a[i+off]=mod(a[i+off]-v*b[i]);trim(a)}return a};
  const pgcd=(a,b)=>{while(b.length)[a,b]=[b,prem(a,b)];return a};
  const rank=(a,n)=>rr(a,n).piv.length;
  function rr(a,n){a=a.map(r=>r.map(mod));let k=0,piv=[];for(let j=0;j<n&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[k],a[i]]=[a[i],a[k]];let u=inv(a[k][j]);a[k]=a[k].map(x=>mod(x*u));for(let t=0;t<a.length;t++)if(t!==k&&a[t][j]){let v=a[t][j];a[t]=a[t].map((x,z)=>mod(x-v*a[k][z]));}piv.push(j);k++;}return {a:a.slice(0,k),piv}}
  function ker(a,n){const {a:b,piv}=rr(a,n);const out=[];for(let j=0;j<n;j++)if(!piv.includes(j)){const v=Array(n).fill(0);v[j]=1;for(let i=0;i<piv.length;i++)v[piv[i]]=mod(-b[i][j]);out.push(v);}return out}
  const f=r.modulus.map(cv),F=r.hyperplanes.map(a=>a.map(cv)),Q=r.dualQuadrics.map(a=>a.map(cv)),V=r.support.map(a=>a.map(cv)),W=r.cubics.map(a=>a.map(cv));
  assert(f.length===15&&f.at(-1)===1,"modulus");
  const sep=pgcd(f,trim(f.slice(1).map((x,i)=>mod(x*(i+1))))).length===1;
  const nonzeroScale=pgcd(f,F[0]).length===1;
  if(!sep||!nonzeroScale){rows.push({name:r.name,p,status:"SKIP_BAD_REDUCTION"});continue}
  const e=m2.map(([i,j])=>prem(pmul(F[i],F[j]),f));
  const q=Array.from({length:14},(_,k)=>e.map((a,i)=>mod((a[k]||0)*(m2[i][0]===m2[i][1]?1:2))));
  const qrank=rank(q,28);
  assert(qrank===14&&rank(Q,28)===14&&rank([...q,...Q],28)===14,"dual quadrics");
  const M=Array.from({length:84},()=>Array(98).fill(0));
  for(let i=0;i<7;i++)for(let k=0;k<14;k++)for(let z=0;z<28;z++)M[i3.get(String([...m2[z],i].sort((a,b)=>a-b)))][i*14+k]=Q[k][z];
  const syz=ker(M,98),support=[];
  for(const s of syz)for(let i=0;i<7;i++)support.push(Array.from({length:28},(_,z)=>mod(Q.reduce((v,r,k)=>v+s[i*14+k]*r[z],0))));
  assert(syz.length===14&&rank(support,28)===13&&rank(V,28)===13&&rank([...V,...support],28)===13,"syzygy support");
  const deriv=[];
  for(const w of W)for(let i=0;i<7;i++){const a=Array(28).fill(0);for(let k=0;k<84;k++){const m=m3[k],n=m.filter(x=>x===i).length;if(n){const z=m.slice();z.splice(z.indexOf(i),1);a[i2.get(String(z))]=mod(a[i2.get(String(z))]+n*w[k]);}}deriv.push(a);}
  assert(rank(W,84)===7&&rank([...V,...deriv],28)===13,"cubic derivatives");
  rows.push({name:r.name,p,status:"PASS",dimensions:[qrank,syz.length,rank(V,28),rank(W,84)]});
 }
 assert(data.records.every(r=>rows.some(x=>x.name===r.name&&x.status==="PASS")),"no good audit prime");
 return {status:"PASS",checks:rows,goodReductions:rows.filter(r=>r.status==="PASS").length};
}
const data=JSON.parse(readFileSync(process.argv[2]||new URL('../results/x13-10.json',import.meta.url),'utf8'));
console.log(JSON.stringify(verify(data),null,2));

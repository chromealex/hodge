// Exact coefficients for the third-jet field-of-definition criterion.
// Keys are (power of t, index 0=1, 1=X, 2=Y). No period values used.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d);
const zero=()=>new Map(),mono=(p,j,c=Q(1))=>new Map(c[0]?[[`${p},${j}`,c]]:[]);
const plus=(a,b)=>{const r=new Map(a);for(const [k,v] of b){const q=add(r.get(k)||Q(0),v);if(q[0])r.set(k,q);else r.delete(k)}return r};
const scale=(a,c,dt=0)=>new Map([...a].map(([k,v])=>{const [p,j]=k.split(",").map(Number);return [`${p+dt},${j}`,mul(v,c)]}).filter(([,v])=>v[0]));
const same=(a,b)=>plus(a,scale(b,Q(-1))).size===0;
const memo=new Map();
function reduce(m,k){
 ck(m.reduce((a,b)=>a+b,0)===6*k,"degree");
 ck(m.every(v=>v%6===m[0]%6),"noninvariant");
 if(m.every(v=>v===k))return k<2?zero():mono(2-k,k-2); // h2/h2=1; h3/h2=X/t; h4/h2=Y/t^2
 const key=m.join(",");if(memo.has(key))return memo.get(key);
 const i=m.findIndex(v=>v>=6);ck(i>=0&&k>0&&k<=4,"reduction");
 const a=m.map((v,j)=>v+1-(i===j?6:0)),b=m.map((v,j)=>v-(i===j?6:0));
 const r=plus(scale(reduce(a,k),Q(1),1),scale(reduce(b,k-1),Q(m[i]-5,6*k)));
 memo.set(key,r);return r;
}
const ms={u:[0,0,0,1,2,3],b:[0,0,0,2,4,0],c:[0,0,0,3,0,3],d:[0,0,0,4,2,0]};
const f=(n)=>{let r=1n;for(let i=2;i<=n;i++)r*=BigInt(i);return r};
function coeff(name){
 const letters=name.split(""),m=Array(6).fill(0),counts={};
 for(const a of letters){counts[a]=(counts[a]||0)+1;ms[a].forEach((v,i)=>m[i]+=v)}
 const n=letters.length,c=Q((n%2?-1n:1n)*f(n),Object.values(counts).reduce((s,v)=>s*f(v),1n));
 return scale(reduce(m,n),c,-2); // normalize by t^2 h2
}
const expected={
 bd:mono(0,0,Q(2)),cc:mono(0,0),
 uud:plus(mono(0,1,Q(-3)),mono(0,0,Q(-1))),
 ubc:plus(mono(0,1,Q(-6)),mono(0,0,Q(-2))),
 uuuc:plus(plus(mono(0,1,Q(8,3)),mono(0,2,Q(4))),mono(0,0,Q(61,108)))
};
for(const [name,v] of Object.entries(expected))ck(same(coeff(name),v),"coefficient "+name);
const fmt=a=>Object.fromEntries([...a].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,v.join("/")]));
return {status:"PASS",coefficients:Object.fromEntries(Object.keys(expected).map(k=>[k,fmt(coeff(k))])),checkedCoefficients:5}
}
console.log(JSON.stringify(audit(),null,2));

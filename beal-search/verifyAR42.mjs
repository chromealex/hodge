// AR42 exact simultaneous pure-field descent certificate.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 function ring(m,f){
  const d=f.length-1,one=[1,...Array(d-1).fill(0)],key=a=>a.join(",");
  function red(a){a=a.map(v=>mod(v,m));while(a.length>d){const c=a.pop(),i=a.length-d;for(let j=0;j<d;j++)a[i+j]=mod(a[i+j]-c*f[j],m)}while(a.length<d)a.push(0);return a}
  function mul(a,b){const r=Array(2*d-1).fill(0);for(let i=0;i<d;i++)for(let j=0;j<d;j++)r[i+j]+=a[i]*b[j];return red(r)}
  function pow(a,e){let r=one;while(e){if(e%2)r=mul(r,a);e=Math.floor(e/2);if(e)a=mul(a,a)}return r}
  const t=red([0,1]);return {m,d,key,one,red,mul,pow,t};
 }
 const poly=d=>[-2,...Array(d-1).fill(0),1],EPS=[[-1,1,0]],US=[[1,1,1,1,1],[1,1,0,1,0]];
 // Independent exact norm checks in the pure radical fields.
 function norm(a){const d=a.length;let n=0n;
  function walk(p){if(p.length===d){let sign=1n,v=1n;for(let i=0;i<d;i++){for(let j=i+1;j<d;j++)if(p[i]>p[j])sign=-sign;v*=BigInt(a[(i-p[i]+d)%d])*(i<p[i]?2n:1n)}n+=sign*v;return}for(let j=0;j<d;j++)if(!p.includes(j))walk([...p,j])}walk([]);return n;
 }
 assert([...EPS,...US].every(a=>norm(a)===1n),"exact unit norms");
 const ab=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a||b)ab.push([a,b]);
 const es=[[1],[2],[3],[4]],labels=es.flatMap(([e])=>ab.map(([a,b])=>[e,a,b].join(",")));
 const labelsFor=(e,ab)=>[e,...ab].join(",");
 function unitTwist(R,units,exp){return units.reduce((a,u,i)=>R.mul(a,R.pow(R.red(u),exp[i])),R.one)}
 function digits(n,m,d){let a=[];for(let i=0;i<d;i++){a.push(n%m);n=Math.floor(n/m)}return a}
 let powerBases=0,liftChecks=0,unitIndependence=0,fieldBases=0,factorChecks=0,scalarPairs=0,unitPairTests=0;
 function fullMap(q,d,units,exps){const R=ring(q*q,poly(d)),pows=new Map(),table=new Map();
  for(let n=0;n<q**d;n++){const x=digits(n,q,d),y=R.pow(x,q);pows.set(R.key(y),y);powerBases++;
   assert(R.key(y)===R.key(R.pow(x.map((a,i)=>a+q*(i+1)),q)),"q^2 lift independence");liftChecks++}
  for(let i=0;i<exps.length;i++){const u=unitTwist(R,units,exps[i]);assert(!pows.has(R.key(u)),"nonzero unit class independent modulo q^2");unitIndependence++;
   for(const v of pows.values()){const k=R.key(R.mul(u,v));if(!table.has(k))table.set(k,new Set());table.get(k).add(i)}
  }return {R,table};
 }
 const D3=fullMap(3,5,US,ab),D5=fullMap(5,3,EPS,es);
 function multiplyPoly(a,b,m){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],m);return c}
 const factors3=[[3,1],[9,-3,1]],factors5=[[8,1],[6,10,1],[6,11,1]];
 function factorMap(factors,d,q,units,exps){
  const m=29,p=factors.reduce((a,b)=>multiplyPoly(a,b,m),[1]);
  assert(p.join(",")===poly(d).map(x=>mod(x,m)).join(","),"factorization");
  const parts=[];
  for(const f of factors){assert(f.length===2||f.length===3,"small factor");
   if(f.length===3){for(let x=0;x<m;x++)assert(mod(x*x+f[1]*x+f[0],m)!==0,"irreducible quadratic");factorChecks+=m}
   const R=ring(m,f),pows=new Map();for(let i=0;i<m**R.d;i++){const a=R.pow(digits(i,m,R.d),q);pows.set(R.key(a),a);fieldBases++}
   const sets=exps.map(e=>{const u=unitTwist(R,units,e);return new Set([...pows.values()].map(a=>R.key(R.mul(u,a))))});
   parts.push({R,sets});
  }return parts;
 }
 const M3=factorMap(factors3,3,5,EPS,es),M5=factorMap(factors5,5,3,US,ab);
 function fullAllowed(D,s,x){const a=D.R.pow(D.R.t,s);a[0]=mod(a[0]-x,D.R.m);return D.table.get(D.R.key(a))||new Set()}
 function fieldAllowed(parts,s,x,j){return parts.every(({R,sets})=>{const a=R.pow(R.t,s);a[0]=mod(a[0]-x,R.m);return sets[j].has(R.key(a))})}
 function check(s,m){
  const allowed=new Set();let pairs=0,passing=0;
  for(let x=0;x<m;x++)for(let y=0;y<m;y++){if(mod(x**3+y**5-2**s,m)!==0)continue;scalarPairs++;pairs++;
   const A=m===25?fullAllowed(D5,s,x):m===29?new Set(es.map((_,j)=>j).filter(j=>fieldAllowed(M3,s,x,j))):new Set([0,1,2,3]);
   const B=m===9?fullAllowed(D3,s,y):m===29?new Set(ab.map((_,j)=>j).filter(j=>fieldAllowed(M5,s,y,j))):new Set(ab.map((_,j)=>j));
   if(A.size&&B.size)passing++;
   for(const i of A)for(const j of B){allowed.add(labelsFor(es[i][0],ab[j]));unitPairTests++}
  }return {m,pairs,passing,allowed:[...allowed].sort()}
 }
 const results=[];
 for(const s of [1,4,8,13]){
  const tests=[9,25,29].map(m=>check(s,m));let a=[...labels];
  const steps=tests.map(t=>{a=a.filter(x=>t.allowed.includes(x));return a.length});
  results.push({s,steps,remaining:a,tests});
 }
 assert(results.map(r=>r.steps.join(",")).join(";")==="4,1,1;0,0,0;0,0,0;4,1,0","intersection counts");
 assert(results[0].remaining.join(";")==="1,2,0"&&results.slice(1).every(r=>!r.remaining.length),"three closed twists");
 // Check the trivial point's exact unit class in each local ring:
 // t-1=epsilon; v-1=u1^(-1), so u1^2 times (v-1)^3 equals v-1.
 const B=D3.R,a=B.red([-1,1]),u=B.red(US[0]);
 assert(B.key(B.mul(u,a))===B.key(B.one)&&B.key(B.mul(B.pow(u,2),B.pow(a,3)))===B.key(a),"trivial global unit identity");
 assert(fullAllowed(D5,1,1).has(0)&&fullAllowed(D3,1,1).has(ab.findIndex(x=>x[0]===2&&x[1]===0)),"trivial point persists");
 return {status:"PASS",unitNorms:3,powerBases,liftChecks,unitIndependence,fieldBases,factorChecks,scalarPairs,unitPairTests,results};
}
console.log(JSON.stringify(verify(),null,2));

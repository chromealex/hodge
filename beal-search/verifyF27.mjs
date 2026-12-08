import {readFileSync} from 'node:fs';
function auditF27(inputs){
 const [f18,f19]=inputs;
 const mod=(a,l)=>(a%l+l)%l;
 function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
 function rank(A,n,p){let a=A.map(r=>r.map(x=>mod(x,p))),h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=pow(a[h][j],p-2,p);a[h]=a[h].map(x=>mod(x*u,p));for(let k=0;k<a.length;k++)if(k!==h&&a[k][j]){let v=a[k][j];a[k]=a[k].map((x,t)=>mod(x-v*a[h][t],p));}h++;}return h;}
 function kernel(row){if(row.remaining.length!==1)throw Error("profile");let A=row.steps.flatMap((s,i)=>s.matrix.map((r,j)=>r.map((v,k)=>v-(j===k?row.remaining[0][i]:0))));return row.dimension-rank(A,row.dimension,row.p);}
 function trace(a,b,l){let sum=0;for(let x=0;x<l;x++){let v=mod(x*(x-a)*(x+b),l);sum+=v===0?0:pow(v,(l-1)/2,l)===1?1:-1;}return -sum;}
 function direct(a,b,l){let sq=Array(l).fill(0);for(let y=0;y<l;y++)sq[y*y%l]++;let n=1;for(let x=0;x<l;x++)n+=sq[mod(x*(x-a)*(x+b),l)];return l+1-n;}
 let rigidity=[],pointChecks=0;
 for(const [p,a,b,d2,d8] of [[7,-1,8,0,1],[17,-1,-16,2,4],[31,-1,32,1,3]]){
  const r=f19.results.find(x=>x.p===p),s=f18.results.find(x=>x.p===p);
  if(kernel(r)!==d8||d2&&kernel(s)!==d2)throw Error("kernel");
  const traceProfile=r.steps.map(x=>{let t=trace(a,b,x.l);if(t!==direct(a,b,x.l))throw Error("trace");pointChecks++;return mod(t,p);});
  if(JSON.stringify(traceProfile)!==JSON.stringify(r.remaining[0]))throw Error("reference profile");
  rigidity.push({p,level2Kernel:d2,level8Kernel:d8,traceProfile});
 }
 let kummer=[],unitChecks=0;
 for(const [p,a,b,e] of [[7,-1,8,3],[17,-1,-16,4],[31,-1,32,5]]){
  const n=p*p,c=a+b,S=a*a+a*b+b*b,F=x=>mod((pow(x,p-1,n)-1)/p,p);
  let normalized=[a,b,c].map(x=>x%p===0?x/p:x),prod=normalized.reduce((x,y)=>mod(x*y,n),1);
  let U=mod(prod*prod*pow(mod(256*pow(S,3,n),n),p*(p-1)-1,n),n);
  let h=F(U),q2=F(2);
  if(!q2||h!==mod(-(p===7?11:p===17?12:13)*q2,p))throw Error("reference quotient");
  let profiles=[];
  for(let k=1;k<p;k++)if(mod(k*h,p)===mod((2*e-8)*q2,p))profiles.push(k);
  if(p===7&&JSON.stringify(profiles)!=="[4]"||p===17&&profiles.length||p===31&&JSON.stringify(profiles)!=="[7]")throw Error("kummer profiles");
  // Unit identity for all placements and p-th-power nondivisible units.
  const units=Array.from({length:n-1},(_,i)=>i+1).filter(x=>x%p);
  const A=[...new Set(units.map(x=>pow(x,p,n)))];
  for(let v of units)for(let u of A)for(let leg=0;leg<3;leg++){
   let t=n*v,terms=leg===0?[t,u,t+u]:leg===1?[u,t,u+t]:[u,t-u,t];
   let [x,y,z]=terms,ss=mod(x*x+x*y+y*y,n);
   let nn=terms.map((w,j)=>j===leg?v:mod(w,n)).reduce((acc,w)=>mod(acc*w,n),1);
   let Q=mod(nn*nn*pow(mod(256*pow(ss,3,n),n),p*(p-1)-1,n),n);
   if(F(Q)!==mod(2*F(v)-8*q2,p))throw Error("unit identity");
   unitChecks++;
  }
  kummer.push({p,e,referenceUnit:U,referenceFermatQuotient:h,F2:q2,allowedK:profiles});
 }
 let auxiliary=[],coefficientChecks=0;
 for(const [p,l,e,ks] of [[5,11,3,[1,2,3,4]],[7,29,3,[1,2,3,4,5,6]]]){
  let r=f19.results.find(x=>x.p===p),i=r.steps.findIndex(s=>s.l===l),target=r.remaining[0][i];
  if(l%p!==1||[l+1,-l-1].some(t=>mod(t-target,p)===0))throw Error("bad auxiliary");
  let H=[...new Set(Array.from({length:l-1},(_,i)=>pow(i+1,p,l)))].sort((a,b)=>a-b);
  let table=H.filter(u=>u!==l-1).map(u=>{let t=trace(u,1,l);if(t!==direct(u,1,l))throw Error("point count");pointChecks++;return {u,trace:t,character:pow(u+1,(l-1)/p,l),agrees:[t,-t].some(x=>mod(x-target,p)===0)}});
  let C=new Set(table.filter(x=>x.agrees).map(x=>x.character)),allowed=[];
  for(const k of ks){const D=mod(pow(2,e,l)*pow(p,k,l),l);const possible=C.has(pow(D,(l-1)/p,l));const independent=H.some(a=>H.some(b=>{let c=mod(a+b,l);return c&&H.includes(mod(c*pow(D,l-2,l),l))&&[direct(a,b,l),-direct(a,b,l)].some(t=>mod(t-target,p)===0)}));if(possible!==independent)throw Error("coefficient test");coefficientChecks++;if(possible)allowed.push(k);}
  if(p===5&&allowed.length||p===7&&JSON.stringify(allowed)!=="[3]")throw Error("auxiliary survivors");
  if(p===7&&allowed.some(k=>kummer.find(x=>x.p===p).allowedK.includes(k)))throw Error("intersection");
  auxiliary.push({p,l,e,target,H,table,allowed});
 }
 // For two odd primes, one support bit cannot occur on its own leg
 // or at its own characteristic; -1 denotes a prime outside the signature.
 let masksChecked=0,configurations=0,patterns=new Set();
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)
 for(let ca=-1;ca<3;ca++)for(let cb=-1;cb<3;cb++){
  if(ca>=0&&ca===cb)continue;
  for(let A=1;A<8;A++)for(let B=1;B<8;B++){
   masksChecked++;
   if(A&(1<<a)||B&(1<<b)||ca>=0&&(A&(1<<ca))||cb>=0&&(B&(1<<cb))||(A|B)!==7)continue;
   if(a===b||!(A&(1<<b))||!(B&(1<<a))||ca===b||cb===a)throw Error("two support structure");
   let c=3-a-b;
   if(!((A|B)&(1<<c)))throw Error("third leg");
   configurations++;patterns.add([a,b,A,B].join(","));
  }
 }
 return {status:"PASS",rigidity,kummer,auxiliary,pointChecks,unitChecks,coefficientChecks,masksChecked,configurations,distinctSupportPatterns:patterns.size};
}
const inputs=['fermatF18.json','fermatF19.json'].map(p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8')));
console.log(JSON.stringify(auditF27(inputs),null,2));

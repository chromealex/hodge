import {readFileSync} from 'node:fs';
function auditF21(data){
const mod=(a,p)=>(a%p+p)%p;
function pow(a,n,p){let r=1;for(;n;n=Math.floor(n/2),a=mod(a*a,p))if(n%2)r=mod(r*a,p);return r;}
function rank(A,n,p){let a=A.map(r=>r.map(x=>mod(x,p))),h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=pow(a[h][j],p-2,p);a[h]=a[h].map(x=>mod(x*u,p));for(let k=0;k<a.length;k++)if(k!==h&&a[k][j]){let v=a[k][j];a[k]=a[k].map((x,t)=>mod(x-v*a[h][t],p));}h++;}return h;}
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
function trace(a,b,l){let s=0;for(let x=0;x<l;x++){let v=mod(x*(x-a)*(x+b),l);s+=v===0?0:pow(v,(l-1)/2,l)===1?1:-1;}return -s;}
let cases=[],pointChecks=0;
for(const [p,a,b] of [[17,-1,-16],[31,-1,32]]){
 const row=data.results.find(x=>x.p===p),d=row.dimension;
 if(row.remaining.length!==1)throw Error("profile count");
 const eq=row.steps.flatMap((s,i)=>s.matrix.map((r,j)=>r.map((v,k)=>mod(v-(j===k?row.remaining[0][i]:0),p))));
 const dim=d-rank(eq,d,p);
 if(dim!==(p===17?2:1))throw Error("dimension");
 const profile=row.steps.map(s=>mod(trace(a,b,s.l),p));
 if(JSON.stringify(profile)!==JSON.stringify(row.remaining[0]))throw Error("reference");
 let oldCheck=0,oldBasis=null;
 if(p===17){
 // Coefficients through q^3, computed from the exact definitions.
 const A=[1,24,24,96],E4=[1,240,2160,6720],D=[0,1,-8,12];
 function mul(x,y){return Array.from({length:4},(_,i)=>mod(x.slice(0,i+1).reduce((s,z,j)=>s+z*y[i-j],0),p));}
 function fp(x,k){let u=[1,0,0,0];for(let j=0;j<k;j++)u=mul(u,x);return u;}
 const B=E4.map((x,i)=>mod((x-mul(A,A)[i])*pow(192%p,p-2,p),p));
 const F=Array.from({length:d},(_,j)=>mul(D,mul(fp(A,5-2*j),fp(B,j))));
 // E6*Delta, and its degeneracy image f(2z).
 const f=mul([1,-504,-16632,0],[0,1,-24,252]);
 oldBasis=[f,[0,0,1,0]].map(q=>{
  let r=q.map(x=>mod(x,p)),x=[];
  for(let i=0;i<d;i++){let c=r[i+1];x.push(c);r=r.map((v,j)=>mod(v-c*F[i][j],p));}
  if(r.some(Boolean))throw Error("conversion");return x;
 });
 if(rank(oldBasis,d,p)!==2)throw Error("old independent");
 for(let x of oldBasis)for(let y of eq){if(mod(x.reduce((s,z,i)=>s+z*y[i],0),p))throw Error("old check");oldCheck++;}
 }
 const bound=1000,allowed=[],forcedGood=[];
 for(let l=3;l<=bound;l++)if(l!==p&&prime(l)){
   const t=trace(a,b,l);
   // Independent direct point count by counting all square residues.
   const squares=Array(l).fill(0);for(let y=0;y<l;y++)squares[mod(y*y,l)]++;
   let count=1;for(let x=0;x<l;x++)count+=squares[mod(x*(x-a)*(x+b),l)];
   if(l+1-count!==t)throw Error("point count");pointChecks++;
   if([l+1,-l-1].some(v=>mod(t-v,p)===0))allowed.push({l,t,signs:[1,-1].filter(s=>mod(t-s*(l+1),p)===0)});
   else forcedGood.push(l);
 }
 const min=allowed[0];
 const a2=(b-a-1)/4,a4=-a*b/16;
 if(!Number.isInteger(a2)||!Number.isInteger(a4))throw Error("nonintegral");
 const v2=p===17?4:5;
 const discV2=2*v2-8;
 let count2=1;
 for(let u=0;u<2;u++)for(let v=0;v<2;v++)if(mod(v*v+u*v-u*u*u-a2*u*u-a4*u,2)===0)count2++;
 const reduction2=p===17?{good:true,trace:3-count2}:{good:false,split:a2%2===0,discV2};
 if(p===17&&Math.abs(reduction2.trace)>2||p===31&&(!reduction2.split||discV2%31===0))throw Error("2-adic check");
 cases.push({p,dimension:dim,oldCheck,oldBasis,allowed,forcedGood,min,reduction2});
}
let triples=0,allThreeNonempty=0,singletonNotExcluded=0;
const ps=data.results.map(x=>x.p);
for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)for(let k=j+1;k<ps.length;k++){
 triples++;if([ps[i],ps[j],ps[k]].includes(31))singletonNotExcluded++;else allThreeNonempty++;
}
if(cases[1].min.l!==239||ps.some(p=>p!==31&&!cases[1].forcedGood.includes(p)))throw Error("support conclusion");
return {status:"PASS",bound:1000,cases,pointChecks,triples,allThreeNonempty,singletonNotExcluded};
}
const data=JSON.parse(readFileSync(new URL('./results/fermatF18.json',import.meta.url),'utf8'));
console.log(JSON.stringify(auditF21(data),null,2));

import {readFileSync} from 'node:fs';
function auditF19(prior){
 const mod=(a,p)=>(a%p+p)%p;
 function pow(a,n,p){let r=1;for(;n;n=Math.floor(n/2),a=mod(a*a,p))if(n%2)r=mod(r*a,p);return r;}
 function rref(A,n,p){let a=A.map(r=>r.map(x=>mod(x,p))),h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=pow(a[h][j],p-2,p);a[h]=a[h].map(x=>mod(x*u,p));for(let k=0;k<a.length;k++)if(k!==h&&a[k][j]){let v=a[k][j];a[k]=a[k].map((x,t)=>mod(x-v*a[h][t],p));}h++;}return a.slice(0,h);}
 const primes=[5,7,11,13,17,19,23,29,31],ells=[3,5,7,11,13,17,19,23,29,31,37,41,43];
 function run(p){
  let k=p+1,h=(k-4)/2,d=k-3,N=(d+1)*Math.max(...ells)+1;
  let one=Array(N).fill(0);one[0]=1;
  function mul(a,b){let r=Array(N).fill(0);for(let i=0;i<N;i++)if(a[i])for(let j=0;j<N-i;j++)if(b[j])r[i+j]=mod(r[i+j]+a[i]*b[j],p);return r;}
  let A=one.slice(),sigma=Array(N).fill(0);
  for(let i=1;i<N;i++)for(let j=i;j<N;j+=i)sigma[j]+=i;
  for(let i=1;i<N;i++)A[i]=mod(24*sigma[i]-(i%2===0?48*sigma[i/2]:0),p);
  const a2=one.map((_,i)=>i%2?0:A[i/2]),a4=one.map((_,i)=>i%4?0:A[i/4]);
  const inv=pow(24,p-2,p),B=A.map((x,i)=>mod((x-a2[i])*inv,p)),C=a2.map((x,i)=>mod((x-a4[i])*inv,p));
  let D=Array(N).fill(0);D[1]=1;
  for(let n=2;n<N;n+=2){let e=n%4===0?8:4;for(let i=0;i<e;i++)for(let j=N-1;j>=n;j--)D[j]=mod(D[j]-D[j-n],p);}
  const powers=a=>{let r=[one];for(let i=1;i<=h;i++)r.push(mul(r.at(-1),a));return r;};
  let P=powers(a4),Q=powers(B),R=powers(C);
  let F=Array.from({length:d},(_,j)=>{let b=j%2,c=Math.floor(j/2),a=h-b-c;return mul(D,mul(P[a],mul(Q[b],R[c])));});
  for(let i=0;i<d;i++)if(F[i].slice(0,i+1).some(Boolean)||F[i][i+1]!==1)throw Error("basis");
  let states=[{eq:[],traces:[]}],steps=[],extra=0,comm=0;
  for(let l of ells.filter(l=>l!==p)){
   let H=Array.from({length:d},()=>Array(d).fill(0));
   for(let j=0;j<d;j++){let f=F[j],c=Array.from({length:d+1},(_,i)=>{let n=i+1;return mod(f[l*n]+(n%l===0?pow(l,k-1,p)*f[n/l]:0),p);});
    for(let i=0;i<d;i++){let x=c[i];H[i][j]=x;for(let t=i;t<=d;t++)c[t]=mod(c[t]-x*F[i][t+1],p);}
    if(c.some(Boolean))throw Error("coefficient");extra++;
   }
   for(let {matrix:J} of steps)for(let i=0;i<d;i++)for(let j=0;j<d;j++){let x=0;for(let t=0;t<d;t++)x+=H[i][t]*J[t][j]-J[i][t]*H[t][j];if(mod(x,p))throw Error("commutation");comm++;}
   let allowed=new Set([mod(l+1,p),mod(-l-1,p)]);
   for(let t=-Math.floor(Math.sqrt(4*l));t<=Math.floor(Math.sqrt(4*l));t++)if(mod(t-l-1,4)===0)allowed.add(mod(t,p));
   let next=[];for(let s of states)for(let t of allowed){let eq=rref([...s.eq,...H.map((r,i)=>r.map((v,j)=>mod(v-(i===j?t:0),p)))],d,p);if(eq.length<d)next.push({eq,traces:[...s.traces,t]});}
   steps.push({l,matrix:H,allowed:[...allowed].sort((a,b)=>a-b),survivors:next.length,dimensions:next.map(s=>d-s.eq.length)});states=next;if(!states.length)break;
  }
  return {p,k,dimension:d,excluded:!states.length,extra,comm,steps,remaining:states.map(s=>s.traces)};
 }
 function trace(a,b,l){let s=0;for(let x=0;x<l;x++){let v=mod(x*(x-a)*(x+b),l);s+=v===0?0:pow(v,(l-1)/2,l)===1?1:-1;}return -s;}
 let results=primes.map(run);
 let examples=[];
 for(const [p,a,b] of [[17,-1,-16],[31,-1,32],[7,-1,8]]){
  const c=a+b, abs=[Math.abs(a),Math.abs(b),Math.abs(c)];
  const old=prior.results.find(x=>x.p===p),now=results.find(x=>x.p===p);
  let comparisons=[];
  for(const [level,data] of [[2,old],[8,now]]){
   if(level===2&&p===7)continue;
   let t=data.steps.map(s=>mod(trace(a,b,s.l),p));
   if(!data.remaining.some(r=>JSON.stringify(r)===JSON.stringify(t)))throw Error("example profile "+p+" level "+level);
   comparisons.push({level,traces:t});
  }
  examples.push({p,signedTerms:[a,b,c],positiveTerms:abs,comparisons});
 }
 return {status:"PASS",excluded:results.filter(x=>x.excluded).map(x=>x.p),notExcluded:results.filter(x=>!x.excluded).map(x=>x.p),extraCoefficientChecks:results.reduce((a,x)=>a+x.extra,0),commutationChecks:results.reduce((a,x)=>a+x.comm,0),examples,results};
}
const prior=JSON.parse(readFileSync(new URL('./results/fermatF18.json',import.meta.url),'utf8'));
console.log(JSON.stringify(auditF19(prior),null,2));

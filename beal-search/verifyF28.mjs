function auditF28(ps=[5,7,11,13,17,19,23,29,31]){
const mod=(a,p)=>(a%p+p)%p;
function pow(a,n,p){let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
function rankRows(A,n,p){let a=A.map(r=>r.map(x=>mod(x,p))),h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=pow(a[h][j],p-2,p);for(let t=j;t<n;t++)a[h][t]=mod(a[h][t]*u,p);for(let k=0;k<a.length;k++)if(k!==h&&a[k][j]){let v=a[k][j];for(let t=j;t<n;t++)a[k][t]=mod(a[k][t]-v*a[h][t],p);}h++;}return a.slice(0,h);}
const ells=[3,5,7,11,13,17,19,23];
function run(p){
 const k=p+1,h=(k-4)/2,d=k-3,N=(d+1)*Math.max(...ells)+1,one=Array(N).fill(0);one[0]=1;
 function mul(a,b){let r=Array(N).fill(0);for(let i=0;i<N;i++)if(a[i])for(let j=0;j<N-i;j++)if(b[j])r[i+j]=mod(r[i+j]+a[i]*b[j],p);return r;}
 let sig=Array(N).fill(0);for(let i=1;i<N;i++)for(let j=i;j<N;j+=i)sig[j]+=i;
 let A=one.slice(),C=one.slice();for(let n=1;n<N;n++){A[n]=mod(24*(sig[n]-(n%2?0:2*sig[n/2])),p);C[n]=mod(12*(sig[n]-(n%3?0:3*sig[n/3])),p);}
 let P=one.map((_,i)=>i%3?0:A[i/3]),inv=pow(24,p-2,p),Q=A.map((x,i)=>mod((x-P[i])*inv,p)),R=C.map((x,i)=>mod((x-P[i]-12*Q[i])*inv,p));
 let D=Array(N).fill(0);D[1]=1;for(let n=1;n<N;n++){let e=2*(1+(n%2===0)+(n%3===0)+(n%6===0));for(let i=0;i<e;i++)for(let j=N-1;j>=n;j--)D[j]=mod(D[j]-D[j-n],p);}
 const powers=(a,n)=>{let r=[one];for(let j=1;j<=n;j++)r.push(mul(r.at(-1),a));return r;};
 let PP=powers(P,h),RR=powers(R,h),forms=Array.from({length:d},(_,j)=>{let b=j%2,c=Math.floor(j/2),a=h-b-c;return mul(D,mul(PP[a],b?mul(Q,RR[c]):RR[c]));});
 for(let j=0;j<d;j++)if(forms[j].slice(0,j+1).some(Boolean)||forms[j][j+1]!==1)throw Error("basis "+p);
 let states=[{eq:[],traces:[]}],steps=[],extra=0,comm=0;
 for(const l of ells.filter(l=>l!==p)){
  const H=Array.from({length:d},()=>Array(d).fill(0));
  for(let j=0;j<d;j++){let f=forms[j],c=Array.from({length:d+1},(_,i)=>{let n=i+1;return mod(f[l*n]+(l!==3&&n%l===0?pow(l,k-1,p)*f[n/l]:0),p);});
   for(let i=0;i<d;i++){let x=c[i];H[i][j]=x;for(let t=i;t<=d;t++)c[t]=mod(c[t]-x*forms[i][t+1],p);}
   if(c.some(Boolean))throw Error("extra coefficient");extra++;
  }
  for(const {matrix:J} of steps)for(let i=0;i<d;i++)for(let j=0;j<d;j++){let v=0;for(let t=0;t<d;t++)v+=H[i][t]*J[t][j]-J[i][t]*H[t][j];if(mod(v,p))throw Error("commutation");comm++;}
  const allowed=new Set(l===3?[1,p-1]:[mod(l+1,p),mod(-l-1,p)]);if(l!==3)for(let t=-Math.floor(Math.sqrt(4*l));t<=Math.floor(Math.sqrt(4*l));t++)if(mod(t-l-1,4)===0)allowed.add(mod(t,p));
  let next=[];for(const s of states)for(const t of allowed){let eq=rankRows([...s.eq,...H.map((r,i)=>r.map((v,j)=>v-(i===j?t:0)))],d,p);if(eq.length<d)next.push({eq,traces:[...s.traces,t]});}
  steps.push({l,matrix:H,allowed:[...allowed].sort((a,b)=>a-b),survivors:next.length,dimensions:next.map(s=>d-s.eq.length)});states=next;if(!states.length)break;
 }
 return {p,k,dimension:d,steps,excluded:!states.length,extra,comm,remaining:states.map(s=>s.traces)};
}
const results=ps.map(run),ref=results.find(x=>x.p===31);
if(ref&&!ref.excluded)throw Error("31 exclusion not reproduced");
const finiteness=ps.map(p=>({p,coefficientProfilesUpper:(1+3*(p-1))**3,planeCurveGenus:(p-1)*(p-2)/2,fullLevelCurveGenus:1+(p-3)*(p*p-1)/4,exponentLegProfilesUpper:2*(p-1)**2*(1+2*(p-1))}));
return {status:"PASS",results,finiteness,totalExtra:results.reduce((a,x)=>a+x.extra,0),totalComm:results.reduce((a,x)=>a+x.comm,0)};
}
console.log(JSON.stringify(auditF28(),null,2));

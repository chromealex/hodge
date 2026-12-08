function auditF18(){
 const M=(x,p)=>(x%p+p)%p;
 const prime=p=>p>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,i)=>i+2).every(d=>p%d);
 function pow(x,n,p){let r=1;for(;n;n=Math.floor(n/2),x=M(x*x,p))if(n%2)r=M(r*x,p);return r;}
 function rref(A,n,p){let a=A.map(r=>r.map(x=>M(x,p))),h=0,piv=[];for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=pow(a[h][j],p-2,p);a[h]=a[h].map(x=>M(x*u,p));for(let k=0;k<a.length;k++)if(k!==h&&a[k][j]){let v=a[k][j];a[k]=a[k].map((x,t)=>M(x-v*a[h][t],p));}piv.push(j);h++;}return {rows:a.slice(0,h),piv};}
 const sig=(n,k)=>{let r=0;for(let i=1;i<=n;i++)if(n%i===0)r+=i**k;return r;};
 function run(p){
  let k=p+1,d=Math.max(0,Math.floor(k/4)-1);
  if(!d)return {p,k,dimension:d,steps:[],excluded:true,extraCoefficientChecks:0,commutationChecks:0};
  const ells=[3,5,7,11,13,17,19,23].filter(l=>l!==p);
  const N=(d+1)*Math.max(...ells)+1;
  const one=Array(N).fill(0);one[0]=1;
  function mul(a,b){let r=Array(N).fill(0);for(let i=0;i<N;i++)if(a[i])for(let j=0;j<N-i;j++)if(b[j])r[i+j]=M(r[i+j]+a[i]*b[j],p);return r;}
  function fp(a,n){let r=one;for(;n;n=Math.floor(n/2),a=mul(a,a))if(n%2)r=mul(r,a);return r;}
  const A=one.slice(),E4=one.slice();
  for(let n=1;n<N;n++){A[n]=M(24*sig(n,1)-(n%2===0?48*sig(n/2,1):0),p);E4[n]=M(240*sig(n,3),p);}
  const A2=mul(A,A),B=E4.map((x,i)=>M((x-A2[i])*pow(192%p,p-2,p),p));
  if(B[0]!==0||B[1]!==1)throw Error("B order");
  let D=Array(N).fill(0);D[1]=1;
  for(let n=1;n<N;n++){const exp=n%2===0?16:8;for(let e=0;e<exp;e++)for(let j=N-1;j>=n;j--)D[j]=M(D[j]-D[j-n],p);}
  if(D[1]!==1)throw Error("D order");
  const forms=Array.from({length:d},(_,j)=>mul(D,mul(fp(A,(k-8)/2-2*j),fp(B,j))));
  for(let j=0;j<d;j++){if(forms[j].slice(0,j+1).some(Boolean)||forms[j][j+1]!==1)throw Error("triangular basis");}
  let states=[{eq:[],traces:[]}],steps=[],extraCoefficientChecks=0,commutationChecks=0;
  for(const l of ells){
   const H=Array.from({length:d},()=>Array(d).fill(0));
   for(let j=0;j<d;j++){
    const f=forms[j],c=Array.from({length:d+1},(_,i)=>{let n=i+1;return M(f[l*n]+(n%l===0?pow(l,k-1,p)*f[n/l]:0),p);});
    for(let i=0;i<d;i++){let x=c[i];H[i][j]=x;for(let h=i;h<=d;h++)c[h]=M(c[h]-x*forms[i][h+1],p);}
    if(c.some(Boolean))throw Error("expansion");extraCoefficientChecks++;
   }
   for(const step of steps){let J=step.matrix;for(let i=0;i<d;i++)for(let j=0;j<d;j++){let v=0;for(let h=0;h<d;h++)v+=H[i][h]*J[h][j]-J[i][h]*H[h][j];if(M(v,p))throw Error("noncommuting Hecke operators");commutationChecks++;}}
   const allowed=new Set([M(l+1,p),M(-l-1,p)]);
   for(let t=-Math.floor(Math.sqrt(4*l));t<=Math.floor(Math.sqrt(4*l));t++)if(M(t-l-1,4)===0)allowed.add(M(t,p));
   let next=[];
   for(const s of states)for(const t of allowed){let rr=rref([...s.eq,...H.map((r,i)=>r.map((v,j)=>M(v-(i===j?t:0),p)))],d,p);if(rr.rows.length<d)next.push({eq:rr.rows,traces:[...s.traces,t]});}
   steps.push({l,allowed:[...allowed].sort((a,b)=>a-b),survivors:next.length,dimensions:next.map(s=>d-s.eq.length),matrix:H});
   states=next;if(!states.length)break;
  }
  if(p===7&&steps[0].matrix[0][0]!==12%7)throw Error("weight 8 known coefficient");
  if(p===11&&steps[0].matrix.some((r,i)=>r.some((v,j)=>v!==(i===j?252%11:0))))throw Error("weight 12 oldforms");
  return {p,k,dimension:d,steps,excluded:!states.length,remaining:states.map(s=>s.traces),extraCoefficientChecks,commutationChecks};
 }
 let results=[];for(let p=5;p<=101;p++)if(prime(p))results.push(run(p));
 return {status:"PASS",excluded:results.filter(x=>x.excluded).map(x=>x.p),notExcluded:results.filter(x=>!x.excluded).map(x=>x.p),extraCoefficientChecks:results.reduce((a,x)=>a+x.extraCoefficientChecks,0),commutationChecks:results.reduce((a,x)=>a+x.commutationChecks,0),results};
}
console.log(JSON.stringify(auditF18(),null,2));

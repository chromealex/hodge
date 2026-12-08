import {readFileSync} from 'node:fs';
function auditF38(prior,f37){
const mod=(a,p)=>(a%p+p)%p;
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function egcd(a,b){if(!b)return [a,1,0];let [g,x,y]=egcd(b,a%b);return [g,y,x-Math.trunc(a/b)*y];}
const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
function pow(a,n,p){let r=1;for(;n;n=Math.floor(n/2),a=mod(a*a,p))if(n%2)r=mod(r*a,p);return r;}
function build(L){
 const N=2*L,cs=3*(L+1),inv=Array(L).fill(0);for(let i=1;i<L;i++)inv[i]=pow(i,L-2,L);
 function id(c,d){let c2=mod(c,2),d2=mod(d,2),cl=mod(c,L),dl=mod(d,L);if(!c2&&!d2||!cl&&!dl)throw Error("nonprimitive");return (c2?d2:2)*(L+1)+(cl?mod(dl*inv[cl],L):L);}
 function crt(a,b){return b+L*mod(a-b,2);}
 let reps=[];
 for(let i=0;i<3;i++)for(let j=0;j<=L;j++){
  let c=crt(i===2?0:1,j===L?0:1),d=crt(i===2?1:i,j===L?1:j);
  if(!c)d=1;else while(gcd(c,d)!==1)d+=N;
  let [g,a,t]=egcd(d,c);if(g!==1||id(c,d)!==reps.length||a*d+t*c!==1)throw Error("lift");
  reps.push([a,-t,c,d]);
 }
 const sgn=[],pos=[],orient=[];
 for(let i=0;i<cs;i++){let [a,b,c,d]=reps[i],j=id(d,-c);if(j===i){pos[i]=0;sgn[i]=0;continue;}if(j>i){pos[i]=orient.length;sgn[i]=1;pos[j]=orient.length;sgn[j]=-1;orient.push(i);}}
 const n=orient.length;
 function row(entries){let out=new Int16Array(n);for(const [i,v] of entries)out[pos[i]]+=sgn[i]*v;return out;}
 let rel=reps.map(([a,b,c,d],i)=>row([[i,1],[id(c+d,-c),1],[id(d,-c-d),1]]));
 function path(a,c,sign,acc){
  if(!c)return;
  if(c<0){a=-a;c=-c;}
  let g=gcd(a,c);a/=g;c/=g;
  let pn=1,qn=0,pp=0,qq=1;
  while(c){let k=Math.floor(a/c),r=a-k*c;
   let p=k*pn+pp,q=k*qn+qq,det=p*qn-pn*q;
   if(Math.abs(det)!==1)throw Error("continued fraction");
   let j=id(q,det===1?qn:-qn);acc[pos[j]]+=sign*sgn[j];
   [pp,qq,pn,qn,a,c]=[pn,qn,p,q,c,r];
  }
 }
 function direct(l,g){let [a,b,c,d]=g,r=new Int16Array(n);if(N%l!==0){path(l*a,c,1,r);path(l*b,d,-1,r);}for(let j=0;j<l;j++){path(a+j*c,l*c,1,r);path(b+j*d,l*d,-1,r);}return r;}
 function merel(l){let list=[[1,0,0,l]];for(let r=-Math.floor(l/2);r<=Math.floor(l/2);r++){let x=l,y=-r,u=0,v=1,a=-l,b=r;list.push([x,y,u,v]);while(b){let z=a/b,q=Math.sign(z)*Math.floor(Math.abs(z)+0.5),c=a-b*q;[a,b]=[-b,c];[x,y,u,v]=[y,q*y-x,v,q*v-u];if(x*v-y*u!==l)throw Error("det");list.push([x,y,u,v]);}}return list;}
 function fast(l,g){let [a,b,c,d]=g;return row(merel(l).map(([x,y,u,v])=>[id(c*x+d*u,c*y+d*v),1]));}
 return {n,rel,reps,orient,direct,fast,cs};
}

function rref(A,n,p){let a=A.map(r=>Array.from(r,x=>mod(x,p))),h=0,piv=[];for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=pow(a[h][j],p-2,p);for(let t=j;t<n;t++)a[h][t]=mod(a[h][t]*u,p);for(let k=0;k<a.length;k++)if(k!==h&&a[k][j]){let v=a[k][j];for(let t=j;t<n;t++)a[k][t]=mod(a[k][t]-v*a[h][t],p);}piv.push(j);h++;}return {rows:a.slice(0,h),piv};}
function allowed(l){let s=new Set([l+1,-l-1]);for(let t=-Math.floor(Math.sqrt(4*l));t*t<=4*l;t++)if(mod(t-l-1,4)===0)s.add(t);return [...s];}


let results=[],cross=0,operatorChecks=0,traceChecks=0,commChecks=0,sturmChecks=0;
for(const row of prior.profiles.filter(x=>f37.results.some(y=>y.p===x.L&&y.q===x.p&&y.remaining))){
 const p=row.L,q=row.p,L=p,B=build(L),n=B.n;
 const rr=rref(B.rel,n,q),free=Array.from({length:n},(_,i)=>i).filter(i=>!rr.piv.includes(i)),d=free.length;
 const proj=r=>{let a=Array.from(r,x=>mod(x,q));for(let i=0;i<rr.piv.length;i++){let j=rr.piv[i],v=a[j];if(v)for(let k=j;k<n;k++)a[k]=mod(a[k]-v*rr.rows[i][k],q);}return free.map(j=>a[j]);};
 function boundary(i){let [a,b,c,e]=B.reps[B.orient[i]],div=[1,2,L,2*L],v=[0,0,0];let x=div.indexOf(gcd(c,2*L)),y=div.indexOf(gcd(e,2*L));if(x<3)v[x]++;if(y<3)v[y]--;return v;}
 let BD=free.map(boundary),dr=rref(Array.from({length:3},(_,j)=>BD.map(v=>v[j])),d,q),ab=Array.from({length:d},(_,j)=>j).filter(j=>!dr.piv.includes(j)),dim=ab.length;
 if(dim!==row.dim)throw Error("dimension");
 let C=ab.map(j=>{let v=Array(d).fill(0);v[j]=1;dr.piv.forEach((k,i)=>v[k]=mod(-dr.rows[i][j],q));return v;});
 function op(l){let h=free.map(i=>proj(B.direct(l,B.reps[B.orient[i]])));
 if(l!==2)for(let i=0;i<free.length;i++){let z=proj(B.fast(l,B.reps[B.orient[free[i]]]));if(z.some((v,j)=>v!==h[i][j]))throw Error("Hecke check");cross++;}
 return C.map(v=>{let w=Array(d).fill(0);for(let i=0;i<d;i++)if(v[i])for(let j=0;j<d;j++)w[j]=mod(w[j]+v[i]*h[i][j],q);for(let j=0;j<3;j++){if(mod(w.reduce((s,x,i)=>s+x*BD[i][j],0),q))throw Error("boundary");operatorChecks++;}return ab.map(i=>w[i]);});}

 const prev=f37.results.find(x=>x.p===p&&x.q===q), cache=new Map();
 function mat(l){if(!cache.has(l))cache.set(l,op(l));return cache.get(l);}
 const equations=(H,t)=>H.map((r,j)=>r.map((v,k)=>v-(j===k?t:0)));
 let states=[];
 for(const s of prev.profiles){
  let eq=[];
  for(let i=0;i<row.steps.length;i++)eq=rref([...eq,...equations(mat(row.steps[i]),s.original[i])],dim,q).rows;
  for(let i=0;i<prev.steps.length;i++)eq=rref([...eq,...equations(mat(prev.steps[i].l),s.extra[i])],dim,q).rows;
  if(eq.length>=dim)throw Error("F37 replay");
  let branches=[];
  for(const a2 of [1,2,q-1,q-2]){
   let eq2=rref([...eq,...equations(mat(2),a2)],dim,q).rows;
   if(eq2.length===dim)continue;
   const Bnd=(p+1)/2;
   let fail=[];
   if(a2!==1&&a2!==2)fail.push({l:2,reason:"non-Eisenstein sign"});
   for(let l=3;l<=Bnd;l+=2)if(prime(l)){
    sturmChecks++;
    if(rref([...eq2,...equations(mat(l),mod(l+1,q))],dim,q).rows.length!==eq2.length)fail.push({l,reason:"not scalar"});
   }
   branches.push({a2,dimension:dim-eq2.length,excluded:!fail.length,fail});
  }
  states.push({leg:s.leg,branches,remaining:branches.filter(x=>!x.excluded).length});
 }
 // U2 commutes with every good Hecke operator actually computed.
 const U=mat(2);for(const [l,H] of cache)if(l!==2)for(let i=0;i<dim;i++)for(let j=0;j<dim;j++){let v=0;for(let k=0;k<dim;k++)v+=U[i][k]*H[k][j]-H[i][k]*U[k][j];if(mod(v,q))throw Error("U2 commutator");commChecks++;}
 results.push({p,q,remaining:states.some(x=>x.remaining),legs:[0,1,2].map(leg=>states.some(s=>s.leg===leg&&s.remaining)),states});
}
return {status:"PASS",results,cross,operatorChecks,commChecks,sturmChecks,excluded:results.filter(x=>!x.remaining).length,excludedU2Only:results.filter(x=>x.states.every(s=>!s.branches.length)).length,legExcluded:[0,1,2].map(i=>results.filter(x=>!x.legs[i]).length)};
}
const inputs=['fermatF35.json','fermatF37.json'].map(p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8')));
console.log(JSON.stringify(auditF38(...inputs),null,2));

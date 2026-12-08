import {readFileSync} from 'node:fs';
function identify(prior,f37,f38){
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




let results=[],cross=0,operatorChecks=0,sturmChecks=0,commChecks=0;
for(const row of prior.profiles.filter(x=>x.L===43&&f38.results.some(y=>y.p===x.L&&y.q===x.p&&y.remaining))){
 const p=row.L,q=row.p,L=p,B=build(L),n=B.n;
 const rr=rref(B.rel,n,q),free=Array.from({length:n},(_,i)=>i).filter(i=>!rr.piv.includes(i)),d=free.length;
 const proj=r=>{let a=Array.from(r,x=>mod(x,q));for(let i=0;i<rr.piv.length;i++){let j=rr.piv[i],v=a[j];if(v)for(let k=j;k<n;k++)a[k]=mod(a[k]-v*rr.rows[i][k],q);}return free.map(j=>a[j]);};
 function boundary(i){let [a,b,c,e]=B.reps[B.orient[i]],div=[1,2,L,2*L],v=[0,0,0];let x=div.indexOf(gcd(c,2*L)),y=div.indexOf(gcd(e,2*L));if(x<3)v[x]++;if(y<3)v[y]--;return v;}
 let BD=free.map(boundary),dr=rref(Array.from({length:3},(_,j)=>BD.map(v=>v[j])),d,q),ab=Array.from({length:d},(_,j)=>j).filter(j=>!dr.piv.includes(j)),dim=ab.length;
 if(dim!==row.dim)throw Error("dimension");
 let C=ab.map(j=>{let v=Array(d).fill(0);v[j]=1;dr.piv.forEach((k,i)=>v[k]=mod(-dr.rows[i][j],q));return v;});
 function op(l){let h=free.map(i=>proj(B.direct(l,B.reps[B.orient[i]])));
 if(l!==2&&l!==p)for(let i=0;i<free.length;i++){let z=proj(B.fast(l,B.reps[B.orient[free[i]]]));if(z.some((v,j)=>v!==h[i][j]))throw Error("Hecke check");cross++;}
 return C.map(v=>{let w=Array(d).fill(0);for(let i=0;i<d;i++)if(v[i])for(let j=0;j<d;j++)w[j]=mod(w[j]+v[i]*h[i][j],q);for(let j=0;j<3;j++){if(mod(w.reduce((s,x,i)=>s+x*BD[i][j],0),q))throw Error("boundary");operatorChecks++;}return ab.map(i=>w[i]);});}

 const prev=f37.results.find(x=>x.p===p&&x.q===q), cache=new Map();
 function mat(l){if(!cache.has(l))cache.set(l,op(l));return cache.get(l);}
 const equations=(H,t)=>H.map((r,j)=>r.map((v,k)=>v-(j===k?t:0)));


 let branches=[];
 for(let j=0;j<prev.profiles.length;j++){
  const s=prev.profiles[j],bb=f38.results.find(x=>x.p===p&&x.q===q).states[j];if(s.leg!==bb.leg)throw Error("alignment");
  for(const a of bb.branches.filter(x=>!x.excluded)){
   let eq=[];
   for(let i=0;i<row.steps.length;i++)eq=rref([...eq,...equations(mat(row.steps[i]),s.original[i])],dim,q).rows;
   for(let i=0;i<prev.steps.length;i++)eq=rref([...eq,...equations(mat(prev.steps[i].l),s.extra[i])],dim,q).rows;
   eq=rref([...eq,...equations(mat(2),a.a2)],dim,q).rows;
   if(dim-eq.length!==a.dimension)throw Error("dimension");
   let ts=[];for(const l of [q,p]){let H=mat(l),vals=[];for(let t=0;t<q;t++){let e=rref([...eq,...equations(H,t)],dim,q).rows;if(e.length<dim)vals.push({t,dim:dim-e.length});}ts.push({l,vals});}branches.push({profile:j,leg:s.leg,a2:a.a2,ts});
  }
 }
 const U=mat(p);for(const [l,H] of cache)if(l!==p)for(let i=0;i<dim;i++)for(let j=0;j<dim;j++){let v=0;for(let k=0;k<dim;k++)v+=U[i][k]*H[k][j]-H[i][k]*U[k][j];if(mod(v,q))throw Error("Up commute");commChecks++;}
 results.push({p,q,branches});
}
return {results,cross,operatorChecks,sturmChecks,commChecks};
}

function localCheck(identification,f37,f41,f32){
const mod=(a,p)=>(a%p+p)%p;
function pow(a,n,p){let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
let pointChecks=0,localChecks=0,cosetChecks=0,results=[];
for(const row of identification.results){
 const p=row.p,q=row.q,Q=q*q,F=a=>mod((pow(a,q-1,Q)-1)/q,q),F2=F(2),Fp=F(p);
 const prior=f37.results.find(x=>x.p===p&&x.q===q),regular=f32.rows.find(x=>x.p===q);
 const groups=[];
 function tr(u){let n=1,s=0,sq=Array(q).fill(0);for(let y=0;y<q;y++)sq[y*y%q]++;for(let x=0;x<q;x++){let v=mod(x*(x-u)*(x+1),q);n+=sq[v];s+=!v?0:pow(v,(q-1)/2,q)===1?1:-1;}if(-s!==q+1-n||s*s>4*q||mod(-s-q-1,4))throw Error("point count");pointChecks++;return -s;}
 for(const br of row.branches){
  if(br.ts[0].l!==q||br.ts[0].vals.length!==1||br.ts[0].vals[0].t!==(q===5?1:2))throw Error("Tq scalar");
  if(br.ts[1].l!==p||br.ts[1].vals.length!==1||br.ts[1].vals[0].t!==1)throw Error("Up scalar");
  const aq=br.ts[0].vals[0].t, s=prior.profiles[br.profile],leg=s.leg;
  if(s.qt===null)throw Error("missing small coefficient set");
  const records=[];
  for(const id of s.qt){
    let e=Math.floor(id/(q-1)),t=id%(q-1)+1,A=mod(t*Fp+(leg===0?e*F2:0),q),C=leg===2?mod(e*F2,q):0;
    let good=[],normalized=mod(1-q*C,Q);
    for(let b=1;b<q;b++){
     let a=mod(-normalized-pow(b,q,Q),Q);localChecks++;
     if(a%q===0||F(a)!==A)continue;
     let u=mod(a,q),trace=tr(u),ok=[trace,-trace].some(z=>mod(z-aq,q)===0);
     good.push({b,a,u,trace,ok});
    }
    // Independently enumerate the full unit coefficient classes to replay the local test.
    let independent=false;const units=Array.from({length:Q-1},(_,i)=>i+1).filter(x=>x%q);
    for(const c of units.filter(x=>F(x)===C))for(const b of units.filter(x=>F(x)===0)){
     let a=mod(-c-b,Q);if(a%q===0||F(a)!==A)continue;
     cosetChecks++;let u=mod(a*pow(mod(c,q),q-2,q),q),trace=tr(u);
     if([trace,-trace].some(z=>mod(z-aq,q)===0))independent=true;
    }
    if(independent!==good.some(x=>x.ok))throw Error("local enumeration");
    let bad=[1,q-1].includes(aq)?[C===0,A===C,A===0]:[false,false,false];
    // For q=5 and even A, a positive q-valuation of A divisible by q
    // is forbidden by F32 with support primes p and 2.
    let split=regular.regular&&(leg===0&&e!==0?regular.withTwo:regular.noTwo).includes(p%q);
    let descent=(leg!==2||e===0)&&split&&bad[0];
    if(descent)bad[0]=false;
    records.push({id,e,t,A,C,good,bad,descent,pass:good.some(x=>x.ok)||bad.some(Boolean)});
  }
  groups.push({profile:br.profile,leg,a2:br.a2,aq,Up:br.ts[1].vals[0].t,ep:s.ep,records,remaining:records.filter(x=>x.pass).map(x=>x.id)});
 }
 results.push({p,q,Fp,F2,groups,remaining:groups.some(g=>g.remaining.length),legs:[0,1,2].map(leg=>groups.some(g=>g.leg===leg&&g.remaining.length))});
}
if(results.length!==2||results.find(x=>x.q===7).remaining||JSON.stringify(results.find(x=>x.q===5).legs)!=="[false,false,true]")throw Error("F42 reproduction");
return {status:"PASS",results,localChecks,cosetChecks,pointChecks,totalExcluded:f41.totalExcluded+1,remainingPairs:f41.remainingPairs-1};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
const [f35,f37,f38,f41,f32]=['fermatF35.json','fermatF37.json','fermatF38.json','fermatF41.json','fermatF32.json'].map(read);
const identification=identify(f35,f37,f38);
console.log(JSON.stringify({identification,...localCheck(identification,f37,f41,f32)},null,2));

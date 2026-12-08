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



let results=[],cross=0,operatorChecks=0,sturmChecks=0;
function reftrace(l){let s=Array(l).fill(0);for(let y=0;y<l;y++)s[y*y%l]++;let n=1;for(let x=0;x<l;x++)n+=s[mod(x*(x+1)*(x+32),l)];return l+1-n;}
for(const row of prior.profiles.filter(x=>x.L===31&&f38.results.some(y=>y.p===x.L&&y.q===x.p&&y.remaining))){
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

 let branches=[];
 for(let j=0;j<prev.profiles.length;j++){
  const s=prev.profiles[j],b=f38.results.find(x=>x.p===p&&x.q===q).states[j];
  if(s.leg!==b.leg)throw Error("alignment");
  for(const a of b.branches.filter(x=>!x.excluded)){
   let eq=[];
   for(let i=0;i<row.steps.length;i++)eq=rref([...eq,...equations(mat(row.steps[i]),s.original[i])],dim,q).rows;
   for(let i=0;i<prev.steps.length;i++)eq=rref([...eq,...equations(mat(prev.steps[i].l),s.extra[i])],dim,q).rows;
   eq=rref([...eq,...equations(mat(2),a.a2)],dim,q).rows;
   if(dim-eq.length!==a.dimension)throw Error("dimension");
   const tests=[];
   for(const l of [3,5,7,11,13]){
    let t=reftrace(l),ok=rref([...eq,...equations(mat(l),mod(t,q))],dim,q).rows.length===eq.length;tests.push({l,t,ok});sturmChecks++;
   }
   if(a.a2!==1||!tests.every(t=>t.ok))throw Error("reference identification");
   branches.push({profile:j,leg:s.leg,a2:a.a2,tests});
  }
 }
 const refq=reftrace(q);if([1,q-1].includes(mod(refq,q)))throw Error("local quotient");
 results.push({q,refq,branches});
}
if(results.length!==23)throw Error("identification count");
return {results,cross,operatorChecks,sturmChecks};
}
function sieve(f37,f38,f32,bound=12000){
const mod=(a,p)=>(a%p+p)%p;
function pow(a,n,p){let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
const M=7340033,G=3;if(pow(G,(M-1)/2,M)===1||pow(G,(M-1)/7,M)===1||!prime(M))throw Error("NTT root");
function ntt(a,inverse){let n=a.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j)[a[i],a[j]]=[a[j],a[i]];}for(let len=2;len<=n;len*=2){let w0=pow(G,(M-1)/len,M);if(inverse)w0=pow(w0,M-2,M);for(let i=0;i<n;i+=len){let w=1;for(let j=0;j<len/2;j++){let u=a[i+j],v=a[i+j+len/2]*w%M;a[i+j]=mod(u+v,M);a[i+j+len/2]=mod(u-v,M);w=w*w0%M;}}}if(inverse){let z=pow(n,M-2,M);for(let i=0;i<n;i++)a[i]=a[i]*z%M;}}
let cache=new Map(),directChecks=0,nttPoints=0,tupleChecks=0;
function table(l){if(cache.has(l))return cache.get(l);const sq=new Int8Array(l);for(let x=1;x<l;x++)sq[x*x%l]=1;for(let x=1;x<l;x++)if(!sq[x])sq[x]=-1;
let n=1;while(n<2*l-1)n*=2;if(n>2**20||l>=M/2)throw Error("NTT bound");let f=new Float64Array(n),g=new Float64Array(n);
for(let x=0;x<l;x++){f[x]=mod(sq[x]*sq[(x+1)%l],M);g[x]=mod(sq[mod(-x,l)],M);}ntt(f,false);ntt(g,false);for(let i=0;i<n;i++)f[i]=f[i]*g[i]%M;ntt(f,true);
const tr=new Int16Array(l);for(let x=0;x<l;x++){let v=mod(f[x]+(x+l<n?f[x+l]:0),M);tr[x]=-(v>M/2?v-M:v);if(x!==0&&x!==l-1&&(tr[x]*tr[x]>4*l||mod(tr[x]-l-1,4)))throw Error("trace bound");}
for(const u of new Set([0,1,2,l-1,Math.floor(l/2)])){let v=0;for(let x=0;x<l;x++)v-=sq[x]*sq[mod(x-u,l)]*sq[(x+1)%l];if(v!==tr[u])throw Error("NTT check");directChecks++;}
let ref=0;for(let x=0;x<l;x++)ref-=sq[x]*sq[(x+1)%l]*sq[(x+32)%l];nttPoints+=l;let r={tr,ref};cache.set(l,r);return r;}
let rows=[];
for(const row of f37.results.filter(x=>x.p===31&&f38.results.some(y=>y.p===x.p&&y.q===x.q&&y.remaining))){
const p=31,q=row.q,W=q*(q-1),Q=q*q,F=a=>mod((pow(a,q-1,Q)-1)/q,q),fq2=F(2),fqp=F(p),qRow=f32.rows.find(x=>x.p===q),tab=table(q),a0=tab.ref;
let js=Array.from({length:q},()=>new Set());
for(let c=0;c<q;c++){let C=mod(1-q*c,Q);for(let z=1;z<q;z++){let A=mod(-C-pow(z,q,Q),Q);if(A%q){let a=tab.tr[mod(A,q)];if([a,-a].some(t=>mod(t-a0,q)===0))js[c].add(F(A));}}}
let branches=[];
for(const [i,s] of row.profiles.entries()){
if(!f38.results.find(x=>x.p===p&&x.q===q).states[i].remaining)continue;
let ids=s.qt??Array.from({length:W},(_,i)=>i);
let keep=ids.filter(id=>{let e=Math.floor(id/(q-1)),t=id%(q-1)+1;if(s.leg===1&&e!==0)return false;let A=mod(t*fqp+(s.leg===0?e*fq2:0),q),C=s.leg===2?mod(e*fq2,q):0;
if(e===4||pow(mod((e-4)*t,q),(q-1)/2,q)!==1)return false;
if(qRow.regular&&p%q!==1&&(s.leg!==2||e===0)&&A!==fq2)return false;
return js[C].has(A);});
let pairs=s.ep.flatMap(ep=>keep.map(id=>ep*W+id));
if(s.excludeZero&&s.leg===2)pairs=pairs.filter(z=>z>=q-1);
branches.push({leg:s.leg,profile:i,initial:pairs.length,pairs});
}
let steps=[];
for(let l=3;l<=bound&&branches.some(s=>s.pairs.length);l+=2)if(l!==q&&l!==p&&prime(l)&&((l-1)%p===0||(l-1)%q===0)){
let P=(l-1)%p===0,Q=(l-1)%q===0,{tr,ref}=table(l);if([l+1,-l-1].some(t=>mod(t-ref,q)===0))continue;
let cp=x=>P?pow(x,(l-1)/p,l):0,cq=x=>Q?pow(x,(l-1)/q,l):0;
let S=new Set();for(let u=1;u<l-1;u++)if([tr[u],-tr[u]].some(t=>mod(t-ref,q)===0))S.add(cp(u)+","+cq(u)+","+cq(u+1));
let a2=Array.from({length:p},(_,i)=>cp(pow(2,i,l))),b2=Array.from({length:q},(_,i)=>cq(pow(2,i,l))),b31=Array.from({length:q},(_,i)=>cq(pow(31,i,l)));
let old=branches.reduce((a,b)=>a+b.pairs.length,0);
for(let s of branches)s.pairs=s.pairs.filter(z=>{let ep=Math.floor(z/W),id=z%W,e=Math.floor(id/(q-1)),t=id%(q-1)+1;
let A=a2[s.leg===2?mod(-ep,p):0],B=Q?b31[t]*b2[s.leg===0?e:s.leg===2?mod(-e,q):0]%l:0,C=b2[s.leg===2?mod(-e,q):0];tupleChecks++;return S.has(A+","+B+","+C);});
let now=branches.reduce((a,b)=>a+b.pairs.length,0);if(now!==old)steps.push({l,P,Q,ref,allowedTuples:S.size,remaining:now,legs:branches.map(s=>s.pairs.length)});
}
rows.push({q,a0,steps,branches:branches.map(s=>({leg:s.leg,profile:s.profile,initial:s.initial,remaining:s.pairs.length,pairs:s.pairs})),remaining:branches.reduce((a,b)=>a+b.pairs.length,0)});
}
return {status:"PASS",bound,rows,nttPoints,directChecks,tupleChecks,primes:cache.size};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
const [f35,f37,f38,f32]=['fermatF35.json','fermatF37.json','fermatF38.json','fermatF32.json'].map(read);
const identification=identify(f35,f37,f38),result=sieve(f37,f38,f32);
console.log(JSON.stringify({identification,...result},null,2));

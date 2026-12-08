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
const refs={13:["26a3",[1,0,1,0,0]],23:["46a1",[1,-1,0,-10,-12]],71:["142c1",[1,-1,0,-1,-3]]};
function reftrace(a,l){let [a1,a2,a3,a4,a6]=a,n=1;let s=Array(l).fill(0);for(let y=0;y<l;y++)s[y*y%l]++;for(let x=0;x<l;x++)n+=s[mod((a1*x+a3)**2+4*(x*x*x+a2*x*x+a4*x+a6),l)];return l+1-n;}
for(const row of prior.profiles.filter(x=>[13,23,71].includes(x.L)&&f38.results.some(y=>y.p===x.L&&y.q===x.p&&y.remaining))){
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
   const [name,v]=refs[p];let ts=[];for(let l=3;l<=p+1;l+=2)if(prime(l)){
   let t=reftrace(v,l),ok=rref([...eq,...equations(mat(l),mod(t,q))],dim,q).rows.length===eq.length;ts.push({l,t,ok});sturmChecks++;}
   if(!ts.every(t=>t.ok))throw Error("identification");branches.push({profile:j,leg:s.leg,a2:a.a2,ts});
  }
 }
 const U=mat(p);for(const [l,H] of cache)if(l!==p)for(let i=0;i<dim;i++)for(let j=0;j<dim;j++){let v=0;for(let k=0;k<dim;k++)v+=U[i][k]*H[k][j]-H[i][k]*U[k][j];if(mod(v,q))throw Error("Up commute");commChecks++;}
 const [name,v]=refs[p];results.push({p,q,name,v,branches});
}
if(results.length!==3||results.reduce((a,x)=>a+x.branches.length,0)!==4)throw Error("identification coverage");
return {results,cross,operatorChecks,sturmChecks,commChecks};
}
function localSieve(identification,f37,f40){
const mod=(a,l)=>(a%l+l)%l;
function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function trace(v,l){let [a1,a2,a3,a4,a6]=v,n=1;let s=new Int8Array(l);for(let y=1;y<l;y++)s[y*y%l]=1;for(let x=1;x<l;x++)if(!s[x])s[x]=-1;let a=0;for(let x=0;x<l;x++)a-=s[mod((a1*x+a3)**2+4*(x*x*x+a2*x*x+a4*x+a6),l)];return a;}
function invariants(v){let [a,b,c,d,e]=v,B=a*a+4*b,C=2*d+a*c,D=c*c+4*e,E=a*a*e+4*b*e-a*c*d+b*c*c-d*d;return {disc:-B*B*E-8*C*C*C-27*D*D+9*B*C*D,c4:B*B-24*C};}
function val(a,p){let n=0;if(!a)throw Error("zero valuation");while(a%p===0){n++;a/=p;}return n;}
const witnesses={13:[131,521,911,1171],23:[],71:[]};
let out=[],localChecks=0,pointChecks=0,characterChecks=0,tupleChecks=0;
for(const {p,q,v,name,branches} of identification.results){
 if(q!==5||branches.some(x=>x.leg!==2))throw Error("scope");
 const row=f37.results.find(x=>x.p===p&&x.q===q),W=q*(q-1),Q=q*q,F=x=>mod((pow(x,q-1,Q)-1)/q,q);
 const {disc:d,c4}=invariants(v),d2=val(d,2),dp=val(d,p),refq=trace(v,q);
 if(Math.abs(d)!==2**d2*p**dp||c4%2===0||c4%p===0||dp%q===0)throw Error("reference conductor");
 let pairs=[...new Set(branches.flatMap(br=>{let s=row.profiles[br.profile],ids=s.qt??Array.from({length:W},(_,i)=>i);return s.ep.flatMap(ep=>ids.map(id=>ep*W+id)).filter(z=>!s.excludeZero||z>=q-1);}))].sort((a,b)=>a-b);
 let initial=pairs.length,localTable=[];
 const ids=[...new Set(pairs.map(z=>z%W))];
 const allowedIds=new Set();
 for(const id of ids){let e=Math.floor(id/(q-1)),t=id%(q-1)+1,A=mod(t*F(p),q),C=mod(e*F(2),q);
 let dyadic=d2%q===0?e===4:e!==4&&pow(mod((e-4)*t*d2*dp,q),(q-1)/2,q)===1;
 let good=[],bad=[];
 for(let bb=1;bb<q;bb++){let c=1-q*C,a=mod(-c-pow(bb,q,Q),Q);if(a%q&&F(a)===A){let u=mod(a,q),tr=trace([0,1-u,0,-u,0],q);good.push({u,tr,ok:[tr,-tr].some(t=>mod(t-refq,q)===0)});pointChecks++;}localChecks++;}
 if([1,q-1].includes(mod(refq,q))){if(C===0)bad.push("A");if(A===C)bad.push("B");if(A===0)bad.push("C");}
 let pass=dyadic&&(good.some(x=>x.ok)||bad.length>0);
 localTable.push({id,e,t,A,C,dyadic,good,bad,pass});if(pass)allowedIds.add(id);
 }
 pairs=pairs.filter(z=>allowedIds.has(z%W));let local=pairs.length,steps=[];
 for(const l of witnesses[p]){
 if(!prime(l)||l===p||l===q||(l-1)%p!==0&&(l-1)%q!==0)throw Error("witness");
 let P=(l-1)%p===0,R=(l-1)%q===0,ref=trace(v,l);pointChecks++;if([l+1,-l-1].some(t=>mod(t-ref,q)===0)||ref*ref>4*l)throw Error("not forced good");
 let cp=x=>P?pow(x,(l-1)/p,l):0,cq=x=>R?pow(x,(l-1)/q,l):0,ap=Array.from({length:p},(_,i)=>cp(pow(2,i,l))),aq=Array.from({length:q},(_,i)=>cq(pow(2,i,l))),bp=Array.from({length:q},(_,i)=>cq(pow(p,i,l)));
 let targets=new Map();for(let z of pairs){let ep=Math.floor(z/W),id=z%W,e=Math.floor(id/(q-1)),t=id%(q-1)+1,key=ap[mod(-ep,p)]+","+(R?bp[t]*aq[mod(-e,q)]%l:0)+","+aq[mod(-e,q)];if(!targets.has(key))targets.set(key,[]);targets.get(key).push(z);tupleChecks++;}
 let sq=new Uint8Array(l);for(let x=0;x<l;x++)sq[x*x%l]++;
 let ok=new Set(),tables=new Map();
 for(let u=1;u<l-1;u++){let key=cp(u)+","+cq(u)+","+cq(u+1);characterChecks++;if(!targets.has(key))continue;let a=trace([0,1-u,0,-u,0],l),n=1;for(let x=0;x<l;x++)n+=sq[mod(x*(x-u)*(x+1),l)];if(a!==l+1-n||a*a>4*l||mod(a-l-1,4))throw Error("point count");pointChecks++;let pass=[a,-a].some(t=>mod(t-ref,q)===0);if(pass)ok.add(key);if(!tables.has(key))tables.set(key,[]);tables.get(key).push({u,a,pass});}
 let prev=pairs.length;pairs=[...ok].flatMap(k=>targets.get(k)).sort((a,b)=>a-b);steps.push({l,ref,before:prev,after:pairs.length,tables:[...targets].map(([key,zs])=>({key,tuples:zs,ratios:tables.get(key)||[]}))});
 }
 if(pairs.length)throw Error("remaining "+p);
 out.push({p,q,name,d,c4,d2,dp,refq,initial,local,remaining:pairs.length,localTable,steps});
}
return {status:"PASS",out,localChecks,pointChecks,characterChecks,tupleChecks,totalExcluded:f40.totalExcluded+out.length,remainingPairs:f40.remainingPairs-out.length};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
const [f35,f37,f38,f40]=['fermatF35.json','fermatF37.json','fermatF38.json','fermatF40.json'].map(read);
const identification=identify(f35,f37,f38);
console.log(JSON.stringify({identification,...localSieve(identification,f37,f40)},null,2));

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
for(const row of prior.profiles.filter(x=>x.L===43&&x.p===5&&f38.results.some(y=>y.p===x.L&&y.q===x.p&&y.remaining))){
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
 const reference=[1,-1,0,16,-10];
 function trace(l){const [a,b,c,d,e]=reference;let n=1;if(l===2){for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(mod(y*y+a*x*y+c*y-x*x*x-b*x*x-d*x-e,2)===0)n++;return 3-n;}let sq=new Uint8Array(l);for(let y=0;y<l;y++)sq[y*y%l]++;for(let x=0;x<l;x++)n+=sq[mod((a*x+c)**2+4*(x*x*x+b*x*x+d*x+e),l)];return l+1-n;}
 for(let j=0;j<prev.profiles.length;j++){
  const s=prev.profiles[j],bb=f38.results.find(x=>x.p===p&&x.q===q).states[j];if(s.leg!==bb.leg)throw Error("alignment");
  for(const a of bb.branches.filter(x=>!x.excluded)){
   let eq=[];
   for(let i=0;i<row.steps.length;i++)eq=rref([...eq,...equations(mat(row.steps[i]),s.original[i])],dim,q).rows;
   for(let i=0;i<prev.steps.length;i++)eq=rref([...eq,...equations(mat(prev.steps[i].l),s.extra[i])],dim,q).rows;
   eq=rref([...eq,...equations(mat(2),a.a2)],dim,q).rows;
   if(dim-eq.length!==a.dimension)throw Error("dimension");
   const tests=[];for(const l of [2,3,5,7,11,13,17,19,43]){let t=trace(l),rank=rref([...eq,...equations(mat(l),mod(t,q))],dim,q).rows.length;let ok=rank===eq.length;tests.push({l,t,ok,dimension:dim-rank});sturmChecks++;if(!ok)throw Error('reference mismatch');}branches.push({profile:j,leg:s.leg,a2:a.a2,tests});
  }
 }
 const U=mat(p);for(const [l,H] of cache)if(l!==p)for(let i=0;i<dim;i++)for(let j=0;j<dim;j++){let v=0;for(let k=0;k<dim;k++)v+=U[i][k]*H[k][j]-H[i][k]*U[k][j];if(mod(v,q))throw Error("Up commute");commChecks++;}
 results.push({p,q,reference,branches});
}
return {results,cross,operatorChecks,sturmChecks,commChecks};
}


function certificate(identification,f42){
 const mod=(a,l)=>(a%l+l)%l;
 function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
 function factors(n){let out=[];for(let i=2;i*i<=n;i++)if(n%i===0){out.push(i);while(n%i===0)n/=i;}if(n>1)out.push(n);return out;}
 const row=identification.results[0],p=row.p,q=row.q,v=row.reference;
 if(p!==43||q!==5||identification.results.length!==1||row.branches.length!==2)throw Error("identification coverage");
 const [a,b,c,d,e]=v,B=a*a+4*b,C=2*d+a*c,D=c*c+4*e,E=a*a*e+4*b*e-a*c*d+b*c*c-d*d;
 const disc=-B*B*E-8*C*C*C-27*D*D+9*B*C*D,c4=B*B-24*C;
 if(disc!==-2*43*5**5||[2,5,43].some(l=>c4%l===0))throw Error("semistability");
 const ts=row.branches[0].tests;
 const a3=ts.find(x=>x.l===3).t;
 if(pow(mod(a3*a3-12,5),2,5)!==4)throw Error("irreducibility witness");
 if(ts.find(x=>x.l===2).t!==-1||ts.find(x=>x.l===5).t!==1||ts.find(x=>x.l===43).t!==1)throw Error("multiplicative signs");
 const r=f42.results.find(x=>x.p===p&&x.q===q),groups=r.groups.filter(g=>g.remaining.length);
 if(groups.length!==1||groups[0].leg!==2||groups[0].remaining.length!==1||groups[0].remaining[0]!==5)throw Error("F42 coefficients");
 let ep=groups[0].ep.slice(),steps=[],pointChecks=0,characterChecks=0,subgroupChecks=0;
 for(const l of [431,1291,1721]){
  if(!prime(l)||(l-1)%(2*p*q))throw Error("witness prime");
  const sq=new Int8Array(l);for(let x=1;x<l;x++)sq[x*x%l]=1;for(let x=1;x<l;x++)if(!sq[x])sq[x]=-1;
  let ref=0,nref=1;for(let x=0;x<l;x++){let k=mod((a*x+c)**2+4*(x*x*x+b*x*x+d*x+e),l);ref-=sq[k];nref+=1+sq[k];}
  if(ref!==l+1-nref||ref*ref>4*l||[l+1,-l-1].some(t=>mod(t-ref,q)===0))throw Error("forced good");pointChecks++;
  let cp=x=>pow(x,(l-1)/p,l),cq=x=>pow(x,(l-1)/q,l),c2p=cp(2),c2q=cq(2),c43=cq(43);
  const targetQ=mod(pow(c43,2,l)*pow(c2q,4,l),l),targetSum=pow(c2q,4,l);
  const targets=new Map();for(let x of ep){let k=pow(c2p,mod(-x,p),l);if(!targets.has(k))targets.set(k,[]);targets.get(k).push(x);}
  const fac=factors(l-1);let g=2;while(fac.some(d=>pow(g,(l-1)/d,l)===1))g++;
  const logs=new Int32Array(l).fill(-1);let x=1;for(let j=0;j<l-1;j++){if(logs[x]>=0)throw Error("log cycle");logs[x]=j;x=x*g%l;}
  if(x!==1||logs.slice(1).some(x=>x<0))throw Error("log coverage");
  const pp=Array.from({length:p},(_,i)=>pow(g,i*(l-1)/p,l)),qq=Array.from({length:q},(_,i)=>pow(g,i*(l-1)/q,l));
  const keys=new Map();for(let u=1;u<l-1;u++){const k=cp(u),j=cq(u),k1=cq(u+1);if(k!==pp[logs[u]%p]||j!==qq[logs[u]%q]||k1!==qq[logs[u+1]%q])throw Error("character");characterChecks++;if(targets.has(k)&&j===targetQ&&k1===targetSum){if(!keys.has(k))keys.set(k,[]);keys.get(k).push(u);}}
  const accepted=new Set(),tables=[];
  for(const [k,es] of targets){let i=pp.indexOf(k),j=qq.indexOf(targetQ),h=qq.indexOf(targetSum);if(Math.min(i,j,h)<0)throw Error("target");let j0=i;while(j0%q!==j)j0+=p;let list=[];for(let k0=j0;k0<l-1;k0+=p*q){let u=pow(g,k0,l);if(u!==l-1&&logs[u+1]%q===h)list.push(u);}list.sort((a,b)=>a-b);if(JSON.stringify(list)!==JSON.stringify(keys.get(k)||[]))throw Error("CRT list");subgroupChecks++;
   let table=[];for(const u of list){let t=0,n=1;for(let x=0;x<l;x++){let s=sq[x]*sq[(x+1)%l]*sq[mod(x-u,l)];t-=s;n+=1+s;}if(t!==l+1-n||t*t>4*l||mod(t-l-1,4))throw Error("trace");pointChecks++;let ok=[t,-t].some(a=>mod(a-ref,q)===0);table.push({u,t,ok});if(ok)accepted.add(k);}
   tables.push({target:k,ep:es,table});
  }
  let after=ep.filter(e=>accepted.has(pow(c2p,mod(-e,p),l)));steps.push({l,ref,primitiveRoot:g,targetQ,targetSum,before:ep,after,tables});ep=after;
 }
 if(ep.length||JSON.stringify(steps.map(s=>s.after.length))!=="[4,2,0]")throw Error("F43 reproduction");
 return {status:"PASS",reference:{v,disc,c4,a3,irreducibleDiscriminant:mod(a3*a3-12,5)},steps,pointChecks,characterChecks,subgroupChecks,totalExcluded:f42.totalExcluded+1,remainingPairs:f42.remainingPairs-1};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
const [f35,f37,f38,f42]=['fermatF35.json','fermatF37.json','fermatF38.json','fermatF42.json'].map(read);
const identification=identify(f35,f37,f38);
console.log(JSON.stringify({identification,...certificate(identification,f42)},null,2));

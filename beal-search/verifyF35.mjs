function auditF35(){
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
 function direct(l,g){let [a,b,c,d]=g,r=new Int16Array(n);path(l*a,c,1,r);path(l*b,d,-1,r);for(let j=0;j<l;j++){path(a+j*c,l*c,1,r);path(b+j*d,l*d,-1,r);}return r;}
 function merel(l){let list=[[1,0,0,l]];for(let r=-Math.floor(l/2);r<=Math.floor(l/2);r++){let x=l,y=-r,u=0,v=1,a=-l,b=r;list.push([x,y,u,v]);while(b){let z=a/b,q=Math.sign(z)*Math.floor(Math.abs(z)+0.5),c=a-b*q;[a,b]=[-b,c];[x,y,u,v]=[y,q*y-x,v,q*v-u];if(x*v-y*u!==l)throw Error("det");list.push([x,y,u,v]);}}return list;}
 function fast(l,g){let [a,b,c,d]=g;return row(merel(l).map(([x,y,u,v])=>[id(c*x+d*u,c*y+d*v),1]));}
 return {n,rel,reps,orient,direct,fast,cs};
}

function rref(A,n,p){let a=A.map(r=>Array.from(r,x=>mod(x,p))),h=0,piv=[];for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=pow(a[h][j],p-2,p);for(let t=j;t<n;t++)a[h][t]=mod(a[h][t]*u,p);for(let k=0;k<a.length;k++)if(k!==h&&a[k][j]){let v=a[k][j];for(let t=j;t<n;t++)a[k][t]=mod(a[k][t]-v*a[h][t],p);}piv.push(j);h++;}return {rows:a.slice(0,h),piv};}
function allowed(l){let s=new Set([l+1,-l-1]);for(let t=-Math.floor(Math.sqrt(4*l));t*t<=4*l;t++)if(mod(t-l-1,4)===0)s.add(t);return [...s];}
const ps=[5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101],ells=[3,5,7,11,13,17,19,23,29,31,37,41,43];
const profiles=new Map();let systems=0,stepsCount=0,cross=0,boundaryChecks=0,operatorChecks=0;
for(const L of ps){
 const B=build(L),n=B.n;
 const tests=ells.filter(l=>l!==L);
 const H=tests.map(l=>B.orient.map(i=>B.direct(l,B.reps[i])));
 const F=tests.map(l=>B.orient.map(i=>B.fast(l,B.reps[i])));
 for(const p of ps)if(p!==L){
  const rr=rref(B.rel,n,p),free=Array.from({length:n},(_,i)=>i).filter(i=>!rr.piv.includes(i)),d=free.length;
  const proj=r=>{let a=Array.from(r,x=>mod(x,p));for(let i=0;i<rr.piv.length;i++){let j=rr.piv[i],v=a[j];if(v)for(let k=j;k<n;k++)a[k]=mod(a[k]-v*rr.rows[i][k],p);}return free.map(j=>a[j]);};
  const expected=(L+3-(L%4===1?2:0))/2;
  if(d!==expected)throw Error("relative dimension");
  function boundary(i){let [a,b,c,e]=B.reps[B.orient[i]],div=[1,2,L,2*L],v=[0,0,0];let x=div.indexOf(gcd(c,2*L)),y=div.indexOf(gcd(e,2*L));if(x<3)v[x]++;if(y<3)v[y]--;return v;}
  let BD=free.map(boundary);
  for(const row of B.rel){let t=[0,0,0];for(let i=0;i<n;i++)if(row[i]){let b=boundary(i);for(let j=0;j<3;j++)t[j]+=row[i]*b[j];}if(t.some(Boolean))throw Error("boundary relation");boundaryChecks++;}
  let dr=rref(Array.from({length:3},(_,j)=>BD.map(v=>v[j])),d,p);
  if(dr.piv.length!==3)throw Error("boundary rank");
  let ab=Array.from({length:d},(_,j)=>j).filter(j=>!dr.piv.includes(j)),dim=ab.length;
  let C=ab.map(j=>{let v=Array(d).fill(0);v[j]=1;dr.piv.forEach((k,i)=>v[k]=mod(-dr.rows[i][j],p));return v;});
  let states=[{eq:[],traces:[]}],steps=[],counts=[];
  for(let k=0;k<tests.length;k++){
   let l=tests[k];if(l===p)continue;
   let h=free.map(i=>proj(H[k][i]));
   if(p===ps.find(x=>x!==L))for(let i=0;i<n;i++){let a=proj(H[k][i]),b=proj(F[k][i]);if(a.some((x,j)=>x!==b[j]))throw Error("operator crosscheck");cross++;}
   let HA=C.map(v=>{let w=Array(d).fill(0);for(let i=0;i<d;i++)if(v[i])for(let j=0;j<d;j++)w[j]=mod(w[j]+v[i]*h[i][j],p);
   for(let j=0;j<3;j++){if(mod(w.reduce((s,x,i)=>s+x*BD[i][j],0),p))throw Error("Hecke boundary");operatorChecks++;}
   return ab.map(i=>w[i]);});
   let next=[];
   for(let s of states)for(let t of new Set(allowed(l).map(x=>mod(x,p)))){let e=rref([...s.eq,...HA.map((r,i)=>r.map((v,j)=>v-(i===j?t:0)))],dim,p);if(e.piv.length<dim)next.push({eq:e.rows,traces:[...s.traces,t]});}
   states=next;steps.push(l);counts.push(states.length);stepsCount++;if(!states.length)break;
  }
  profiles.set(p+":"+L,{p,L,dim,steps,counts,remaining:states.map(x=>x.traces)});systems++;
 }
}
let exclusions=[],survivors=[],individual=0,pairedChecks=0;
for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){
 let p=ps[i],q=ps[j],a=profiles.get(p+":"+q),b=profiles.get(q+":"+p);
 if(!a.remaining.length||!b.remaining.length){individual++;exclusions.push({p,q,reason:"individual",a:a.remaining.length,b:b.remaining.length});continue;}
 let count=0,witnesses=[];for(let x of a.remaining)for(let y of b.remaining){let w=null;for(let k=0;k<a.steps.length;k++){let l=a.steps[k],h=b.steps.indexOf(l);if(h>=0){pairedChecks++;if(!allowed(l).some(t=>mod(t,p)===x[k]&&mod(t,q)===y[h])){w={l,residues:[x[k],y[h]],allowed:allowed(l)};break;}}}if(w)witnesses.push(w);else count++;}
 (count?survivors:exclusions).push({p,q,reason:"joint",count,a:a.remaining.length,b:b.remaining.length,witnesses});
}
if(systems!==552||exclusions.length!==276||individual!==272||survivors.length)throw Error("F35 exclusion not reproduced");
return {status:"PASS",systems,stepsCount,cross,individual,boundaryChecks,operatorChecks,pairedChecks,exclusions,survivors,profiles:[...profiles.values()]};
}
console.log(JSON.stringify(auditF35(),null,2));

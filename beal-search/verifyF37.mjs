import {readFileSync} from 'node:fs';
function auditF37(prior,f32,f36,bound=500){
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


let results=[],cross=0,traceChecks=0,operatorChecks=0,coefficientChecks=0,localChecks=0,jointChecks=0;
for(const row of prior.profiles.filter(x=>x.remaining.length)){
 const p=row.L,q=row.p,L=p,B=build(L),n=B.n;
 const rr=rref(B.rel,n,q),free=Array.from({length:n},(_,i)=>i).filter(i=>!rr.piv.includes(i)),d=free.length;
 const proj=r=>{let a=Array.from(r,x=>mod(x,q));for(let i=0;i<rr.piv.length;i++){let j=rr.piv[i],v=a[j];if(v)for(let k=j;k<n;k++)a[k]=mod(a[k]-v*rr.rows[i][k],q);}return free.map(j=>a[j]);};
 function boundary(i){let [a,b,c,e]=B.reps[B.orient[i]],div=[1,2,L,2*L],v=[0,0,0];let x=div.indexOf(gcd(c,2*L)),y=div.indexOf(gcd(e,2*L));if(x<3)v[x]++;if(y<3)v[y]--;return v;}
 let BD=free.map(boundary),dr=rref(Array.from({length:3},(_,j)=>BD.map(v=>v[j])),d,q),ab=Array.from({length:d},(_,j)=>j).filter(j=>!dr.piv.includes(j)),dim=ab.length;
 if(dim!==row.dim)throw Error("dimension");
 let C=ab.map(j=>{let v=Array(d).fill(0);v[j]=1;dr.piv.forEach((k,i)=>v[k]=mod(-dr.rows[i][j],q));return v;});
 function op(l){let h=free.map(i=>proj(B.direct(l,B.reps[B.orient[i]])));
 for(let i=0;i<free.length;i++){let z=proj(B.fast(l,B.reps[B.orient[free[i]]]));if(z.some((v,j)=>v!==h[i][j]))throw Error("Hecke check");cross++;}
 return C.map(v=>{let w=Array(d).fill(0);for(let i=0;i<d;i++)if(v[i])for(let j=0;j<d;j++)w[j]=mod(w[j]+v[i]*h[i][j],q);for(let j=0;j<3;j++){if(mod(w.reduce((s,x,i)=>s+x*BD[i][j],0),q))throw Error("boundary");operatorChecks++;}return ab.map(i=>w[i]);});}

 const W=q*(q-1),q2=q*q,F=x=>mod((pow(x,q-1,q2)-1)/q,q);
 const qRow=f32.rows.find(x=>x.p===q),fq2=F(2),fqp=F(p);
 let local=Array.from({length:q},()=>new Set());
 for(let c=0;c<q;c++){let C=mod(1-q*c,q2);for(let z=1;z<q;z++){let A=mod(-C-pow(z,q,q2),q2);if(A%q)local[c].add(F(A));}}
 function localOK(leg,id){const e=Math.floor(id/(q-1)),t=id%(q-1)+1,A=mod(t*fqp+(leg===0?e*fq2:0),q),C=leg===2?mod(e*fq2,q):0;
 let absent=local[C].has(A),onA=C===0,onB=A===C,onC=A===0;
 if(qRow.regular&&p%q!==1&&(leg!==2||e===0)){
  absent=absent&&A===fq2;onB=onB&&A===0;onC=onC&&A===0;
  let split=(leg===0&&e!==0?qRow.withTwo:qRow.noTwo).includes(p%q);if(split)onA=false;
 }
 localChecks++;return absent||onA||onB||onC;
 }
 let states=row.remaining.flatMap(v=>[0,1,2].map(leg=>({eq:[],traces:v,extra:[],leg,ep:leg===0?[0]:Array.from({length:p},(_,i)=>i),qt:Array.from({length:W},(_,i)=>i).filter(i=>(leg!==1||Math.floor(i/(q-1))===0)&&localOK(leg,i)),pairs:null}))).filter(s=>s.qt.length);
 const old=f36.results.find(x=>x.p===p&&x.q===q);
 if(!old)throw Error("F36 row");
 if(!old.remaining)states=states.filter(s=>s.leg===2);
 for(let i=0;i<row.steps.length;i++){let H=op(row.steps[i]);for(let s of states){s.eq=rref([...s.eq,...H.map((r,j)=>r.map((v,k)=>v-(j===k?s.traces[i]:0)))],dim,q).rows;if(s.eq.length===dim)throw Error("profile replay");}}
 let steps=[];
 for(let l=3;l<=bound&&states.length;l+=2)if(l!==p&&l!==q&&prime(l)&&((l-1)%p===0||(l-1)%q===0)){
 const P=(l-1)%p===0,Q=(l-1)%q===0,chiP=x=>P?pow(x,(l-1)/p,l):0,chiQ=x=>Q?pow(x,(l-1)/q,l):0;
 const sq=Array(l).fill(0);for(let y=0;y<l;y++)sq[y*y%l]++;
 const T=new Map(),add=(a,k)=>{if(!T.has(a))T.set(a,new Set());T.get(a).add(k);};
 for(let u=1;u<l-1;u++){
 let count=1;for(let x=0;x<l;x++)count+=sq[mod(x*(x-u)*(x+1),l)];
 let a=l+1-count;if(a*a>4*l||mod(a-l-1,4))throw Error("trace bound");traceChecks++;
 let key=chiP(u)+","+chiQ(u)+","+chiQ(u+1);
 add(mod(a,q),key);add(mod(-a,q),key);
 }
 let H=op(l),next=[],bad=new Set([mod(l+1,q),mod(-l-1,q)]);
 let pow2p=Array.from({length:p},(_,i)=>chiP(pow(2,i,l))),pow2q=Array.from({length:q},(_,i)=>chiQ(pow(2,i,l))),powersP=Array.from({length:q},(_,i)=>chiQ(pow(p,i,l)));
 for(let s of states){
  let k=row.steps.indexOf(l);
  for(let t of new Set([...T.keys(),...bad])){
   if(k>=0&&s.traces[k]!==t)continue;
   let ep=s.ep,qt=s.qt,pairs=s.pairs;
   if(!bad.has(t)){
    const set=T.get(t);
    const kp=e=>pow2p[s.leg===2?mod(-e,p):0];
    const kq=id=>{let e=Math.floor(id/(q-1)),v=id%(q-1)+1;let A=Q?mod(powersP[v]*pow2q[s.leg===0?e:s.leg===2?mod(-e,q):0],l):0,B=pow2q[s.leg===2?mod(-e,q):0];return A+","+B;};
    if(P&&Q){
      let all=pairs===null?ep.flatMap(e=>qt.map(id=>e*W+id)):pairs;
      pairs=all.filter(z=>{jointChecks++;return set.has(kp(Math.floor(z/W))+","+kq(z%W));});
      if(!pairs.length)continue;
      ep=[...new Set(pairs.map(z=>Math.floor(z/W)))];qt=[...new Set(pairs.map(z=>z%W))];
    }else if(P){ep=ep.filter(e=>{coefficientChecks++;return set.has(kp(e)+",0,0");});}
    else {qt=qt.filter(id=>{coefficientChecks++;return set.has("0,"+kq(id));});}
    if(pairs!==null&&!(P&&Q)){
      let es=new Set(ep),ts=new Set(qt);pairs=pairs.filter(z=>es.has(Math.floor(z/W))&&ts.has(z%W));if(!pairs.length)continue;
      ep=[...new Set(pairs.map(z=>Math.floor(z/W)))];qt=[...new Set(pairs.map(z=>z%W))];
    }
   }
   if(!ep.length||!qt.length)continue;
   let eq=rref([...s.eq,...H.map((r,j)=>r.map((v,k)=>v-(j===k?t:0)))],dim,q).rows;
   if(eq.length<dim)next.push({eq,traces:s.traces,extra:[...s.extra,t],leg:s.leg,ep,qt,pairs});
  }
 }
 states=next;steps.push({l,P,Q,remaining:states.length,legs:[0,1,2].map(leg=>states.filter(x=>x.leg===leg).length)});
 }
 for(let s of states)if(s.leg===2&&!old.remaining){
   if(s.pairs===null){
     if(s.ep.includes(0)&&s.qt.some(id=>id<q-1)){
       if(s.ep.length===1){s.qt=s.qt.filter(id=>id>=q-1);}
       else if(s.qt.every(id=>id<q-1)){s.ep=s.ep.filter(e=>e!==0);}
       else {s.excludeZero=true;}
     }
   }else{s.pairs=s.pairs.filter(z=>z>=q-1);s.ep=[...new Set(s.pairs.map(z=>Math.floor(z/W)))];s.qt=[...new Set(s.pairs.map(z=>z%W))];}
 }
 states=states.filter(s=>s.ep.length&&s.qt.length&&(s.pairs===null||s.pairs.length));
 const details=states.map(s=>({original:s.traces,extra:s.extra,leg:s.leg,ep:s.ep,qtCount:s.qt.length,qt:s.qt.length<=100?s.qt:null,pairCount:s.pairs===null?s.ep.length*s.qt.length-(s.excludeZero?s.qt.filter(id=>id<q-1).length:0):s.pairs.length,explicitJoint:s.pairs!==null,excludeZero:!!s.excludeZero}));
 results.push({p,q,steps,remaining:states.length,legs:[0,1,2].map(leg=>states.filter(x=>x.leg===leg).length),profiles:details});
}
const initialExcluded=prior.profiles.filter(x=>!x.remaining.length).length;
const result={status:"PASS",bound,initialExcluded,additionalExcluded:results.filter(x=>!x.remaining).length,totalExcluded:initialExcluded+results.filter(x=>!x.remaining).length,legExcluded:[0,1,2].map(i=>initialExcluded+results.filter(x=>!x.legs[i]).length),remainingPairs:results.filter(x=>x.remaining).length,results,cross,traceChecks,operatorChecks,coefficientChecks,localChecks,jointChecks};
if(bound===500&&(result.totalExcluded!==472||JSON.stringify(result.legExcluded)!=="[514,516,472]"))throw Error("F37 count");
return result;
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
console.log(JSON.stringify(auditF37(read('fermatF35.json'),read('fermatF32.json'),read('fermatF36.json')),null,2));

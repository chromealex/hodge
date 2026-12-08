import {readFileSync} from 'node:fs';
function auditF47(f45,f46){
const mod=(a,l)=>(a%l+l)%l;
function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function factors(n){let out=[];for(let i=2;i*i<=n;i++)if(n%i===0){out.push(i);while(n%i===0)n/=i;}if(n>1)out.push(n);return out;}
const witnesses={37:[32117],47:[20399,142787,326369,489553],53:[92009],59:[691363],61:[79423,847169],67:[145391,174469,348937,494327],71:[585467,1479073],73:[190093,285139,728687,918779],79:[102859],89:[463513],97:[210491,252589,1136647],101:[]};
if(f46.remainingThirdExponents!==12||f46.totalExcludedPairs!==551)throw Error("F46 input");
const all=f45.rows.filter(x=>f45.bothOnly.includes(x.r)).map(x=>({r:x.r,groups:[{name:"absent",mask:3,ids:x.groups[2].ts.map(t=>t*x.r)}]})).concat(f46.rows.filter(x=>!f46.excluded.includes(x.r)).map(x=>({r:x.r,groups:x.groups.filter(g=>g.n).map(g=>({name:g.name,mask:g.mask,ids:g.ids.slice()}))}))).sort((a,b)=>a.r-b.r);
if(all.length!==12||JSON.stringify(all.map(x=>x.r))!==JSON.stringify(Object.keys(witnesses).map(Number))||all.some(x=>x.groups.some(g=>g.mask===1)))throw Error("coverage");
let rows=[],referenceCounts=0,pointCounts=0,cosetChecks=0,characterChecks=0,tupleChecks=0,ratioCandidates=0;
for(const row of all){const r=row.r;let groups=row.groups,steps=[];
const initial=groups.map(g=>({name:g.name,mask:g.mask,n:g.ids.length}));
for(const l of witnesses[r]){
 if(!prime(l)||l===r||(l-1)%(434*r)||l*l>=2**53)throw Error("auxiliary prime");
 const sq=new Int8Array(l);
 for(let x=1;x<l;x++)sq[x*x%l]=1;
 for(let x=1;x<l;x++)if(!sq[x])sq[x]=-1;
 const f=new Int8Array(l);let ref=0,nref=1;
 for(let x=0;x<l;x++){f[x]=sq[x]*sq[(x+1)%l];let z=f[x]*sq[(x+32)%l];ref-=z;nref+=1+z;}
 if(ref!==l+1-nref||ref*ref>4*l||mod(ref-l-1,4)||[l+1,-l-1].some(t=>mod(t-ref,7)===0))throw Error("forced good");referenceCounts++;
 const fac=factors(l-1);let g=2;while(fac.some(d=>pow(g,(l-1)/d,l)===1))g++;
 if(pow(g,l-1,l)!==1||fac.some(d=>pow(g,(l-1)/d,l)===1))throw Error("primitive root");
 const root=d=>Array.from({length:d},(_,j)=>pow(g,j*(l-1)/d,l)),pp=root(31),qq=root(7),rr=root(r);
 const cp=x=>pow(x,(l-1)/31,l),cq=x=>pow(x,(l-1)/7,l),cr=x=>pow(x,(l-1)/r,l);
 const kp=cp(4),kq=cq(mod(31*pow(32,l-2,l),l)),ks=cq(pow(32,l-2,l)),c31=cr(31),crr=cr(r);
 if(kp!==cp(pow(pow(2,215,l),l-2,l))||kq!==cq(mod(pow(31,155,l)*pow(pow(2,215,l),l-2,l),l))||ks!==cq(pow(pow(2,215,l),l-2,l)))throw Error("coefficient reduction");
 const ip=pp.indexOf(kp),iq=qq.indexOf(kq),ir31=rr.indexOf(c31),irr=rr.indexOf(crr);
 if(Math.min(ip,iq,ir31,irr)<0)throw Error("character image");
 let base=ip;while(base%7!==iq)base+=31;
 const targetMap=new Map();
 for(const group of groups)for(const id of group.ids){let t=Math.floor(id/r),k=id%r;if(t<0||t>=r||k<0||k>=r)throw Error("tuple");const j=mod(t*ir31+k*irr,r);if(rr[j]!==pow(c31,t,l)*pow(crr,k,l)%l)throw Error("target log");tupleChecks++;if(!targetMap.has(j))targetMap.set(j,[]);targetMap.get(j).push(id);}
 const accepted=new Set(),tables=[],stride=217*r,step=pow(g,stride,l);
 for(const [j,ids] of targetMap){
  let j0=base;while(j0%r!==j)j0+=217;
  if(j0<0||j0>=stride||j0%31!==ip||j0%7!==iq||j0%r!==j)throw Error("CRT");
  let list=[],fullCoset=[],u=pow(g,j0,l);
  // Complete CRT coset: exactly (ell-1)/(31*7*r) elements.
  for(let n=j0;n<l-1;n+=stride,u=u*step%l){
   if(u!==pow(g,n,l)||cp(u)!==kp||cq(u)!==kq||cr(u)!==rr[j])throw Error("coset element");
   characterChecks++;fullCoset.push(u);
   if(u!==l-1&&cq(u+1)===ks)list.push(u);
  }
  if(fullCoset.length!==(l-1)/stride||new Set(fullCoset).size!==fullCoset.length)throw Error("coset completeness");cosetChecks++;
  // Re-enumerate the same coset using the subgroup equation
  // u^((ell-1)/(31*7*r)) = g^(j0*(ell-1)/(31*7*r)).
  // Instead of scanning the entire field, traverse the independent
  // generator of the 31*7-th-power coset, testing the r-character.
  const second=[],step2=pow(g,217,l);let v=pow(g,base,l);
  for(let n=base;n<l-1;n+=217,v=v*step2%l){
   if(cr(v)===rr[j]&&v!==l-1&&cq(v+1)===ks)second.push(v);
  }
  const sorted=x=>x.slice().sort((a,b)=>a-b);
  if(JSON.stringify(sorted(list))!==JSON.stringify(sorted(second)))throw Error("independent coset enumeration");
  ratioCandidates+=list.length;
  // All candidate traces are exact character sums. Keep both signs.
  let traces=[];
  for(const u of sorted(list)){let t=0,n=1;for(let x=0;x<l;x++){let z=f[x]*sq[x>=u?x-u:x-u+l];t-=z;n+=1+z;}
   if(t!==l+1-n||t*t>4*l||mod(t-l-1,4))throw Error("point count");pointCounts++;
   let ok=[t,-t].some(a=>mod(a-ref,7)===0);
   traces.push({u,t,ok});if(ok)accepted.add(j);
  }
  tables.push({target:rr[j],log:j,ids:[...new Set(ids)].sort((a,b)=>a-b),cosetSize:fullCoset.length,traces});
 }
 const before=groups.map(g=>g.ids.length);
 groups=groups.map(g=>({...g,ids:g.ids.filter(id=>accepted.has(mod(Math.floor(id/r)*ir31+(id%r)*irr,r)))}));
 const after=groups.map(g=>g.ids.length);
 steps.push({l,ref,primitiveRoot:g,ip,iq,ks,before,after,tables});
 if(!groups.some(g=>g.ids.length))break;
}
rows.push({r,initial,groups:groups.map(g=>({...g,n:g.ids.length})),steps});
}
const excluded=rows.filter(x=>x.groups.every(g=>!g.n)).map(x=>x.r);
const remaining=rows.filter(x=>x.groups.some(g=>g.n)).map(x=>({r:x.r,n:x.groups.reduce((n,g)=>n+g.n,0)}));
if(JSON.stringify(excluded)!=="[37,53,59,61,79]")throw Error("F47 reproduction");
if(JSON.stringify(remaining)!=='[{"r":47,"n":4},{"r":67,"n":22},{"r":71,"n":10},{"r":73,"n":11},{"r":89,"n":203},{"r":97,"n":1},{"r":101,"n":1}]')throw Error("remaining counts");
return {status:"PASS",rows,excluded,remaining,thirdExponentsExcluded:[...f46.thirdExponentsExcluded,...excluded].sort((a,b)=>a-b),remainingThirdExponents:remaining.length,totalExcludedPairs:551,remainingPairs:1,referenceCounts,pointCounts,cosetChecks,characterChecks,tupleChecks,ratioCandidates};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
console.log(JSON.stringify(auditF47(read('fermatF45.json'),read('fermatF46.json')),null,2));

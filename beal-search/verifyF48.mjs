import {readFileSync} from 'node:fs';
function auditF48(f47){
const mod=(a,l)=>(a%l+l)%l;
function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function factors(n){let out=[];for(let i=2;i*i<=n;i++)if(n%i===0){out.push(i);while(n%i===0)n/=i;}if(n>1)out.push(n);return out;}

const witnesses={47:[122389],67:[436171,610639,785107],71:[308141],73:[],89:[115879,695269,811147,849773,1042903,1429163],97:[1010353],101:[1227353]};
if(f47.totalExcludedPairs!==551||f47.remainingThirdExponents!==7)throw Error("F47 input");
const prior=f47.rows.filter(x=>x.groups.some(g=>g.n));
if(JSON.stringify(prior.map(x=>x.r))!==JSON.stringify(Object.keys(witnesses).map(Number)))throw Error("coverage");
let rows=[],referenceCounts=0,pointCounts=0,cosetChecks=0,characterChecks=0,tupleChecks=0,placementChecks=0,ambiguousWitnesses=0;
for(const row of prior){
 const r=row.r;let groups=row.groups.filter(g=>g.n).map(g=>({name:g.name,mask:g.mask,ids:g.ids.slice()})),steps=[];
 const initial=groups.map(g=>({name:g.name,mask:g.mask,n:g.ids.length}));
 for(const l of witnesses[r]){
  if(!prime(l)||(l-1)%(434*r)||l*l>=2**53||row.steps.some(s=>s.l===l))throw Error("auxiliary prime");
  const cp=x=>pow(x,(l-1)/31,l),cq=x=>pow(x,(l-1)/7,l),cr=x=>pow(x,(l-1)/r,l);
  const kp=cp(4),kq=cq(mod(31*pow(32,l-2,l),l)),ks=cq(pow(32,l-2,l)),c31=cr(31),crr=cr(r);
  const sq=new Int8Array(l);for(let x=1;x<l;x++)sq[x*x%l]=1;for(let x=1;x<l;x++)if(!sq[x])sq[x]=-1;
  const f=new Int8Array(l);let ref=0,nref=1;
  for(let x=0;x<l;x++){f[x]=sq[x]*sq[(x+1)%l];let z=f[x]*sq[(x+32)%l];ref-=z;nref+=1+z;}
  if(ref!==l+1-nref||ref*ref>4*l||mod(ref-l-1,4))throw Error("reference trace");referenceCounts++;
  const badTrace=[l+1,-l-1].some(t=>mod(t-ref,7)===0),badA=ks===1,badC=cq(31)===1,badB=kp===1&&kq===1;
  // Independent placement calculations with the unreduced exact coefficients.
  const A=pow(31,155,l),C=pow(2,215,l),AC=A*pow(C,l-2,l)%l;
  if(badA!==(cq(C)===1)||badC!==(cq(A)===1)||badB!==(cp(AC)===1&&cq(AC)===1))throw Error("bad placement mismatch");placementChecks+=3;
  // All recorded witnesses exclude bad reduction for every surviving tuple:
  // either the trace does so, or all three bad placements are impossible.
  if(badTrace&&(badA||badB||badC))throw Error("not uniformly forced good");
  if(badTrace)ambiguousWitnesses++;
  const fac=factors(l-1);let g=2;while(fac.some(d=>pow(g,(l-1)/d,l)===1))g++;
  if(pow(g,l-1,l)!==1||fac.some(d=>pow(g,(l-1)/d,l)===1))throw Error("primitive root");
  const roots=d=>Array.from({length:d},(_,j)=>pow(g,j*(l-1)/d,l)),pp=roots(31),qq=roots(7),rr=roots(r);
  const ip=pp.indexOf(kp),iq=qq.indexOf(kq),ir31=rr.indexOf(c31),irr=rr.indexOf(crr);
  if(Math.min(ip,iq,ir31,irr)<0)throw Error("character image");
  let base=ip;while(base%7!==iq)base+=31;
  const targetMap=new Map();
  for(const group of groups)for(const id of group.ids){let t=Math.floor(id/r),k=id%r,j=mod(t*ir31+k*irr,r);if(t<0||t>=r||rr[j]!==pow(c31,t,l)*pow(crr,k,l)%l)throw Error("tuple");tupleChecks++;if(!targetMap.has(j))targetMap.set(j,[]);targetMap.get(j).push(id);}
  const accepted=new Set(),tables=[],stride=217*r,step=pow(g,stride,l);
  for(const [j,ids] of targetMap){
   let j0=base;while(j0%r!==j)j0+=217;
   if(j0<0||j0>=stride||j0%31!==ip||j0%7!==iq||j0%r!==j)throw Error("CRT");
   let list=[],fullCoset=[],u=pow(g,j0,l);
   for(let n=j0;n<l-1;n+=stride,u=u*step%l){
    if(u!==pow(g,n,l)||cp(u)!==kp||cq(u)!==kq||cr(u)!==rr[j])throw Error("coset element");
    characterChecks++;fullCoset.push(u);if(u!==l-1&&cq(u+1)===ks)list.push(u);
   }
   if(fullCoset.length!==(l-1)/stride||new Set(fullCoset).size!==fullCoset.length)throw Error("coset size");cosetChecks++;
   const second=[],step2=pow(g,217,l);let v=pow(g,base,l);
   for(let n=base;n<l-1;n+=217,v=v*step2%l)if(cr(v)===rr[j]&&v!==l-1&&cq(v+1)===ks)second.push(v);
   const sorted=x=>x.slice().sort((a,b)=>a-b);
   if(JSON.stringify(sorted(list))!==JSON.stringify(sorted(second)))throw Error("independent coset enumeration");
   let traces=[];
   for(const u of sorted(list)){let t=0,n=1;for(let x=0;x<l;x++){let z=f[x]*sq[x>=u?x-u:x-u+l];t-=z;n+=1+z;}
    if(t!==l+1-n||t*t>4*l||mod(t-l-1,4))throw Error("point count");pointCounts++;
    let ok=[t,-t].some(a=>mod(a-ref,7)===0);traces.push({u,t,ok});if(ok)accepted.add(j);
   }
   tables.push({target:rr[j],log:j,ids:[...new Set(ids)].sort((a,b)=>a-b),cosetSize:fullCoset.length,traces});
  }
  const before=groups.map(g=>g.ids.length);
  groups=groups.map(g=>({...g,ids:g.ids.filter(id=>accepted.has(mod(Math.floor(id/r)*ir31+(id%r)*irr,r)))}));
  const after=groups.map(g=>g.ids.length);
  steps.push({l,ref,badTrace,badA,badB,badC,primitiveRoot:g,ip,iq,ks,before,after,tables});
 }
 const survivors=groups.filter(g=>g.ids.length);
 // For every surviving group r dividing A, mask=3 implies L distinct
 // from r and v_L(B) not divisible by r. B is opposite C mod r^2,
 // so F_r(L)=0. Record this as a necessary condition, not an exclusion.
 if(survivors.some(g=>g.mask!==3||!["A","absent"].includes(g.name)))throw Error("remaining structure");
 const F=a=>mod((pow(a,r-1,r*r)-1)/r,r);
 const wieferich=survivors.some(g=>g.name==="A");
 const localClasses=wieferich?Array.from({length:r*r-1},(_,i)=>i+1).filter(u=>u%r&&F(u)===0):[];
 if(wieferich&&localClasses.length!==r-1)throw Error("Wieferich lift count");
 rows.push({r,initial,groups:groups.map(g=>({...g,n:g.ids.length})),steps,wieferich,localClasses});
}
const excluded=rows.filter(x=>x.groups.every(g=>!g.n)).map(x=>x.r);
const remaining=rows.filter(x=>x.groups.some(g=>g.n)).map(x=>({r:x.r,n:x.groups.reduce((n,g)=>n+g.n,0)}));
if(JSON.stringify(excluded)!=="[97,101]"||JSON.stringify(remaining)!=='[{"r":47,"n":2},{"r":67,"n":11},{"r":71,"n":2},{"r":73,"n":11},{"r":89,"n":9}]')throw Error("F48 reproduction");
return {status:"PASS",rows,excluded,remaining,thirdExponentsExcluded:[...f47.thirdExponentsExcluded,...excluded].sort((a,b)=>a-b),remainingThirdExponents:remaining.length,totalExcludedPairs:551,remainingPairs:1,referenceCounts,pointCounts,cosetChecks,characterChecks,tupleChecks,placementChecks,ambiguousWitnesses};
}
const f47=JSON.parse(readFileSync(new URL('./results/fermatF47.json',import.meta.url),'utf8'));
console.log(JSON.stringify(auditF48(f47),null,2));

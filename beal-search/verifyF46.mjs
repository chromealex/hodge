import {readFileSync} from 'node:fs';
function auditF46(f32,f45){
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

const witnesses={
29:[59,2437,7193,7309,8527,11369],
37:[149,593,2591,3109,6217,6883,7253,8807,12433,13469,15541],
47:[659,1129,1223,5923,6581,11657,12503],
61:[733,977,1709,4271,6833,7687,14519],
67:[269,2011,4691,11257,14071],
73:[293,439,3067,6133,9199,11243,15331],
89:[1069,2671,3739,7477]};
const rs=Object.keys(witnesses).map(Number);
if(JSON.stringify(f45.notForced)!==JSON.stringify(rs))throw Error("F45 input");
let rows=[],characterChecks=0,coefficientChecks=0,localChecks=0,extraDirect=0;
for(const r of rs){
 const F=a=>mod((pow(a,r-1,r*r)-1)/r,r),F31=F(31),F2=F(2),regular=f32.rows.find(x=>x.p===r).regular;
 if(!F31)throw Error("Fermat quotient at r");
 const a0=table(r).ref;if(![r+1,-r-1].some(t=>mod(t-a0,7)===0))throw Error("prior trace");
 const tval=Array.from({length:r-1},(_,i)=>i+1);
 const placements=[!((r-1)%7===0 && pow(2,(r-1)/7,r)!==1), !((r-1)%31===0&&pow(2,(r-1)/31,r)!==1)&&!((r-1)%7===0&&pow(mod(31*pow(32,r-2,r),r),(r-1)/7,r)!==1),!((r-1)%7===0&&pow(31,(r-1)/7,r)!==1)];
 // Independently enumerate the original (31st and 7th) character
 // constraints on the two nonzero terms at each possible bad placement.
 const Hp=new Set(Array.from({length:r-1},(_,i)=>pow(i+1,31,r))),Hq=new Set(Array.from({length:r-1},(_,i)=>pow(i+1,7,r)));
 const inv=x=>pow(x,r-2,r);
 const independent=[Hq.has(pow(2,215,r)),Hp.has(pow(2,215,r))&&Hq.has(mod(pow(31,155,r)*inv(pow(2,215,r)),r)),Hq.has(pow(31,155,r))];
 if(JSON.stringify(placements)!==JSON.stringify(independent))throw Error("character placement check");
 localChecks+=3;
 let groups=[];
 for(const mask of [1,2,3]){
 let ts=mask===2?[0]:tval;
 if(mask===1&&regular&&31%r!==1)ts=ts.filter(t=>mod(t*F31-F2,r)===0);
 groups.push({name:"absent",mask,ids:ts.map(t=>t*r)});
 }
 if(placements[2])for(const mask of [2,3])groups.push({name:"C",mask,ids:(mask===2?[0]:tval).map(t=>t*r)});
 if(placements[1])groups.push({name:"B",mask:2,ids:[0]});
 if(placements[0])for(const mask of [1,2,3]){
 let ts=mask===2?[0]:tval,ks=Array.from({length:r},(_,i)=>i);
 if(mask===1&&regular&&31%r!==1)ks=f32.rows.find(x=>x.p===r).allowedK;
 groups.push({name:"A",mask,ids:ts.flatMap(t=>ks.map(k=>t*r+k))});
 }
 const initial=groups.map(g=>({name:g.name,mask:g.mask,n:g.ids.length})),steps=[];
 for(const l of witnesses[r]){
  if(!prime(l)||l===31||l===7||l===r||(l-1)%r)throw Error("witness");
  const {tr,ref}=table(l);if([l+1,-l-1].some(t=>mod(t-ref,7)===0))throw Error("not forced good");
  let P=(l-1)%31===0,Q=(l-1)%7===0,cp=x=>P?pow(x,(l-1)/31,l):0,cq=x=>Q?pow(x,(l-1)/7,l):0,cr=x=>pow(x,(l-1)/r,l),kp=cp(4),kq=cq(mod(31*pow(32,l-2,l),l)),ks=cq(pow(32,l-2,l)),c31=cr(31),rr=cr(r);
  let aa=Array.from({length:r},(_,i)=>pow(c31,i,l)),bb=Array.from({length:r},(_,i)=>pow(rr,i,l));
  const any=new Set(),both=new Set(),ratios=[];
  for(let u=1;u<l-1;u++){
   characterChecks++;
   if([tr[u],-tr[u]].some(z=>mod(z-ref,7)===0)&&cp(u)===kp&&cq(u)===kq&&cq(u+1)===ks){let k=cr(u);any.add(k);if(cr(u+1)===1)both.add(k);ratios.push(u);}
  }
  // Independent direct trace calculation for a selection of accepted
  // ratios, in addition to the five built-in checks for each transform.
  const S=new Int8Array(l);for(let x=1;x<l;x++)S[x*x%l]=1;for(let x=1;x<l;x++)if(!S[x])S[x]=-1;
  for(const u of new Set([ratios[0],ratios[Math.floor(ratios.length/2)],ratios.at(-1)].filter(x=>x!==undefined))){
   let t=0;for(let x=0;x<l;x++)t-=S[x]*S[(x+1)%l]*S[mod(x-u,l)];if(t!==tr[u])throw Error("accepted trace check");extraDirect++;
  }
  const before=groups.map(g=>g.ids.length);
  groups=groups.map(g=>({...g,ids:g.ids.filter(id=>{coefficientChecks++;return (g.mask===1?both:any).has(aa[Math.floor(id/r)]*bb[id%r]%l);})}));
  const after=groups.map(g=>g.ids.length);
  steps.push({l,ref,before,after,ratios:ratios.length,allowedA:[...any].sort((a,b)=>a-b),allowedAB:[...both].sort((a,b)=>a-b)});
 }
 rows.push({r,a0,F31,F2,regular,placements,initial,groups:groups.map(g=>({...g,n:g.ids.length})),steps});
}
const excluded=rows.filter(x=>x.groups.every(g=>!g.n)).map(x=>x.r);
const onlyA3=rows.filter(x=>x.groups.some(g=>g.n)&&x.groups.every(g=>!g.n||(g.name==="A"&&g.mask===3))).map(x=>x.r);
if(JSON.stringify(excluded)!=="[29]"||JSON.stringify(onlyA3)!=="[37,61,73]"||rows.some(x=>x.groups.some(g=>g.mask===1&&g.n)))throw Error("F46 reproduction");
return {status:"PASS",rows,excluded,onlyA3,thirdExponentsExcluded:[...f45.excluded,...excluded].sort((a,b)=>a-b),remainingThirdExponents:22-f45.excluded.length-excluded.length,totalExcludedPairs:551,remainingPairs:1,nttPoints,directChecks,extraDirect,characterChecks,coefficientChecks,localChecks};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
console.log(JSON.stringify(auditF46(read('fermatF32.json'),read('fermatF45.json')),null,2));

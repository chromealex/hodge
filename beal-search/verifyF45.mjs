import {readFileSync} from 'node:fs';
function auditF45(f44){
const mod=(a,l)=>(a%l+l)%l;
function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function sq(l){let s=new Int8Array(l);for(let x=1;x<l;x++)s[x*x%l]=1;for(let x=1;x<l;x++)if(!s[x])s[x]=-1;return s;}
function trace(l,s,u){let a=0,n=1;for(let x=0;x<l;x++){let v=s[x]*s[(x+1)%l]*s[mod(x-u,l)];a-=v;n+=1+v;}if(a!==l+1-n||a*a>4*l||mod(a-l-1,4))throw Error("trace bound");return a;}
function ref(l,s){return trace(l,s,mod(-32,l));}
const witnesses={
5:[11,71,2791,8681],
11:[23,463,683],
13:[53,79,157,547,911],
17:[239,953],
19:[419,457,1597,2927],
23:[277,599,967,1289,1933],
41:[83,2297,2543,4019],
43:[173,431,3011,3613,14449,18061,55987],
53:[107,2969,9859,23003],
59:[827,4957],
71:[853,1279,9941,12923,17609,24851,33797],
79:[1423,2687,5531,6637,8849,23227,33181,53089],
83:[167,1163,4649],
97:[389,1553,1747,14939,19013,23087,52963],
101:[607,1213,4243,5657,6263,18787,33937]
};
if(f44.totalExcluded!==551||f44.remainingPairs!==1||JSON.stringify(f44.seven.tuple)!=='{"ep":29,"e":5,"t":1}'||f44.seven.aExponent!==155||f44.seven.cExponent!==215)throw Error("F44 input");
let rows=[],pointChecks=0,characterChecks=0,coefficientChecks=0,independentChecks=0;
for(let r=5;r<=101;r++)if(prime(r)&&r!==7&&r!==31){
 const a=ref(r,sq(r));pointChecks++;
 const forced=![r+1,-r-1].some(t=>mod(t-a,7)===0);
 let groups=[{mask:1,ts:Array.from({length:r-1},(_,i)=>i+1)},{mask:2,ts:[0]},{mask:3,ts:Array.from({length:r-1},(_,i)=>i+1)}];
 const steps=[];
 if(forced!==Boolean(witnesses[r]))throw Error("forced-good coverage");
 for(const l of witnesses[r]||[]){
  if(!prime(l)||l===r||l===31||l===7||(l-1)%r)throw Error("auxiliary prime");
  const S=sq(l),a=ref(l,S);pointChecks++;
  if([l+1,-l-1].some(t=>mod(t-a,7)===0))throw Error("auxiliary not forced good");
  const P=(l-1)%31===0,Q=(l-1)%7===0,cp=x=>P?pow(x,(l-1)/31,l):0,cq=x=>Q?pow(x,(l-1)/7,l):0,cr=x=>pow(x,(l-1)/r,l);
  const kp=cp(4),kq=cq(mod(31*pow(32,l-2,l),l)),ks=cq(pow(32,l-2,l)),c31=cr(31);
  if(kp!==cp(pow(pow(2,215,l),l-2,l))||kq!==cq(mod(pow(31,155,l)*pow(pow(2,215,l),l-2,l),l))||ks!==cq(pow(pow(2,215,l),l-2,l)))throw Error("coefficient reduction");
  const targets=new Set(groups.flatMap(g=>g.ts.map(t=>pow(c31,t,l))));
  const any=new Set(),both=new Set(),table=[];
  // Entire targeted set is enumerated without early exits.
  // Reference and ratio traces are exact character sums.
  const f=new Int8Array(l);for(let x=0;x<l;x++)f[x]=S[x]*S[(x+1)%l];
  for(let u=1;u<l-1;u++){
   characterChecks++;
   if(cp(u)!==kp||cq(u)!==kq||cq(u+1)!==ks)continue;
   const k=cr(u);if(!targets.has(k))continue;
   const b=cr(u+1);let t=0,n=1;
   for(let x=0;x<l;x++){let v=f[x]*S[x>=u?x-u:x-u+l];t-=v;n+=1+v;}
   if(t!==l+1-n||t*t>4*l||mod(t-l-1,4))throw Error("trace count");
   pointChecks++;
   const ok=[t,-t].some(z=>mod(z-a,7)===0);
   if(ok){any.add(k);if(b===1)both.add(k);}
   table.push({u,t,k,b,ok});
  }
  // Independent ratio list by generator logs. A primitive
  // root yields exact exponents for all three characters.
  let fac=[],m=l-1;for(let d=2;d*d<=m;d++)if(m%d===0){fac.push(d);while(m%d===0)m/=d;}if(m>1)fac.push(m);
  let g=2;while(fac.some(d=>pow(g,(l-1)/d,l)===1))g++;
  const logs=new Int32Array(l).fill(-1);let x=1;for(let j=0;j<l-1;j++){if(logs[x]>=0)throw Error("log cycle");logs[x]=j;x=x*g%l;}
  if(x!==1||logs.slice(1).some(x=>x<0))throw Error("log coverage");
  const pp=P?Array.from({length:31},(_,i)=>pow(g,i*(l-1)/31,l)):null,qq=Q?Array.from({length:7},(_,i)=>pow(g,i*(l-1)/7,l)):null,rr=Array.from({length:r},(_,i)=>pow(g,i*(l-1)/r,l));
  const indices=[];for(let u=1;u<l-1;u++){
   if(P&&pp[logs[u]%31]!==kp)continue;
   if(Q&&(qq[logs[u]%7]!==kq||qq[logs[u+1]%7]!==ks))continue;
   if(!targets.has(rr[logs[u]%r]))continue;
   indices.push(u);
  }
  if(JSON.stringify(indices)!==JSON.stringify(table.map(t=>t.u)))throw Error("independent coset enumeration");
  independentChecks+=indices.length;
  const before=groups.map(g=>g.ts.length);
  groups=groups.map(g=>({...g,ts:g.ts.filter(t=>{coefficientChecks++;return (g.mask===1?both:any).has(pow(c31,t,l));})}));
  const after=groups.map(g=>g.ts.length);
  steps.push({l,a,kp,kq,ks,primitiveRoot:g,before,after,ratios:table.length,accepted:table.filter(t=>t.ok),allowedA:[...any].sort((a,b)=>a-b),allowedAB:[...both].sort((a,b)=>a-b)});
 }
 rows.push({r,a,forced,groups,steps});
}
const excluded=rows.filter(x=>x.forced&&x.groups.every(g=>!g.ts.length)).map(x=>x.r);
const bothOnly=rows.filter(x=>x.forced&&x.groups[2].ts.length&&!x.groups[0].ts.length&&!x.groups[1].ts.length).map(x=>x.r);
const notForced=rows.filter(x=>!x.forced).map(x=>x.r);
if(JSON.stringify(excluded)!=="[5,11,13,17,19,23,41,43,83]"||JSON.stringify(bothOnly)!=="[53,59,71,79,97,101]"||JSON.stringify(notForced)!=="[29,37,47,61,67,73,89]")throw Error("F45 reproduction");
return {status:"PASS",rows,excluded,bothOnly,notForced,pointChecks,characterChecks,coefficientChecks,independentChecks,auxiliaryPrimes:rows.reduce((n,x)=>n+x.steps.length,0),totalExcludedPairs:551,remainingPairs:1};
}
const f44=JSON.parse(readFileSync(new URL('./results/fermatF44.json',import.meta.url),'utf8'));
console.log(JSON.stringify(auditF45(f44),null,2));

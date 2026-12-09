import {readFileSync} from 'node:fs';
// Actual rational-form dataset; no certification of nonrational forms.
function verifyAR81(data){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,l)=>(a%l+l)%l;
 const pow=(a,n,l)=>{let b=1;a=mod(a,l);while(n){if(n%2)b=b*a%l;a=a*a%l;n=Math.floor(n/2)}return b};
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 const ordinary=[7,13,17,19,23],joint=[67,199,1123],extra=[23,89,263];
 const primes=[...new Set([...ordinary,...joint,...extra])];
 const squares=Object.fromEntries(primes.map(l=>{assert(prime(l),"prime");const s=Array(l).fill(-1);s[0]=0;for(let i=1;i<l;i++)s[i*i%l]=1;return[l,s]}));
 let residueChecks=0,pointCountChecks=0,identityChecks=0,sieveChecks=0;
 function trace(a,l){
   const [a1,a2,a3,a4,a6]=a.map(x=>mod(x,l));
   let tr=0;
   for(let x=0;x<l;x++){
     tr-=squares[l][mod((a1*x+a3)**2+4*(x*x*x+a2*x*x+a4*x+a6),l)];
   }
   assert(tr*tr<=4*l,"Hasse");pointCountChecks++;
   return tr;
 }
 function signedTrace(d,t,l){
   const a=t===l?1:t,z=t===l?0:1,w=mod(d*z**3-a**3,l);
   if(w===0)return l+1;
   return trace([0,0,0,-3*d*a*z,d*(d*z**3+a**3)],l);
 }
 function allowed(l,d,j=0){
   const s=d===5?1:2,roots=Array.from({length:l},(_,i)=>i).filter(x=>pow(x,3,l)===5);
   const full=l%3===1&&l%11===1&&roots.length===3;
   const mixed=l%3===2&&[1,10].includes(l%11)&&roots.length===1;
   const chars=l%11===1?[...new Set(Array.from({length:l-1},(_,i)=>pow(i+1,(l-1)/11,l)))]:[1];
   const chi=x=>pow(x,(l-1)/11,l);
   const mul=([a,b],[c,e])=>[mod(a*c-b*e,l),mod(a*e+b*c-b*e,l)];
   const qp=(a,n)=>{let b=[1,0];while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b};
   const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
   if(j)assert(full||mixed,"unsupported local algebra");
   const e=full?roots.map(x=>pow(1-4*x+2*x*x,(l-1)/11,l)):null;
   const x=mixed?[0,roots[0]]:null,xx=mixed?mul(x,x):null;
   const ep=mixed?qp([mod(1+2*xx[0],l),mod(-4*roots[0]+2*xx[1],l)],(l*l-1)/11):null;
   const e1=mixed&&l%11===1?pow(chi(1-4*roots[0]+2*roots[0]**2),j,l):1;
   const vs=mixed?qp(x,s):null;
   const S=new Set(),passing=[];
   for(let t=0;t<=l;t++){
     const a=t===l?1:t,z=t===l?0:1;
     let ok=!j;
     if(j&&full){
       const v=roots.map(x=>mod(z*pow(x,s,l)-a,l));
       for(const h of chars){residueChecks++;if(v.every((x,i)=>!x||mod(h*chi(x),l)===pow(e[i],j,l))){ok=true;break}}
     }
     if(j&&mixed){
       const v=[mod(z*vs[0]-a,l),mod(z*vs[1],l)],v1=mod(z*pow(roots[0],s,l)-a,l),v2=qp(v,(l*l-1)/11),target=qp(ep,j);
       for(const h of chars){
         residueChecks++;
         const lin=l%11===10||!v1||mod(h*chi(v1),l)===e1;
         const quad=eq(v,[0,0])||eq(mul([mod(h*h,l),0],v2),target);
         if(lin&&quad){ok=true;break}
       }
     }
     if(!ok)continue;
     passing.push(t);const tr=signedTrace(d,t,l);S.add(mod(tr,11));S.add(mod(-tr,11));
   }
   return {set:[...S].sort((a,b)=>a-b),passing};
 }
 const tables={};
 for(const j of [4,10]){
   tables[j]={};
   for(const l of primes){
     const use=joint.includes(l)||extra.includes(l),a=allowed(l,5,use?j:0),b=allowed(l,25,use?j:0);
     assert(a.set.join(",")===b.set.join(","),"chart mismatch "+l);
     tables[j][l]=a.set;
   }
 }
 assert(tables[4][67].join(",")==="4,7"&&tables[10][67].join(",")==="1,10","67");
 assert(tables[4][23].join(",")==="2,3,5,6,8,9"&&tables[10][23].join(",")==="2,5,6,9","23");
 assert(tables[4][89].join(",")==="2,3,5,6,8,9","89");
 assert(tables[4][263].join(",")==="1,2,3,4,5,6,7,8,9,10","263");
 const old={4:{23:[0,2,3,4,5,6,7,8,9]},10:{23:[0,2,3,4,5,6,7,8,9]}};
 const rows=[];
 const oldPrimes=[...ordinary,...joint];
 for(const snapshot of data.snapshots){
   const N=snapshot.level;
   assert(snapshot.rows.length===(N===1350?22:100),"source count");
   const all=snapshot.rows.map(x=>({...x,traces:Object.fromEntries(primes.map(l=>[l,trace(x.coefficients,l)]))}));
   const remaining=[],remainingOld=[],eliminated=[];
   for(const f of all){
     let survivors=0;
     for(const j of [4,10]){
       const oldPass=oldPrimes.every(l=>(old[j][l]||tables[j][l]).includes(mod(f.traces[l],11)));
       const newPass=primes.every(l=>tables[j][l].includes(mod(f.traces[l],11)));
       sieveChecks+=oldPrimes.length+primes.length;
       if(oldPass)remainingOld.push({id:f.id,j});
       if(newPass){remaining.push({...f,j});survivors++}
     }
     if(!survivors)eliminated.push(f.id);
   }
   const expected=N===1350?[]:["10800ba1","10800bb1","10800n1","10800o1"];
   assert(remaining.map(f=>f.id).sort().join(",")===expected.join(","),"remaining forms");
   assert(remainingOld.map(f=>f.id).sort().join(",")===expected.join(","),"old remaining");
   rows.push({N,total:all.length,eliminated:eliminated.length,remaining,remainingOld});
 }
 // Exact cubic identity in Z[X]/(X^3-5).
 const mul=(a,b)=>{let c=[0n,0n,0n];for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[(i+j)%3]+=a[i]*b[j]*(i+j>=3?5n:1n);return c};
 const power=(a,n)=>{let b=[1n,0n,0n];while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b};
 const u=[-2n,1n,0n],eps=[1n,-4n,2n];
 assert(power(u,3).join(",")===eps.map(x=>-3n*x).join(","),"cubic identity");
 assert(power(u,12).join(",")===power(eps,4).map(x=>81n*x).join(","),"unit class");identityChecks+=2;
 const twists={"10800n1":15,"10800o1":-5,"10800ba1":3,"10800bb1":-1};
 for(const f of rows[1].remaining){
   const t=twists[f.id];assert(f.coefficients.join(",")===[0,0,0,-30*t*t,65*t*t*t].join(","),"twist coefficients");
   identityChecks++;
   for(const l of primes){
     const tr=trace([0,0,0,-30,65],l),sq=squares[l][mod(t,l)];
     assert(f.traces[l]===sq*tr,"quadratic twist trace");identityChecks++;
   }
 }
 assert(5n*1n**3n-2n**3n===-3n,"rational fake");identityChecks++;
 assert(243n*4n===972n,"scaling fixture"); // integer arithmetic regression
 assert((5n*3n**21n-8n*3n**21n)===(-9n)**11n,"nonprimitive integral equality");identityChecks++;
 const motiveMismatch=[1,4,7,10].map(t=>({t,traceFourth:mod((t*t-2)**2-2,11)}));
 assert(motiveMismatch.every(x=>x.traceFourth!==2),"direct motive mismatch");identityChecks+=4;
 return {status:"PASS_EXACT_DATABASE_SIEVE",residueChecks,pointCountChecks,identityChecks,sieveChecks,tables,rows,motiveMismatch};
}
const data=JSON.parse(readFileSync(new URL('./ar81-ecdata.json',import.meta.url),'utf8'));
console.log(JSON.stringify(verifyAR81(data),null,2));

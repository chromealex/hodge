import {readFileSync} from 'node:fs';
function verify(data){
 function ok(x,m){if(!x)throw Error(m)}
 const rem=(x,p)=>((x%p)+p)%p;
 const cpow=(a,e,p)=>Number(BigInt(a)**BigInt(e)%BigInt(p));
 const primes=[];for(let q=5;q<=199;q++){if(q===13)continue;let is=true;for(let d=2;d<q;d++)if(q%d===0){is=false;break;}if(is)primes.push(q);}
 ok(JSON.stringify(primes)===JSON.stringify(data.rows.map(r=>r.q)),"prime list");
 const C=[["96a2",1,-17,-33],["864a1",0,-3,6],["864b1",0,-24,48],["864c1",0,24,-16]];
 const D=[];for(let mask=0;mask<8;mask++){let d=1;for(let i=0;i<3;i++)if(mask&(1<<i))d*=[2,3,13][i];D.push(d,-d);}
 ok(JSON.stringify(C)===JSON.stringify(data.curves),"curve coefficients");
 ok(D.length===data.twists.length&&D.every(d=>data.twists.includes(d)),"twist set");
 const allowed=new Map();let total=0, nodal=0, targetChecks=0;
 for(const row of data.rows){
 const q=row.q, freq=Array(q).fill(0);for(let y=0;y<q;y++)freq[y*y%q]++;
 const cvals=new Set();for(let c=0;c<q;c++)cvals.add(cpow(c,13,q));
 const pointTrace=(A,B,C)=>{let n=1;for(let x=0;x<q;x++)n+=freq[rem(x*x*x+A*x*x+B*x+C,q)];return q+1-n;};
 const counts={};let rowTotal=0;
 for(let a=0;a<q;a++)if(freq[a])for(let b=0;b<q;b++){
 const v=rem(a*a+b*b*b,q);if(!cvals.has(v)||[a,b,v].filter(x=>x===0).length>1)continue;
 const kind=a===0?"fourth":b===0?"cube":v===0?"thirteenth":"unit";
 let t=pointTrace(0,3*b,-2*a);
 if(v===0){const r=rem(a*cpow(b,q-2,q),q);ok(rem(r*r+b,q)===0,"nodal root");const sign=freq[rem(3*r,q)]-1;ok(t===sign&&Math.abs(sign)===1,"nodal sign");t=sign*(q+1);nodal++;}
 const k=kind+":"+rem(t,13);counts[k]=(counts[k]||0)+1;rowTotal++;
 }
 ok(rowTotal===row.total&&Object.keys(counts).length===Object.keys(row.counts).length&&Object.keys(counts).every(k=>counts[k]===row.counts[k]),"profile q="+q);
 total+=rowTotal;const targets=C.map(([name,A,B,C])=>({name,trace:pointTrace(A,B,C)}));
 ok(JSON.stringify(targets)===JSON.stringify(row.target),"target trace q="+q);targetChecks+=targets.length;
 allowed.set(q,{counts,targets,freq});
 }
 const surv=[],rej=[];
 for(const [name] of C)for(const d of data.twists){let bad=null;for(const q of primes){const {counts,targets,freq}=allowed.get(q);const t=rem((freq[rem(d,q)]-1)*targets.find(r=>r.name===name).trace,13);if(!["fourth","cube","thirteenth","unit"].some(k=>counts[k+":"+t])){bad=q;break;}}(bad===null?surv:rej).push({name,d,...(bad===null?{}:{q:bad})});}
 ok(JSON.stringify(surv)===JSON.stringify(data.survivors)&&JSON.stringify(rej)===JSON.stringify(data.rejected),"twist partition");
 const forb=[];for(const q of primes){const {counts,targets,freq}=allowed.get(q);for(const kind of ["fourth","cube","thirteenth","unit"])if(!surv.some(({name,d})=>counts[kind+":"+rem((freq[rem(d,q)]-1)*targets.find(r=>r.name===name).trace,13)]))forb.push({q,kind});}
 ok(JSON.stringify(forb)===JSON.stringify(data.forbidden),"forbidden branch list");
 return {status:"PASS",primes:primes.length,profiles:total,nodalProfiles:nodal,targetTraces:targetChecks,twistCandidates:64,rejected:rej.length,survivors:surv.length,forbiddenBranches:forb.length,examples:forb.filter(r=>r.q<=19)};
}
const data=JSON.parse(readFileSync(process.argv[2]||new URL('../results/frey13-07.json',import.meta.url),'utf8'));
console.log(JSON.stringify(verify(data),null,2));

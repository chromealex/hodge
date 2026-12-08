import {readFileSync} from 'node:fs';
function verify(old,res){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const odd=[1,-1,3,-3],even=[2,-2,6,-6],all=[...odd,...even];
 // Transcribe Table 1 for square a only, before any symplectic filtering.
 const rows2=[
 {a:[1],b:[7],d:[1,-3],names:["54a1"]},
 {a:[0],b:[1,5],d:odd,names:["288a1","864a1","864b1"],sign:[1,-1,1]},
 {a:[0],b:[3,7],d:even,names:["288a1","864a1","864b1"],sign:[-1,1,-1]},
 {a:[1],b:[0],d:[-2,6],names:["27a1"]},
 {a:[1],b:[2],d:even,names:["96a1","864c1"],sign:[1,1]},
 {a:[1],b:[6],d:even,names:["288a1","864a1","864b1"],sign:[1,-1,1]}
 ];
 // Table 2, square a only, including CM branches before intersection.
 const rows3=[
 {a:[1,4,7],b:2,d:[-3,6],names:["96a1"]},
 {a:[0],b:1,d:all,names:["288a1"]},
 {a:[0],b:2,d:all,names:["288a1"]},
 {a:[1,7],b:0,d:all,names:["27a1","864b1","864c1"]},
 {a:[4],b:0,d:all,names:["288a1"]},
 {a:[1,4,7],b:1,d:all,names:["54a1","864a1"]}
 ];
 const squares=[...new Set(Array.from({length:36},(_,i)=>i*i%36))].sort((a,b)=>a-b);
 let classChecks=0, crtChecks=0;
 const actual=[];
 for(const {name,d} of old.survivors){
 if(!all.includes(d))continue;
 const wanted=name==="96a2"?"96a1":name;
 // The rational 2-isogeny 96a1 -> 96a2 is anti-symplectic at p=13.
 const sign=name==="96a2"?-1:1;
 const classes=[];
 for(const a of squares)for(let b=0;b<24;b++){
 classChecks++;
 const r2=rows2.some(r=>r.a.includes(a%4)&&r.b.includes(b%8)&&r.d.includes(d)&&r.names.includes(wanted)&&(!r.sign||r.sign[r.names.indexOf(wanted)]===sign));
 const r3=rows3.some(r=>r.a.includes(a%9)&&r.b===b%3&&r.d.includes(d)&&r.names.includes(wanted));
 if(r2&&r3)classes.push([a,b]);
 }
 if(classes.length)actual.push({name,d,classes});
 }
 assert(JSON.stringify(actual)===JSON.stringify(res.survivors),"survivors");
 assert(res.initial===old.survivors.length&&res.rejected.length+actual.length===res.initial,"partition");
 const key=t=>t.name+":"+t.d;
 const keys=new Set([...actual,...res.rejected].map(key));
 assert(keys.size===res.initial&&old.survivors.every(t=>keys.has(key(t))),"partition keys");
 // Check the 2,3-adic congruences are locally realizable modulo 72, no omitted parity condition.
 const pow=(a,e,p)=>Number(BigInt(a)**BigInt(e)%BigInt(p));
 const cset=new Set(Array.from({length:72},(_,c)=>pow(c,13,72)));
 for(const s of actual)for(const [a,b] of s.classes){
 let found=false;
 for(let u=0;u<72;u++)for(let v=0;v<72;v++){
 if(u*u%36!==a||v%24!==b)continue;
 const rhs=(pow(u,4,72)+pow(v,3,72))%72;
 if(rhs%2===1&&rhs%3!==0&&cset.has(rhs))found=true;
 }
 assert(found,"missing mod72 witness");crtChecks++;
 }
 const forbidden=[];
 let checks=0;
 for(const row of old.rows){
 const q=row.q, squares=new Set(Array.from({length:q-1},(_,i)=>(i+1)**2%q));
 for(const kind of ["fourth","cube","thirteenth","unit"]){
 let found=false;
 for(const t of actual){
 const d=(t.d%q+q)%q, sign=squares.has(d)?1:-1;
 const a=row.target.find(c=>c.name===t.name).trace;
 const r=(sign*a%13+13)%13;
 if(row.counts[kind+":"+r]>0)found=true;
 checks++;
 }
 if(!found)forbidden.push({q,kind});
 }
 }
 assert(JSON.stringify(forbidden)===JSON.stringify(res.forbidden),"branches");
 const newForbidden=forbidden.filter(x=>!old.forbidden.some(y=>x.q===y.q&&x.kind===y.kind));
 assert(JSON.stringify(newForbidden)===JSON.stringify(res.newForbidden),"new branches");
 return {status:"PASS",inputTwists:res.initial,remainingTwists:actual.length,curveClasses:crtChecks,residueClassChecks:classChecks,traceBranchChecks:checks,forbidden:forbidden.length,newForbidden:newForbidden.length,allUnitForbidden:forbidden.filter(r=>r.kind==="unit").length};
}
const old=JSON.parse(readFileSync(new URL('../results/frey13-07.json',import.meta.url),'utf8'));
const result=JSON.parse(readFileSync(process.argv[2]||new URL('../results/symplectic13-08.json',import.meta.url),'utf8'));
console.log(JSON.stringify(verify(old,result),null,2));

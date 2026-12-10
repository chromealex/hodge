import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const raw=readFileSync(new URL('./ar107-zero-second.json',import.meta.url));
if(createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex')!=="e8e4f8780ad58be0cfbac43545ecc5f5ae1e4c27")throw Error('AR107 input blob mismatch');
function verifyAR139(d){
 const as=(b,m)=>{if(!b)throw Error(m)};
 const p=980893,m=x=>(x%11+11)%11,iv=[0,1,6,4,3,9,2,8,7,5,10],mod=x=>(x%p+p)%p;
 as(d.summary.p===p&&d.summary.secondZeroFibers===696&&d.summary.thirdBranches===7656&&d.fixed.length===696&&d.rows.length===7656,"AR107 dimensions");
 as(JSON.stringify(d.summary.knownP)==="[[0,2,6,9,4],[0,2,3,1,3],[0,2,6,8,8]]","reference coordinates");
 for(let i=2;i*i<=p;i++)as(p%i!==0,"prime");
 const keys=new Set(),fixed=new Map(d.fixed.map(x=>[x.t,new Set()]));
 as(fixed.size===696,"fixed parameters");
 const hist=new Map(),zero=[],reject=[];
 for(const x of d.rows){
   as(Number.isInteger(x.t)&&x.t>=0&&x.t<p&&mod(mod(x.t*x.t)*x.t+5)!==0&&fixed.has(x.t),"regular parameter");
   as(Number.isInteger(x.k)&&x.k>=0&&x.k<11&&x.ex.length===3&&x.u.length===3&&x.w.length===3&&x.y.length===2&&[...x.ex,...x.u,...x.w,...x.y].every(y=>Number.isInteger(y)&&y>=0&&y<11),"coordinates");
   as(m(x.ex[0]+x.ex[1]+x.ex[2])===0&&x.n===m(2*x.u[0]+4*x.u[1]+5*x.u[2])&&x.y[0]===m(x.w[0]+x.w[2])&&x.y[1]===x.w[1],"row identities");
   let disk=[x.t,...x.ex].join(",");as(!keys.has(disk)&&!fixed.get(x.t).has(x.k),"unique disk and third scalar");keys.add(disk);fixed.get(x.t).add(x.k);
   if(x.k===0){if(x.u.some(Boolean)||x.y.some(Boolean))reject.push(x);else zero.push(x);continue}
   let key=[...x.u,...x.y].map(v=>m(v*iv[x.k])).join(",");
   if(!hist.has(key))hist.set(key,[]);
   hist.get(key).push(x);
 }
 as([...fixed.values()].every(s=>s.size===11),"complete third scalar sets");
 as(zero.length===1&&zero[0].t===p-2&&!zero[0].ex.some(Boolean)&&!zero[0].w.some(Boolean)&&reject.length===695,"zero branch");
 let sizes={};for(const a of hist.values())sizes[a.length]=(sizes[a.length]||0)+1;
 as(hist.size===6773&&JSON.stringify(sizes)==='{"1":6591,"2":177,"3":5}',"group multiplicities");
 as(Object.entries(sizes).reduce((s,[k,v])=>s+Number(k)*v,0)+zero.length+reject.length===d.rows.length,"accounting");
 const chi=new Int8Array(p);chi.fill(-1);chi[0]=0;for(let i=1;i<p;i++)chi[i*i%p]=1;
 const cubes=new Int32Array(p);for(let i=0;i<p;i++)cubes[i]=(i*i%p)*i%p;
 function trace(a,b){let v=mod(b),s=0;a=mod(a);for(let i=0;i<p;i++){let x=cubes[i]+v;if(x>=p)x-=p;s-=chi[x];v+=a;if(v>=p)v-=p}return s}
 function traceIndependent(a,b){let s=0;for(let x=0;x<p;x++)s-=chi[mod(mod(x*x)*x+mod(a*x)+b)];return s}
 const target=trace(-30,65);as(target===-1150&&traceIndependent(-30,65)===target,"Frey reference");
 const cache=new Map();
 function test(t){if(cache.has(t))return cache.get(t);let a=mod(15*t),b=mod(5*(5-mod(mod(t*t)*t))),v=trace(a,b);as(v===traceIndependent(a,b)&&v*v<=4*p,"independent trace and Hasse");const o={t,trace:v,pass:m(v-target)===0||m(v+target)===0};cache.set(t,o);return o}
 as(test(zero[0].t).pass,"known point Frey trace");
 let triples=[...hist.entries()].filter(x=>x[1].length===3).map(([key,a])=>({key,rows:a.map(x=>({...x,...test(x.t)}))}));
 as(triples.length===5&&triples.every(x=>x.rows.filter(r=>r.pass).length<=1),"no double or triple in size-three group");
 // An explicit surviving pair suffices for exact relaxed maximum; no need to test every size-two group.
 const pairKey="6,7,1,10,6",pair=hist.get(pairKey);
 as(pair&&pair.length===2,"double group witness");
 const doubleWitness={key:pairKey,rows:pair.map(x=>({...x,...test(x.t)}))};
 as(doubleWitness.rows.every(x=>x.pass),"both witness traces");
 return {status:"PASS",p,inputRegularFibers:696,inputBranches:7656,individuallyRejected:reject.length,zeroDisk:zero[0],nonzeroRows:6960,groups:hist.size,groupSizeHistogram:sizes,regularTraceOccupiedDiskUpper:4,retainedFreyOccupiedDiskUpper:3,referenceTrace:target,distinctTracesChecked:cache.size,triples,doubleWitness,tracePointUpper:7,primitiveQuadrupleUpper:6,classParityCertified:false,globalSaturationCertified:false};
}
console.log(JSON.stringify(verifyAR139(JSON.parse(raw.toString('utf8'))),null,2));

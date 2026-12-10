function audit(d,jr){
 const p=980893,xs=[62776,108563,809554],mod=x=>((x%p)+p)%p,m=x=>((x%11)+11)%11;
 const as=(b,msg)=>{if(!b)throw Error(msg)};
 function pow(a,n){a=mod(a);let r=1;for(;n;n=Math.floor(n/2),a=mod(a*a))if(n%2)r=mod(r*a);return r}
 const chi=new Uint32Array(p);for(let i=1;i<p;i++)chi[i]=pow(i,(p-1)/11);
 const regular=new Set(),singular=[];
 for(let t=0;t<=p;t++){let w=xs.map(x=>t===p?x:mod(x*mod(t+x))),c=w.filter(v=>v!==0).map(v=>chi[v]);if(new Set(c).size!==1)continue;if(c.length===3)regular.add(t);else{as(c.length===2,"singular");singular.push(t)}}
 as(regular.size===8180&&singular.length===3&&JSON.stringify(singular)===JSON.stringify(d.summary.singular),"census");
 as(d.fixed.length===696&&new Set(d.fixed.map(r=>r.t)).size===696&&d.fixed.every(r=>regular.has(r.t)&&r.count===11),"S2");
 const ids=new Set(),c=new Map();for(const r of d.rows){const key=[r.t,...r.ex].join(",");as(!ids.has(key),"duplicate");ids.add(key);as(r.ex.every(x=>Number.isInteger(x)&&x>=0&&x<11)&&m(r.ex.reduce((a,b)=>a+b,0))===0,"exponents");as(r.n===m(2*r.u[0]+4*r.u[1]+5*r.u[2])&&r.y[0]===m(r.w[0]+r.w[2])&&r.y[1]===r.w[1],"quotient");c.set(r.t,(c.get(r.t)||0)+1)}
 as(c.size===696&&d.fixed.every(r=>c.get(r.t)===11),"rows");
 const known=d.rows.filter(r=>r.t===p-2);as(known.length===11&&known.every(r=>r.ex[1]===m(-r.ex[0])&&r.ex[2]===0),"P fiber");
 const fourthImpossible=d.rows.filter(r=>r.k===0&&r.n!==0);
 const fifthImpossible=d.rows.filter(r=>r.k===0&&r.n===0&&r.u[0]===0&&r.u[1]===0&&r.y.some(v=>v!==0));
 for(const s of jr.slopes){let n=d.rows.filter(r=>r.n===m(s.s*r.k)&&s.example.every((v,i)=>m(v[0]*r.k+v[1]*r.u[0]+v[2]*r.u[1])===r.y[i]));as(n.length===s.jointMax,"joint example")}
 as(jr.max===25&&jr.totalMapPairs===19487171&&fourthImpossible.length===627&&fifthImpossible.length===0,"joint bound");
 return {status:"PASS",regular:regular.size,singular,projectivePoints:regular.size*121+33,zeroSecondFibers:696,zeroSecondBranches:696*121,thirdCompatible:7656,thirdExplicitExcluded:696*110,fourthImpossible:fourthImpossible.map(r=>({t:r.t,ex:r.ex})),fifthImpossible:fifthImpossible.map(r=>({t:r.t,ex:r.ex})),maxOccupied:25,unoccupiedLower:696*121-25};
}
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(process.argv[2]||new URL('./ar107-zero-second.json',import.meta.url),'utf8'));
const j=JSON.parse(readFileSync(process.argv[3]||new URL('./ar107-joint-result.json',import.meta.url),'utf8'));
const a=audit(d,j);console.log(JSON.stringify({...a,fourthImpossible:a.fourthImpossible.length,fifthImpossible:a.fifthImpossible.length},null,2));

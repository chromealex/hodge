const curves=[["96a2",1,-17,-33],["864a1",0,-3,6],["864b1",0,-24,48],["864c1",0,24,-16]];
const ds=[1,-1,2,-2,3,-3,6,-6,13,-13,26,-26,39,-39,78,-78];
const kinds=["fourth","cube","thirteenth","unit"];
function mod(a,p){return (a%p+p)%p}

function pow(a,e,p){let r=1;a=mod(a,p);while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r}

function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true}

function chi(a,p){const t=pow(a,(p-1)/2,p);return t===p-1?-1:t}

function trace(q,a2,a4,a6){let sum=0;for(let x=0;x<q;x++)sum+=chi(x*x*x+a2*x*x+a4*x+a6,q);return -sum}

function audit(q){const cp=new Set(Array.from({length:q},(_,i)=>pow(i,13,q)));const square=new Map();for(let u=0;u<q;u++){const a=pow(u,2,q);if(!square.has(a))square.set(a,u);}
const counts={};let total=0;
for(const a of square.keys())for(let b=0;b<q;b++){const c13=mod(a*a+b*b*b,q);if(!cp.has(c13)||Number(a===0)+Number(b===0)+Number(c13===0)>1)continue;const kind=a===0?"fourth":b===0?"cube":c13===0?"thirteenth":"unit";
const t=trace(q,0,3*b,-2*a);const t13=mod(c13===0?t*(q+1):t,13);const key=kind+":"+t13;counts[key]=(counts[key]||0)+1;total++;}
return {q,total,counts,target:curves.map(([name,a2,a4,a6])=>({name,trace:trace(q,a2,a4,a6)}))}
}

function aggregate(rows){
 const survivors=[],rejected=[];
 for(const [name] of curves)for(const d of ds){const impossible=rows.find(r=>!Object.keys(r.counts).some(k=>Number(k.split(":")[1])===mod(chi(d,r.q)*r.target.find(x=>x.name===name).trace,13)));(impossible?rejected:survivors).push({name,d,...(impossible?{q:impossible.q}:{})});}
 const forbidden=[];
 for(const r of rows)for(const kind of kinds)if(!survivors.some(({name,d})=>r.counts[kind+":"+mod(chi(d,r.q)*r.target.find(x=>x.name===name).trace,13)]))forbidden.push({q:r.q,kind});
 return {survivors,rejected,forbidden};
}

function generate(){const rows=Array.from({length:195},(_,i)=>i+5).filter(q=>q!==13&&prime(q)).map(audit);return {schema:1,exponents:[3,4,13],maxPrime:199,curves,twists:ds,rows,...aggregate(rows)}}
export {generate};

function ck(ok,msg){if(!ok)throw Error(msg)}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function sorted(v){return [...v].sort((a,b)=>a-b)}

function binarySigned(N,a,b){const r=new Int32Array(N+1);for(let x=-Math.floor(Math.sqrt(N/a));x<=Math.floor(Math.sqrt(N/a));x++)for(let y=-Math.floor(Math.sqrt((N-a*x*x)/b));y<=Math.floor(Math.sqrt((N-a*x*x)/b));y++)r[a*x*x+b*y*y]++;return r}

function centralDifference(n,bin){const [a,b]=n%2?[32,8]:[64,16];let s=0;for(let z=-Math.floor(Math.sqrt(n/a));z<=Math.floor(Math.sqrt(n/a));z++)s+=2*bin[n-a*z*z];for(let z=-Math.floor(Math.sqrt(n/b));z<=Math.floor(Math.sqrt(n/b));z++)s-=bin[n-b*z*z];return s}

function audit(r,certificate,monsky){
 const N=r[6].limit,ns=r[6].selmerTwoCentralZero;
 ck(N===100000&&ns.length===3453&&new Set(ns).size===ns.length&&same(ns,sorted(ns)),"candidate set");
 const wanted=new Set(ns),cohort=ns.filter(n=>n<=10000),target=r[26].rows;
 ck(target.length===440&&same(cohort,sorted(target.map(x=>x.n)))&&target.every(x=>x.rankUpper===2&&x.analyticRank===2),"cohort mismatch");
 const odd=binarySigned(N,2,1),even=binarySigned(N,8,2);
 for(const n of ns){ck([1,2,3].includes(n%8)&&monsky(n).upper===2&&centralDifference(n,n%2?odd:even)===0,"candidate hypotheses "+n)}
 const a=new Map();
 for(const [stage,rows] of [[19,r[19].rows],[21,r[21].batches.flatMap(b=>b.rows)],[26,r[26].newAnalytic]]){
  ck(Array.isArray(rows),"analytic interval records "+stage);
  for(const x of rows){
   ck(wanted.has(x.n)&&x.positive===true&&typeof x.lower==="string"&&typeof x.upper==="string"&&/^-?\d+$/.test(x.lower)&&/^-?\d+$/.test(x.upper)&&BigInt(x.lower)>=0n&&BigInt(x.upper)>0n&&BigInt(x.lower)<=BigInt(x.upper),"invalid saved interval "+x.n);
   ck(!a.has(x.n),"duplicate analytic interval "+x.n);
   a.set(x.n,{stage,interval:x});
  }
 }
 ck(a.size===621&&cohort.every(n=>a.has(n)),"analytic interval coverage "+a.size);
 const best=new Map(),progress=[];
 for(const stage of [20,25,28,30,32,34,35,36,37,38,39,43,46]){
  const old=best.size,seen=new Set();let improved=0;
  for(const x of r[stage].rows){
   ck(wanted.has(x.n)&&!seen.has(x.n),"foreign or duplicate target "+stage+" "+x.n);seen.add(x.n);
   ck(Number.isInteger(x.rank)&&x.rank>=0&&x.rank<=2&&Array.isArray(x.points),"invalid row "+stage+" "+x.n);
   const p=x.points.map(p=>{ck(p.length===3&&p.every(v=>typeof v==="string"&&/^-?(0|[1-9]\d*)$/.test(v)||Number.isSafeInteger(v)),"unsafe coordinate");return p.map(String)});
   const c=certificate(x.n,p);
   ck(c.lower===x.rank&&c.upper===2,"rank mismatch "+stage+" "+x.n);
   const prev=best.get(x.n);
   if(!prev||x.rank>prev.rank){best.set(x.n,{n:x.n,rank:x.rank,stage,points:p,certificate:c});if(prev)improved++}
   else ck(x.rank>=prev.rank,"rank regression "+stage+" "+x.n);
  }
  progress.push({stage,rowsChecked:seen.size,newTargets:best.size-old,improved,totalRankTwo:[...best.values()].filter(x=>x.rank===2).length})
 }
 ck(best.size===ns.length,"missing global witnesses");
 const rows=ns.map(n=>({...best.get(n),analytic:a.get(n)||null}));
 const hist={0:0,1:0,2:0};for(const x of rows)hist[x.rank]++;
 const equal=rows.filter(x=>x.rank===2&&x.analytic).length;
 ck(equal===621&&hist[2]===621&&cohort.every(n=>best.get(n).rank===2),"final census");
 return {summary:{family:ns.length,cohort:cohort.length,cohortEqualRanks:440,globalRankTwo:hist[2],globalRankOneLower:hist[1],globalRankZeroLower:hist[0],globalEqualRanks:equal,savedAnalyticIntervals:a.size,centralVanishingRechecked:ns.length,algebraicRankUpperRechecked:ns.length,historicalRowsChecked:progress.reduce((s,x)=>s+x.rowsChecked,0),unresolvedGlobal:ns.length-equal},progress,rows}
}

export {audit};

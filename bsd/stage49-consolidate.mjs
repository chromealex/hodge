function ck(ok,msg){if(!ok)throw Error(msg)}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function consolidate(s47,s48,s49,batches,T,certificate,prepare,verify){
 const targets=prepare(s47,s48,certificate);
 verify(targets,s49,T,certificate);
 const hits=s49.rows.filter(r=>r.rank===2),ns=hits.map(r=>r.n),intervals=new Map();let start=0;
 ck(batches.length===4,"batch count");
 for(const b of batches){
  const end=start+b.rows.length;
  ck(b.summary.start===start&&b.summary.end===end&&b.summary.targets===b.rows.length&&same(b.rows.map(r=>r.n),ns.slice(start,end)),"batch coverage");
  const failures=b.rows.filter(r=>!r.positive).map(r=>r.n);
  ck(b.summary.positive===b.rows.length-failures.length&&same(b.summary.unresolved,failures),"batch summary");
  for(const r of b.rows){
   ck(!intervals.has(r.n)&&[32,64,128,256].includes(r.K)&&r.terms===24*r.n&&typeof r.lower==="string"&&typeof r.upper==="string"&&/^-?\d+$/.test(r.lower)&&/^-?\d+$/.test(r.upper)&&BigInt(r.lower)<=BigInt(r.upper)&&(!r.positive||BigInt(r.lower)>=0n&&BigInt(r.upper)>0n),"invalid interval "+r.n);
   intervals.set(r.n,r)
  }
  start=end
 }
 ck(start===hits.length,"incomplete analytic coverage");
 const rows=s49.rows.filter(r=>r.rank>r.previousRank).map(r=>{
  const c=certificate(r.n,r.points);
  ck(c.lower===r.rank&&c.upper===2&&same(c,r.hits[r.hits.length-1].certificate),"new rank certificate");
  return {n:r.n,rank:r.rank,stage:49,previousRank:r.previousRank,points:r.points,certificate:c,analytic:r.rank===2?{stage:49,interval:intervals.get(r.n)}:null,parameters:r.hits.map(h=>[h.u,h.v])}
 });
 const equal=rows.filter(r=>r.rank===2&&r.analytic.interval.positive).length;
 const summary={family:s48.summary.family,previousEqualRanks:s48.summary.globalEqualRanks,targets:s49.summary.targets,height:s49.summary.height,sharedKernelGroups:s49.summary.groups,parameterPairsTested:s49.summary.tested,primitiveMatches:s49.summary.primitiveMatches,independentPoints:s49.summary.independentPoints,zeroToOne:s49.summary.zeroToOne,zeroToTwo:s49.summary.zeroToTwo,oneToTwo:s49.summary.oneToTwo,newRankTwo:hits.length,newAnalyticRankTwo:equal,globalRankTwo:s48.summary.globalRankTwo+hits.length,globalEqualRanks:s48.summary.globalEqualRanks+equal,rankOneLower:s49.summary.rankOneLower,rankZeroLower:s49.summary.rankZeroLower,unresolvedGlobal:s48.summary.family-s48.summary.globalEqualRanks-equal,unresolvedAnalytic:rows.filter(r=>r.rank===2&&!r.analytic.interval.positive).map(r=>r.n)};
 ck(summary.globalRankTwo+summary.rankOneLower+summary.rankZeroLower===summary.family&&rows.length===summary.zeroToOne+summary.zeroToTwo+summary.oneToTwo&&summary.independentPoints===summary.zeroToOne+2*summary.zeroToTwo+summary.oneToTwo,"global accounting");
 return {summary,controls:s49.controls,rows}
}

export {consolidate};

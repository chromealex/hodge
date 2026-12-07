function ck(ok,msg){if(!ok)throw Error(msg)}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function consolidate(prior,search,batches,T,certificate,verify){
 verify(prior,search,T,certificate);
 const hits=search.rows.filter(r=>r.hit),ns=hits.map(r=>r.n),intervals=new Map();let start=0;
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
 const old=new Map(prior.rows.map(r=>[r.n,r]));
 const additions=hits.map(r=>{
  ck(old.get(r.n)?.rank===1&&old.get(r.n).analytic===null&&intervals.has(r.n),"unexpected prior");
  const c=certificate(r.n,r.points);
  ck(c.lower===2&&c.upper===2&&same(c,r.hit.certificate),"new certificate");
  return {n:r.n,rank:2,stage:48,points:r.points,certificate:c,analytic:{stage:48,interval:intervals.get(r.n)},parameters:[r.hit.u,r.hit.v]}
 });
 const newEqual=additions.filter(r=>r.analytic.interval.positive).length;
 const summary={family:prior.summary.family,previousEqualRanks:prior.summary.globalEqualRanks,rankOneTargets:search.summary.targets,height:search.summary.height,parameterPairsTested:search.summary.trials,matchingPairs:search.summary.matches,newRankTwo:additions.length,newAnalyticRankTwo:newEqual,globalRankTwo:prior.summary.globalRankTwo+additions.length,globalEqualRanks:prior.summary.globalEqualRanks+newEqual,rankOneLower:search.summary.rankOneLower,rankZeroLower:search.summary.rankZeroLower,unresolvedGlobal:prior.summary.family-prior.summary.globalEqualRanks-newEqual,unresolvedAnalytic:additions.filter(r=>!r.analytic.interval.positive).map(r=>r.n)};
 ck(summary.globalRankTwo+summary.rankOneLower+summary.rankZeroLower===summary.family,"global accounting");
 return {summary,controls:search.controls,rows:additions}
}

export {consolidate};

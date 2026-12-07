function ck(ok,msg){if(!ok)throw Error(msg)}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function index(targets,batches,certificate){
 const stats={missingClasses:0,charts:0,contacts:0,modelsSearched:0,exactQuarticTests:0,reductionSteps:0,zeroToOne:0,zeroToTwo:0,oneToTwo:0,newRankTwo:0,independentPoints:0,rankOneLower:0,rankZeroLower:0},rows=[],ids=[],batchSummaries=[];
 let offset=0;
 for(let i=0;i<batches.length;i++){
  const {summary:s,rows:rr}=batches[i],end=offset+rr.length;
  ck(s.start===offset&&s.end===end&&s.targets===rr.length&&s.height===256&&s.contactBound===96&&end<=targets.rows.length,"batch coverage "+i);
  for(let j=0;j<rr.length;j++){
   const r=rr[j],p=targets.rows[offset+j];
   ck(p.n===r.n&&p.rank===r.previousRank&&same(p.points,r.points.slice(0,p.points.length))&&r.rank===r.points.length&&r.rank===certificate(r.n,r.points).lower&&certificate(r.n,r.points).upper===2,"certificate "+r.n);
   if(r.rank===2)ids.push(r.n);
   if(r.rank>r.previousRank){const c=certificate(r.n,r.points);ck(r.hits.length===r.rank-r.previousRank&&same(c,r.hits[r.hits.length-1].certificate),"hit "+r.n);rows.push({n:r.n,rank:r.rank,stage:50,previousRank:r.previousRank,points:r.points,certificate:c,searchBatch:i})}
  }
  for(const k of Object.keys(stats)){ck(Number.isSafeInteger(s[k])&&s[k]>=0,"counter "+k);stats[k]+=s[k]}
  batchSummaries.push({batch:i,...s});offset=end;
 }
 ck(offset===targets.rows.length&&new Set(ids).size===ids.length&&stats.newRankTwo===ids.length&&stats.newRankTwo===stats.zeroToTwo+stats.oneToTwo&&stats.independentPoints===stats.zeroToOne+2*stats.zeroToTwo+stats.oneToTwo&&stats.newRankTwo+stats.rankOneLower+stats.rankZeroLower===targets.summary.targets&&rows.length===stats.zeroToOne+stats.newRankTwo,"aggregate counts");
 return {summary:{family:targets.summary.family,previousEqualRanks:targets.summary.previousEqualRanks,targets:targets.summary.targets,height:256,contactBound:96,batches:batches.length,...stats,globalRankTwo:targets.summary.previousEqualRanks+stats.newRankTwo},rankTwoTargets:ids,batchSummaries,rows}
}

export {index};

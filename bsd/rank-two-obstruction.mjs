import {prepareTable,adaptiveOdd,overlap} from "./analytic-census.mjs";
import {createWorkspace} from "./analytic-wide.mjs";
import {witness} from "./kato-localization.mjs";
import {certificate} from "./bsd.mjs";

function mergeReport(s20,s19,s21,s24,s25){
 const old=new Map(s20.rows.map(r=>[r.n,r])),newPoints=new Map(s25.rows.map(r=>[r.n,r]));
 const ana=new Map([...s19.rows,...s21.batches.flatMap(b=>b.rows)].filter(r=>r.positive).map(r=>[r.n,r]));
 const target=s24.batches.flatMap(b=>b.rows);
 if(target.length!==440||ana.size!==506||newPoints.size!==115||target.some(r=>!r.selected||r.selmerCorank!==2))throw Error("prior coverage mismatch");
 const table=prepareTable(24*Math.max(...target.map(r=>r.n))),ws=createWorkspace();
 const control=[];
 for(const n of [34,41,313,995]){
   const j=adaptiveOdd(n,table,ws);
   if(!j.positive||!overlap(j,ana.get(n)))throw Error("previous analytic enclosure mismatch "+n);
   control.push(j);
 }
 const rows=[],newAnalytic=[];
 for(const r of target){
   const o=old.get(r.n),u=newPoints.get(r.n),P=u||o;
   if(!o||o.rank!==r.rankLower||(o.rank<2)!==Boolean(u))throw Error("source classification "+r.n);
   if(u&&(u.previousRank!==o.rank||JSON.stringify(u.points.slice(0,o.points.length))!==JSON.stringify(o.points)||u.points.length!==o.points.length+u.hits.length))throw Error("prior prefix "+r.n);
   const c=certificate(r.n,P.points);
   if(c.lower!==P.rank||c.upper!==2||P.rank!==P.points.length)throw Error("algebraic certificate "+r.n);
   let a=ana.get(r.n);
   if(!a){a=adaptiveOdd(r.n,table,ws);newAnalytic.push(a)}
   if(r.selected.secondCoefficient===0||r.selected.modulus!==r.selected.p**(r.selected.depth-1))throw Error("invalid p-adic certificate "+r.n);
   const l=P.rank>0?witness(r.n,P.points,r.selected.p):null;
   const rationalOrigin=P.rank===2?"proved_by_independent_points":P.rank===1?"unresolved_known_point":"unresolved_no_point";
   rows.push({n:r.n,rankLower:P.rank,rankUpper:2,analyticRank:a.positive?2:null,selectedPrime:r.selected.p,localization:l,rationalOrigin,katoNonvanishingByTheorem:Boolean(l),finiteSelectedPrimarySha:P.rank===2});
 }
 const summary={candidates:rows.length,newAnalyticIntervals:newAnalytic.length,positiveNewIntervals:newAnalytic.filter(r=>r.positive).length,analyticRankTwo:rows.filter(r=>r.analyticRank===2).length,provedEqualRanks:rows.filter(r=>r.analyticRank===2&&r.rankLower===2).length,knownPointRationalOriginUnresolved:rows.filter(r=>r.rankLower===1).length,noPointKnown:rows.filter(r=>r.rankLower===0).length,actualKatoClassesComputed:0,globalProvedRankTwo:s20.rows.filter(r=>r.rank===2).length+s25.summary.newRankTwo,globalProvedEqualRanks:ana.size+rows.filter(r=>r.analyticRank===2&&r.rankLower===2&&!ana.has(r.n)).length,unresolvedAnalyticIntervals:newAnalytic.filter(r=>!r.positive).map(r=>r.n)};
 if(summary.provedEqualRanks+summary.knownPointRationalOriginUnresolved+summary.noPointKnown!==rows.length&&summary.unresolvedAnalyticIntervals.length===0)throw Error("rank accounting");
 return {summary,control,newAnalytic,rows};
}

export {mergeReport};

function partitions(total,length,minimum=1){
 if(length===0)return total===0?[[]]:[];
 const out=[];
 for(let e=minimum;e*length<=total;e++)for(const tail of partitions(total-e,length-1,e))out.push([e,...tail]);
 return out;
}

function types(v,s,pairing){
 if(!Number.isInteger(v)||!Number.isInteger(s)||v<0||s<0||v%2||s%2||s>v)throw Error("invalid finite alternating group invariants");
 if(pairing!==null&&(!Number.isInteger(pairing)||pairing<0||pairing>s||pairing%2))throw Error("invalid Cassels rank");
 return partitions(v/2,s/2).filter(t=>pairing===null||2*t.filter(e=>e===1).length===pairing)
}

function shaTower(type,k){return 2**(2*type.reduce((sum,e)=>sum+Math.min(k,e),0))}

function tally(o,k){o[k]=(o[k]||0)+1}

function rankZero(s6,s14){
 const columns=["n","pureSelmerRank","coefficient","analyticShaRoot","analyticV2","analyticOddSha","pairingRank","provedV2Lower","provedV2Exact"];
 if(JSON.stringify(columns)!==JSON.stringify(s14.columns))throw Error("source schema mismatch");
 const summary={limit:s6.limit,rankZero:s14.rows.length,fullShaOrderByPublishedTheorem:0,uniqueTwoPrimaryType:0,ambiguousTwoPrimaryType:0,independentTwoPrimaryOrder:0,shaOrderDistribution:{},twoPrimaryTypeDistribution:{},maxShaOrder:0,maxShaOrderParameters:[],controls:[]};
 const rows=[],catalog=[],index=new Map(),zeroSelmerTwo=[],control=new Set(s14.summary.controlEightDescent.map(r=>r.n));
 let last=0;
 for(const [n,s,c,r,v,odd,p,lower,exact] of s14.rows){
  if(!Number.isInteger(n)||n<=last||n>s6.limit||![1,2,3].includes(n%8)||!c||!Number.isSafeInteger(r)||r<=0||!Number.isSafeInteger(r*r))throw Error("invalid source row "+n);
  last=n;
  let m=n%2?n:n/2,k=0;
  for(let q=3;q*q<=m;q+=2)if(m%q===0){m/=q;k++;if(m%q===0)throw Error("non-squarefree parameter")}
  if(m>1)k++;
  if(Math.abs(c)!==r*2**k)throw Error("normalization error");
  let vCheck=0,oddRoot=r;while(oddRoot%2===0){oddRoot/=2;vCheck+=2}
  const order=r*r;
  if(v!==vCheck||odd!==oddRoot*oddRoot||lower>v||(exact!==null&&exact!==v))throw Error("order inconsistency "+n);
  if(s===2)zeroSelmerTwo.push(n);
  const ts=types(v,s,p);
  if(!ts.length)throw Error("incompatible group invariants "+n);
  const key=JSON.stringify(ts);
  if(!index.has(key)){index.set(key,catalog.length);catalog.push(ts)}
  rows.push([n,order,index.get(key)]);
  summary.fullShaOrderByPublishedTheorem++;
  if(exact!==null)summary.independentTwoPrimaryOrder++;
  if(ts.length===1){summary.uniqueTwoPrimaryType++;tally(summary.twoPrimaryTypeDistribution,ts[0].join("+")||"trivial")}
  else summary.ambiguousTwoPrimaryType++;
  tally(summary.shaOrderDistribution,String(order));
  if(order>summary.maxShaOrder){summary.maxShaOrder=order;summary.maxShaOrderParameters=[]}
  if(order===summary.maxShaOrder)summary.maxShaOrderParameters.push(n);
  if(control.has(n)){
   if(ts.length!==1||JSON.stringify(ts[0])!=="[2]"||order!==16)throw Error("control group mismatch "+n);
   summary.controls.push({n,shaOrder:order,twoPrimaryExponents:ts[0],sha2:shaTower(ts[0],1),sha4:shaTower(ts[0],2),sha8:shaTower(ts[0],3),expectedBasisEightLifts:0});
  }
 }
 if(summary.rankZero!==s6.rankZeroByTunnell||JSON.stringify(zeroSelmerTwo)!==JSON.stringify(s6.selmerTwoRankZero)||summary.controls.length!==16||summary.independentTwoPrimaryOrder!==s14.summary.provedTwoPrimary)throw Error("prior census mismatch");
 return {summary,columns:["n","shaOrder","twoPrimaryTypeIndex"],typeCatalog:catalog,rows};
}

function positiveCorank(s6,s5){
 const all=s6.selmerTwoCentralZero,known=new Set(s5.rows.filter(r=>r.positive).map(r=>r.n));
 if(all.length!==s6.rootPlusCentralZeroBySelmer["2"]||all.some((n,i)=>![1,2,3].includes(n%8)||(i&&n<=all[i-1])))throw Error("invalid sign or census");
 if([...known].some(n=>!all.includes(n)))throw Error("rank-two set outside census");
 const rows=all.map(n=>[n,2,known.has(n)?2:null]);
 const summary={limit:s6.limit,centralZeroPureSelmerTwo:all.length,provedSelmerCorankTwo:all.length,provedFullTwoPowerTower:all.length,provedEqualRankTwo:known.size,rankAndShaUnresolved:all.length-known.size,finiteLevelsCannotDistinguishDivisibleSha:true,groupSizes:[16,64,256,1024,4096],rankFourSelmerCandidates:s6.rootPlusCentralZeroBySelmer["4"]};
 return {summary,columns:["n","provedSelmerCorank","provedMordellWeilRank"],rows};
}

function test(){
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("test mismatch")};
 eq(types(0,0,null),[[]]);
 eq(types(4,2,0),[[2]]);
 eq(types(4,2,2),[]);
 eq(types(8,4,null),[[1,3],[2,2]]);
 eq(types(8,4,0),[[2,2]]);
 eq(types(8,4,2),[[1,3]]);
 eq([1,2,3,4].map(k=>shaTower([2],k)),[4,16,16,16]);
 return true;
}

export {types,shaTower,rankZero,positiveCorank,test};

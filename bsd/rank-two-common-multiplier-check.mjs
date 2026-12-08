// Arithmetic bookkeeping for a proven genus bound; no new points constructed.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const rows=[];
 for(let b=0;b<=12;b++){
  const n=2**b,g=2*n,deg=2*g+1;
  ok(Math.floor((deg-1)/2)===g,"minimum degree");
  ok(Math.floor((deg-2)/2)===g-1,"degree below bound");
  const minForms=Math.ceil(deg/2),minPairs=Math.ceil(minForms/2);
  ok(4*minPairs>=deg&&4*(minPairs-1)<deg,"paired quadratic degree");
  rows.push({b,newVertices:n,minGenus:g,minOddDegree:deg,minEvenDegree:deg+1,minDegreeAtMostTwoFactors:minForms,minPairsOfDegreeAtMostTwoFactors:minPairs});
 }
 const base=[210,138,154,2530];
 const support=n=>{let s=[];for(let p=2;p*p<=n;p++){let k=0;while(n%p===0){n/=p;k^=1}if(k)s.push(p)}if(n>1)s.push(n);return s};
 const sf=n=>support(n).reduce((a,p)=>a*p,1);
 let ratioChecks=0;
 for(let i=0;i<base.length;i++)for(let j=i+1;j<base.length;j++){ok(sf(base[i]*base[j])!==1,"distinct positive twist classes");ratioChecks++}
 ok(Math.floor((4-1)/2)===1,"two quadratic factors genus <=1");
 return {status:"PASS",rows,ratioChecks,lowDegreePairGenericRankUpper:1,rationalSpecializationsComputed:false,newExactRankVertices:0};
}
console.log(JSON.stringify(verify(),null,2));

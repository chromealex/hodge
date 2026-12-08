// Character-count and analytic-order bookkeeping only; no actual L-values computed.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 let tests=0,rows=[];
 for(const p of [3,5,13]){
  let maxN=p===3?6:p===5?5:3,cases=0;
  for(let n=1;n<=maxN;n++){
   const M=p**n,counts=Array(n+1).fill(0);
   for(let j=0;j<M;j++){
    let order=M;if(j===0)order=1;else {let a=j;while(a%p===0){a/=p;order/=p}}
    let k=0;while(order>1){order/=p;k++}
    counts[k]++;
   }
   ok(counts[0]===1,"trivial character");tests++;
   for(let k=1;k<=n;k++){ok(counts[k]===(p-1)*p**(k-1),"primitive character count");tests++}
   for(let mask=0;mask<2**n;mask++){
    let gaps=[],extra=0,good=0;
    for(let k=1;k<=n;k++){
     if(mask>>(k-1)&1){gaps.push(k);extra+=2*counts[k]}else good+=counts[k]
    }
    const s=gaps.length;
    ok(good>=p**(n-s)-1,"nonvanishing count");tests++;
    // Test formal orders, permitting arbitrary positive even extra order on missing characters.
    for(let base of [2,4,6]){
     let total=base+1;
     for(let k=1;k<=n;k++)for(let j=0;j<counts[k];j++)total+=mask>>(k-1)&1?3+2*(j%3):1;
     let offset=total-M;
     ok(offset>=base+extra&&offset%2===0,"nonnegative even excess");tests++;
     ok((offset===2)===(base===2&&s===0),"minimal offset criterion");tests++;
     if(!s){ok(offset===base,"unit case");tests++}
    }
    cases++;
   }
  }
  rows.push({p,maxN,cases});
 }
 return {status:"PASS",tests,cases:rows.reduce((s,r)=>s+r.cases,0),rows,actualHeegnerClassesComputed:false,complexDerivativesComputed:false};
}
console.log(JSON.stringify(verify(),null,2));

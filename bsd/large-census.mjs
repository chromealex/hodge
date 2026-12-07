function factorSieve(limit){
  const spf=new Uint32Array(limit+1);
  for(let p=2;p<=limit;p++)if(!spf[p]){
    spf[p]=p;
    if(p*p<=limit)for(let k=p*p;k<=limit;k+=p)if(!spf[k])spf[k]=p;
  }return spf
}

function factor(n,spf){
  const ps=[];
  while(n>1){const p=spf[n];n/=p;if(n%p===0)return null;if(p!==2)ps.push(p)}
  return ps
}

function jacobi(a,n){
  a=((a%n)+n)%n;let s=1;
  while(a){
    while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}
    if(a%4===3&&n%4===3)s=-s;
    [a,n]=[n%a,a]
  }
  return n===1?s:0
}

function bit(a,p){const v=jacobi(a,p);if(!v)throw Error("zero symbol");return v===1?0:1}

function selmer(n,ps){
  const k=ps.length;
  if(k>15)throw Error("bit-width");
  const A=ps.map((p,i)=>ps.map((q,j)=>i===j?0:bit(q,p)));
  for(let i=0;i<k;i++)A[i][i]=A[i].reduce((x,y)=>x^y,0);
  const d2=ps.map(p=>bit(2,p)),dm=ps.map(p=>bit(-1,p)),rows=[];
  for(let i=0;i<2*k;i++){
    let r=0;
    for(let j=0;j<2*k;j++){
      const u=i%k,v=j%k,D=u===v?d2[u]:0,F=u===v?dm[u]:0;
      const x=n%2?
        (i<k&&j<k?A[u][v]^D:i>=k&&j>=k?A[u][v]^D^F:D):
        (i<k&&j<k?D:i<k&&j>=k?A[u][v]^D:i>=k&&j<k?A[v][u]^D:F);
      r|=x<<j
    }rows.push(r)
  }
  let rank=0;
  for(let j=0;j<2*k;j++){
    const i=rows.findIndex((r,i)=>i>=rank&&((r>>j)&1));
    if(i<0)continue;
    [rows[rank],rows[i]]=[rows[i],rows[rank]];
    for(let t=rank+1;t<rows.length;t++)if((rows[t]>>j)&1)rows[t]^=rows[rank];
    rank++
  }
  return 2*k-rank
}

function binaryCounts(limit,a,b){
  const out=new Int32Array(limit+1);
  for(let x=0;a*x*x<=limit;x++)for(let y=0;a*x*x+b*y*y<=limit;y++)out[a*x*x+b*y*y]+=(x?2:1)*(y?2:1);
  return out
}

function ternaryDifference(binary,c,d){
  const N=binary.length-1,delta=new Int32Array(N+1);
  // 2*A-B, with A counting the larger z coefficient.
  for(const [k,sign] of [[c,2],[d,-1]])for(let z=0;k*z*z<=N;z++){
    const j=k*z*z,w=sign*(z?2:1);
    for(let i=0;i+j<=N;i++)delta[i+j]+=w*binary[i]
  }return delta
}

function censusLarge(limit){
  if(!Number.isInteger(limit)||limit<1||limit>1000000)throw Error("limit outside range");
  const spf=factorSieve(limit),odd=ternaryDifference(binaryCounts(limit,2,1),32,8),even=ternaryDifference(binaryCounts(limit,8,2),64,16);
  const report={limit,squarefree:0,rankZeroByTunnell:0,rootPlus:0,rootMinus:0,selmerDistribution:{},rootPlusCentralZeroBySelmer:{},selmerTwoRankZero:[],selmerTwoCentralZero:[]};
  for(let n=1;n<=limit;n++){
    const ps=factor(n,spf);
    if(!ps)continue;
    report.squarefree++;
    const s=selmer(n,ps),d=(n%2?odd:even)[n],plus=[1,2,3].includes(n%8);
    report[plus?"rootPlus":"rootMinus"]++;
    report.selmerDistribution[s]=(report.selmerDistribution[s]||0)+1;
    if(s%2!==(plus?0:1))throw Error("unexpected Selmer parity "+n);
    if(d){
      if(!plus)throw Error("nonzero central value with negative root sign");
      report.rankZeroByTunnell++
    }else if(plus)report.rootPlusCentralZeroBySelmer[s]=(report.rootPlusCentralZeroBySelmer[s]||0)+1;
    if(s===2)report[d?"selmerTwoRankZero":"selmerTwoCentralZero"].push(n)
  }
  return report
}

function testLarge(prior){
  const r=censusLarge(1000);
  for(const k of ["squarefree","rankZeroByTunnell","selmerTwoRankZero","selmerTwoCentralZero"])if(JSON.stringify(r[k])!==JSON.stringify(prior[k]))throw Error("stage02 mismatch "+k);
  // Independent direct counting of signed triples, for every n<=100.
  const a=ternaryDifference(binaryCounts(100,2,1),32,8),b=ternaryDifference(binaryCounts(100,8,2),64,16);
  for(let n=1;n<=100;n++){
    const cnt=(A,B,C)=>{let k=0;for(let x=-10;x<=10;x++)for(let y=-10;y<=10;y++)for(let z=-10;z<=10;z++)if(A*x*x+B*y*y+C*z*z===n)k++;return k};
    if(a[n]!==2*cnt(2,1,32)-cnt(2,1,8)||b[n]!==2*cnt(8,2,64)-cnt(8,2,16))throw Error("ternary oracle")
  }
  const spf=factorSieve(1000);
  for(let n=1;n<=1000;n++){
    const f=factor(n,spf);
    let ok=true;for(let p=2;p*p<=n;p++)if(n%(p*p)===0)ok=false;
    if((f!==null)!==ok)throw Error("squarefree oracle");
    if(f)for(const p of f)for(let a=1;a<Math.min(p,40);a++){
      let square=false;for(let x=1;x<p;x++)if(x*x%p===a)square=true;
      if(jacobi(a,p)!==(square?1:-1))throw Error("Jacobi oracle")
    }
  }
  return true
}

export {censusLarge,testLarge,factorSieve,factor,selmer};

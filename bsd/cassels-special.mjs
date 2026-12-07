function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}

function factorSquarefree(n){
  let x=n,ps=[];
  for(let p=2;p*p<=x;p++)if(x%p===0){x/=p;ps.push(p);if(x%p===0)throw Error("not squarefree")}
  if(x>1)ps.push(x);return ps
}

function classNumber(n){
  if(!Number.isInteger(n)||n<1||n>100000||n%4!==1)throw Error("requires n=1 mod 4, <=100000");
  factorSquarefree(n);
  // D=-4n is fundamental. Count primitive reduced positive forms, with b=2j>=0.
  let h=0;
  for(let a=1;3*a*a<=4*n;a++)for(let j=0;2*j<=a;j++){
    const v=j*j+n;
    if(v%a!==0)continue;
    const c=v/a;
    if(c<a||gcd(gcd(a,2*j),c)!==1)continue;
    h+=j===0||2*j===a||a===c?1:2
  }
  return h
}

function valuation2(x){if(x<=0)throw Error("positive required");let k=0;while(x%2===0){k++;x/=2}return k}

function powmod(a,e,p){let r=1;while(e){if(e%2)r=r*a%p;a=a*a%p;e=Math.floor(e/2)}return r}

function primeCheck(p){
  let v=null;
  for(let b=1;8*b*b<p;b++){
    const t=p-8*b*b,a=Math.floor(Math.sqrt(t));
    if(a*a===t){v=b;break}
  }
  if(v===null)throw Error("missing norm representation");
  const z=powmod(2,(p-1)/4,p);
  if(z!==1&&z!==p-1)throw Error("bad quartic residue");
  const nondegenerate=z===(((p-9)/8)%2?p-1:1);
  if(nondegenerate!==(v%2===1))throw Error("quartic/norm mismatch");
  return {quartic:z===1?1:-1,normV:v,nondegenerate}
}

function classify(prior){
  const out=[];
  for(const [ns,centralZero] of [[prior.selmerTwoRankZero,false],[prior.selmerTwoCentralZero,true]]){
    for(const n of ns){
      const ps=factorSquarefree(n);
      if(!ps.length||!ps.every(p=>p%8===1))continue;
      // Pure Selmer rank 2 => rank(A)=k-1, h4=1; h2=k and d=n.
      const h=classNumber(n),v=valuation2(h),k=ps.length;
      if(v<k+1)throw Error("invalid genus invariants "+n);
      const h8=v===k+1?0:1,nondegenerate=h8===0;
      const prime=ps.length===1?primeCheck(n):null;
      if(prime&&prime.nondegenerate!==nondegenerate)throw Error("class number/prime mismatch "+n);
      out.push({n,primes:ps,h,valuation2:v,h8,centralZero,nondegenerate,prime,
        conclusion:nondegenerate?"rank0_sha2primary_order4":centralZero?"pairing_inconclusive_rank_0_to_2":"rank0_sha2primary_contains_C4xC4"})
    }
  }
  out.sort((a,b)=>a.n-b.n);
  return {limit:prior.limit,total:out.length,primes:out.filter(r=>r.primes.length===1).length,composites:out.filter(r=>r.primes.length>1).length,nondegenerate:out.filter(r=>r.nondegenerate).length,degenerateNonzeroCentral:out.filter(r=>!r.nondegenerate&&!r.centralZero).length,degenerateZeroCentral:out.filter(r=>!r.nondegenerate&&r.centralZero).length,nondegenerateZeroCentral:out.filter(r=>r.nondegenerate&&r.centralZero).map(r=>r.n),rows:out}
}

function test(){
  for(const [n,h] of [[1,1],[5,2],[13,2],[17,4],[41,8],[73,4],[97,4]])if(classNumber(n)!==h)throw Error("class-number regression "+n+" got "+classNumber(n));
  const signed=n=>{let h=0;for(let a=1;3*a*a<=4*n;a++)for(let b=-a;b<=a;b++){if(b%2)continue;const c=(b*b+4*n)/(4*a);if(!Number.isInteger(c)||c<a||gcd(gcd(a,Math.abs(b)),c)!==1)continue;if((Math.abs(b)===a||a===c)&&b<0)continue;h++}return h};
  for(let n=1;n<1000;n+=4){
    try{factorSquarefree(n)}catch{continue}
    if(classNumber(n)!==signed(n))throw Error("signed form enumeration mismatch");
  }
  return true
}

export {classNumber,primeCheck,classify,test};

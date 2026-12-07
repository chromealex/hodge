import {factorSieve,factor} from "./large-census.mjs";

function etaTheta(limit){
 if(!Number.isInteger(limit)||limit<2||limit>100000)throw Error("limit outside proved arithmetic range");
 // eta(8z)eta(16z) = sum_{u odd > 0,z in Z} (-1)^z q^(u²+8z²).
 const base=new Int32Array(limit+1);
 for(let u=1;u*u<=limit;u+=2)for(let z=0;u*u+8*z*z<=limit;z++)base[u*u+8*z*z]+=(z%2?-1:1)*(z?2:1);
 return [2,4].map(b=>{const out=new Int32Array(limit+1);for(let y=0;b*y*y<=limit;y++){const j=b*y*y,w=y?2:1;for(let i=0;i+j<=limit;i++)out[i+j]+=w*base[i]}return out})
}

function directCount(n,a,b,c){let r=0;for(let x=0;a*x*x<=n;x++)for(let y=0;a*x*x+b*y*y<=n;y++){const t=n-a*x*x-b*y*y;if(t%c)continue;const z=Math.floor(Math.sqrt(t/c));if(z*z*c===t)r+=(x?2:1)*(y?2:1)*(z?2:1)}return r}

function tunnell(n){const [a,b,c,d]=n%2?[2,1,32,8]:[8,2,64,16];return 2*directCount(n,a,b,c)-directCount(n,a,b,d)}

function val2(n){if(!Number.isSafeInteger(n)||n<=0)throw Error("invalid positive integer");let e=0;while(n%2===0){e++;n/=2}return [e,n]}

function checkEta(){
 const M=1000,[a,b]=etaTheta(M),q=Array(M+1).fill(0n);q[1]=1n;
 for(const step of [8,16])for(let k=step;k<=M;k+=step)for(let j=M;j>=k;j--)q[j]-=q[j-k];
 for(const [w,out] of [[2,a],[4,b]]){
  const oracle=Array(M+1).fill(0n);
  for(let y=0;w*y*y<=M;y++){const t=w*y*y;for(let j=0;j+t<=M;j++)oracle[j+t]+=(y?2n:1n)*q[j]}
  for(let j=0;j<=M;j++)if(BigInt(out[j])!==oracle[j])throw Error("eta product mismatch "+j)
 }
 for(let n=1;n<=1000;n++){
   if(n%4===0)continue;const value=n%2?a[n]:b[n/2];
   if(2*value!==tunnell(n))throw Error("Tunnell count normalization "+n);
 }
 return true
}

function build(limit,s6,s7,s9,selmerFn){
 const [a,b]=etaTheta(limit),spf=factorSieve(limit),p=new Map(),rows=[];
 for(const r of s7.rows)p.set(r.n,r.nondegenerate?2:0);
 for(const r of s9.rows)if(!r.unresolved){if(p.has(r.n)&&p.get(r.n)!==r.pairingRank)throw Error("pairing source conflict");p.set(r.n,r.pairingRank)}
 const summary={limit,rankZero:0,provedTwoPrimary:0,provedTwoPrimaryTrivial:0,provedTwoPrimaryByPairing:0,remaining:0,analyticValuationDistribution:{},twoSelmerRankDistribution:{},remainingAnalyticValuationDistribution:{},controlEightDescent:[],conflicts:[]};
 const zeroSelmerTwo=[],zeroCentralSelmerTwo=[];
 for(let n=1;n<=limit;n++){
  const ps=factor(n,spf);if(!ps)continue;
  const s=selmerFn(n,ps),c=n%2?a[n]:b[n/2];
  if(s===2)(c?zeroSelmerTwo:zeroCentralSelmerTwo).push(n);
  if(!c)continue;
  const den=2**ps.length;
  if(c%den)throw Error("analytic square root not integral "+n);
  const root=Math.abs(c)/den,[e,odd]=val2(root),v=2*e;
  const pairing=p.has(n)?p.get(n):null;
  if(pairing!==null&&(pairing<0||pairing>s||pairing%2))throw Error("invalid pairing rank");
  const lower=pairing===null?s:2*s-pairing;
  const exact=s===0||pairing===s?s:null;
  if(lower>v||(exact!==null&&exact!==v))summary.conflicts.push({n,s,pairing,lower,exact,analyticV2:v});
  rows.push([n,s,c,root,v,odd*odd,pairing,lower,exact]);
  summary.rankZero++;
  summary.analyticValuationDistribution[v]=(summary.analyticValuationDistribution[v]||0)+1;
  summary.twoSelmerRankDistribution[s]=(summary.twoSelmerRankDistribution[s]||0)+1;
  if(exact!==null&&exact===v){summary.provedTwoPrimary++;summary[s===0?"provedTwoPrimaryTrivial":"provedTwoPrimaryByPairing"]++}
  else{summary.remaining++;summary.remainingAnalyticValuationDistribution[v]=(summary.remainingAnalyticValuationDistribution[v]||0)+1}
  if(n<=1000&&s===2&&pairing===0)summary.controlEightDescent.push({n,analyticV2:v,provedV2Lower:lower,predictedShaExponent:2**e,neededSelmerLevel:2**(e+1)});
 }
 if(limit===s6.limit&&(summary.rankZero!==s6.rankZeroByTunnell||JSON.stringify(zeroSelmerTwo)!==JSON.stringify(s6.selmerTwoRankZero)||JSON.stringify(zeroCentralSelmerTwo)!==JSON.stringify(s6.selmerTwoCentralZero)))throw Error("Stage 06 independent coefficient census mismatch");
 if(summary.conflicts.length)throw Error("analytic/algebraic conflict: "+JSON.stringify(summary.conflicts));
 return {summary,columns:["n","pureSelmerRank","coefficient","analyticShaRoot","analyticV2","analyticOddSha","pairingRank","provedV2Lower","provedV2Exact"],rows}
}

export {etaTheta,tunnell,checkEta,build};

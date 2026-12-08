// Stage 156: exact saddle-rate enclosures and boundary valuation checks.
// This does not decide pointwise rationality or rule out other subsequences.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),pow=([a,b],n)=>Q(a**BigInt(n),b**BigInt(n));
const choose=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=Math.min(k,n-k);i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
function vp(n,p){if(!n)return Infinity;let r=0;while(n%p===0n){n/=p;r++}return r}
const val=(v,p)=>vp(v[0],p)-vp(v[1],p);
const fact=[1n];for(let n=1;n<=6*217;n++)fact.push(fact.at(-1)*BigInt(n));
const C=n=>fact[6*n]/fact[n]**6n;
let count=0,rows=[],rates=[];
for(const [a,b] of [[8n,1331n],[27n,125n]]){
 const X=Q(b,a),S=10n**9n;
 let lo=0n,hi=S;while(hi-lo>1n){const m=(lo+hi)/2n;if(b*(S*S-m*m)**5n>a*S**10n)lo=m;else hi=m}
 ck(b*(S*S-lo*lo)**5n>a*S**10n&&b*(S*S-hi*hi)**5n<=a*S**10n,"saddle bounds");count++;
 const low=Q((S-hi)**5n,(S+hi)**5n),high=Q((S-lo)**5n,(S+lo)**5n);
 const scale=10n**12n,lambda=[(low[0]*scale/low[1]).toString(),((high[0]*scale+high[1]-1n)/high[1]).toString()];
 const cross=v=>46656n*v[0]-v[1];ck(a===8n?cross(high)<0n:cross(low)>0n,"rate comparison");count++;
 rates.push({x:`${a}/${b}`,saddleS:[lo.toString(),hi.toString()],scale:S.toString(),lambda,lambdaScale:scale.toString()});
 for(const n of [1,7,37,217]){
  let s=Q(0);
  for(let t=1;t<=n;t++){
   const term=mul(pow(X,t),Q(BigInt((t-1)%2?-1:1)*6n**BigInt(6*t)*choose(2*t-1,t)**5n*choose(n+t-1,2*t-1)**5n,C(t)));
   s=add(s,term);
   const p2=val(term,2n),p3=val(term,3n);
   for(const [p,v] of [[2n,p2],[3n,p3]]){let k=0,z=6*t;while(z>=Number(p)){z=Math.floor(z/Number(p));k++}ck(v>=3*t-5*k,"term valuation bound");count++}
  }
  const first=mul(X,Q(6n**6n,C(1)));
  const v=[val(s,2n),val(s,3n)],target=[val(first,2n),val(first,3n)];
  ck(v.every((v,i)=>v===target[i]),"boundary sample valuation");count++;
  rows.push({x:`${a}/${b}`,n,normalizedValuations:v,actualBoundaryValuations:[v[0]+val(Q(C(n),6n**BigInt(6*n)),2n),v[1]+val(Q(C(n),6n**BigInt(6*n)),3n)]});
 }
}
return {status:"PASS",checks:count,rates,rows};
}
console.log(JSON.stringify(audit(),null,2));

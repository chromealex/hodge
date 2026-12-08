// Stage 180: rational radius certificates and exact coefficient bounds.
// This does not certify independence at s=1.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>plus(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),lt=(a,b)=>sub(a,b)[0]<0n;
const pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const fixtures=[{z:Q(1331,8),d:101,R:Q(201,200),rmax:Q(1063,1010),amax:Q(621,10100),p:2n},{z:Q(125,27),d:5,R:Q(5,4),rmax:Q(4,3),amax:Q(4,5),p:3n}];
const lcm=n=>{let r=1n;for(let j=1n;j<=BigInt(n);j++)r=r/gcd(r,j)*j;return r};
function vp(n,p){let v=0;if(!n)return Infinity;while(n%p===0n){n/=p;v++}return v}
const vq=(a,p)=>vp(a[0],p)-vp(a[1],p);
const zero=()=>Q(0),N=18;
const pm=(a,b)=>{let c=Array.from({length:Math.min(N+1,a.length+b.length-1)},zero);for(let i=0;i<a.length;i++)for(let j=0;j<b.length&&i+j<c.length;j++)c[i+j]=plus(c[i+j],mul(a[i],b[j]));return c};
const choose=(n,k)=>{let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r};
const results=[];
for(const f of fixtures){
 const {z,d,R,rmax,amax,p}=f;
 test(d%2===1&&d%6!==0,"odd ramification and disjoint local witness");
 test(lt(sub(z,Q(1)),pow(rmax,d)),"radical upper bound");
 const delta=sub(rmax,Q(1)),angle=Q(22,7*d);
 test(lt(plus(pow(delta,2),mul(rmax,pow(angle,2))),pow(amax,2)),"a modulus bound");
 const rad=mul(R,amax);
 test(!lt(Q(1),rad),"avoid z=1, strict a bound");
 const sinLower=sub(Q(157,50*d),div(pow(angle,3),Q(6)));
 test(lt(rad,mul(Q(2),sinLower)),"avoid other zeros");
 test(lt(Q(1),R),"radius");
 test(vq(sub(z,Q(1)),p)===-3,"negative p-adic valuation");
 test(BigInt(d)%p!==0n,"inverse p-integral");
 const phi=Array.from({length:Math.min(d,N)+1},(_,k)=>k===0?Q(0):Q((k%2?1n:-1n)*choose(d,k)));
 let minv=0;
 for(let j=0;j<5;j++){
  const a=[Q(1)];
  for(let n=1;n<=N;n++){
    let den=1n;for(let k=0;k<5;k++)den*=BigInt(j+6*n-k);
    a.push(mul(a[n-1],Q(BigInt(j+6*(n-1)+1)**5n,den)));
    const D=6n**BigInt(6*n+4)*lcm(6*n+4)**5n;
    test(D%a[n][1]===0n,"A_j denominator");
    test(lt(a[n],a[n-1])&&lt(Q(0),a[n]),"positive decreasing coefficient");
    if(j===0)test(vq(a[n],p)<=-n,"original p-adic divergence");
  }
  let powers=[Q(1)],composed=Array.from({length:N+1},zero);
  for(let n=0;n<=N;n++){
    for(let k=0;k<powers.length;k++)composed[k]=plus(composed[k],mul(a[n],powers[k]));
    if(n<N)powers=pm(powers,phi);
  }
  for(let n=0;n<=N;n++){
    const D=6n**BigInt(6*n+4)*lcm(6*n+4)**5n;
    test(D%composed[n][1]===0n,"composed rational w-series denominator");
    if(j===0&&composed[n][0])minv=Math.min(minv,vq(composed[n],p));
  }
 }
 results.push({z:z.join("/"),degree:d,certifiedRadius:R.join("/"),aUpper:amax.join("/"),prime:String(p),minValuationA0Composite:minv,fieldDegreeUpper:4*d*(d-1)});
}
return {status:"PASS",checks,results};
}
console.log(JSON.stringify(audit(),null,2));

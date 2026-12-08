import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
function run(){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
 const rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
 const add=(a,b)=>rat(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),R=x=>rat(x);
 const zero=()=>[R(0),R(0)],one=()=>[R(1),R(0)],scalar=x=>[R(x),R(0)],plus=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],minus=a=>a.map(neg),times=(a,b)=>[add(mul(a[0],b[0]),neg(mul(a[1],b[1]))),add(mul(a[0],b[1]),mul(a[1],b[0]))],scale=(a,b)=>a.map(x=>mul(x,b)),over=(a,b)=>{const d=add(mul(b[0],b[0]),mul(b[1],b[1]));return scale(times(a,[b[0],neg(b[1])]),div(R(1),d))},eq=(a,b)=>a.every((x,j)=>x[0]===b[j][0]&&x[1]===b[j][1]);
 const x=[R(0),R(1)],y=[R(1),R(-1)];
 assert(eq(times(y,y),plus(times(times(x,x),x),minus(x))),"curve");
 const lambda=over(plus(scale(times(x,x),R(3)),scalar(-1)),scale(y,R(2)));
 const x2=plus(times(lambda,lambda),scale(x,R(-2))),y2=plus(times(lambda,plus(x,minus(x2))),minus(y));
 assert(eq(x2,zero())&&eq(y2,zero()),"order four");
 const F1=scale(lambda,rat(-1,2));assert(eq(F1,over(one(),y)),"F1");
 const fact=n=>{let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f};
 const bin=(a,b)=>b<0||b>a?0n:fact(a)/fact(b)/fact(a-b);
 const d=[x,scale(y,R(2))];
 for(let r=0;r<=15;r++){
  let t=zero();for(let j=0;j<=r;j++)t=plus(t,scale(times(d[j],d[r-j]),R(6n*bin(r,j))));
  if(r===0)t=plus(t,scalar(-2));d.push(t)
 }
 let poly=new Map([["1,0",1n]]);let independent=0;
 const cpow=(a,k)=>{let r=one();for(let j=0;j<k;j++)r=times(r,a);return r};
 for(let r=0;r<=16;r++){
  let v=zero();for(const [key,c] of poly){const [a,b]=key.split(",").map(Number);v=plus(v,scale(times(cpow(x,a),cpow(y,b)),R(c)))}
  assert(eq(v,d[r]),"derivative mismatch "+r);independent++;
  let next=new Map();const put=(a,b,c)=>{let key=a+","+b;next.set(key,(next.get(key)||0n)+c)};
  for(const [key,c] of poly){const [a,b]=key.split(",").map(Number);if(a)put(a-1,b+1,2n*BigInt(a)*c);if(b){put(a+2,b-1,3n*BigInt(b)*c);put(a,b-1,-BigInt(b)*c)}}
  poly=next;
 }
 const H=(a,b)=>{
  if(b===0)return zero();if(a===0&&b===1)return F1;
  let v=minus(d[a+b-2]);if(a===0&&b===4)v=plus(v,[rat(2,5),R(0)]);if(a===0&&b===8)v=plus(v,[rat(48,5),R(0)]);return v;
 };
 const N=17,E=Array.from({length:N+1},()=>Array.from({length:N+1},zero));E[0][0]=one();
 for(let total=1;total<=N;total++)for(let a=0;a<=total;a++){
  const b=total-a;if(!b)continue;let v=zero();
  for(let j=0;j<=a;j++)for(let k=0;k<b;k++){
   v=plus(v,scale(times(H(j,k+1),E[a-j][b-1-k]),R(bin(a,j)*bin(b-1,k))));
  }
  E[a][b]=v;
 }
 const serialize=a=>a.map(x=>x[0].toString()+"/"+x[1].toString());
 const weights=[[17,0],[13,4],[9,8]];
 const mod=(a,m)=>((a%m)+m)%m;
 function inverse(a,m){let x=0n,y=1n,r=m,s=mod(a,m);while(s){const q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}if(r!==1n)throw Error("nonunit");return mod(x,m)}
 function v5(a){if(a===0n)return null;let n=0;while(a%5n===0n){a/=5n;n++}return n}
 function lift(target,initial,prec){let root=BigInt(initial);for(let q=5n;q<prec;q*=5n){let opts=[];for(let t=0n;t<5n;t++){const a=root+t*q;if(mod(a*a-target,q*5n)===0n)opts.push(a)}assert(opts.length===1,"Hensel");root=opts[0]}assert(mod(root*root-target,prec)===0n,"root precision");return root}
 const M=125n,rootI=lift(-1n,2,M);
 function eval5(a,m=M){const den=a[0][1]*a[1][1]/gcd(a[0][1],a[1][1]);const h=v5(den),p5=5n**BigInt(h),i=lift(-1n,2,m*p5);const num=mod(a[0][0]*(den/a[0][1])+i*a[1][0]*(den/a[1][1]),m*p5);assert(num%p5===0n,"not locally integral");return Number(mod((num/p5)*inverse(den/p5,m),m))}
 const pi=[R(-1),R(-2)],pibar=[R(-1),R(2)];
 assert(eval5(pi)%5===0&&eval5(pibar)%5!==0,"prime orientation");
 const rows=weights.map(([k,l])=>{
  const K=scale(E[k-1][l+1],rat(1,l+1));
  if(l===0)assert(eq(K,minus(d[k-2])),"holomorphic derivative");
  const phiPi=over(cpow(pi,k),cpow(pibar,l)),phiBar=over(cpow(pibar,k),cpow(pi,l));
  const euler1=plus(one(),scale(phiPi,rat(-1,5)));
  const euler2=plus(one(),minus(over(one(),phiBar)));
  const total=scale(times(times(K,euler1),euler2),R(8n**BigInt(l)));
  const sqrt=lift(10011n,1,M);
  const twist=scale(K,R(sqrt**17n));
  const kv=eval5(K),tv=eval5(total),target=eval5(twist);
  assert(eval5(K,625n)%125===kv&&eval5(total,625n)%125===tv,"higher precision consistency");
  return {k,l,normalizedDerivativeExact:serialize(K),normalizedDerivativeMod125:kv,controlE1KatzValueMod125:tv,target10011LocalTorsionDerivativeMod125:target,derivativeDenominator5Valuations:K.map(r=>v5(r[1])),eulerProductDenominator5Valuations:total.map(r=>v5(r[1]))};
 });
 const primes=[3,47,71];assert(primes.reduce((a,b)=>a*b,1)===10011&&primes.every(p=>p%4===3),"conductor factors");
 const orbit=4*primes.reduce((a,p)=>a*(p*p-1),1);
 const cmOrders=primes.map(p=>{let a=1,b=0,k=0;do{[a,b]=[Number(mod(BigInt(-a+2*b),BigInt(p))),Number(mod(BigInt(-2*a-b),BigInt(p)))];k++;assert(k<=p*p-1,"order")}while(a!==1||b!==0);return {p,order:k}});
 const ngcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};const degree=cmOrders.reduce((a,r)=>a*r.order/ngcd(a,r.order),1);
 return {controlCurve:1,targetCurve:10011,p:5,rootI:Number(rootI),orderFourPoint:{x:"i",y:"1-i"},F1:serialize(F1),independentDerivativeChecks:independent,weights:rows,targetConductor:{primeFactors:primes,norm:8*10011**2,unitResidueClasses:orbit,unitOrbits:orbit/4,componentFrobeniusOrders:cmOrders,untwistedFrobeniusOrderAwayFrom2:degree},actualTargetFullKatzValuesComputed:0,newRankEqualities:0,tests:"PASS"};
}
const result=run();
assert.deepEqual(result,JSON.parse(readFileSync(new URL("theory-stage23-results.json",import.meta.url),"utf8")));
console.log(JSON.stringify(result,null,2));

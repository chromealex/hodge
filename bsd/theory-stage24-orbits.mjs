import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
function run(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const mul=(a,b,p)=>[mod(a[0]*b[0]-a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0],p)];
 const pow=(a,k,p)=>{let r=[1,0];for(;k;k=Math.floor(k/2),a=mul(a,a,p))if(k%2)r=mul(r,a,p);return r};
 const key=a=>a.join(",");
 const pi=[-1,-2],one=[1,0];
 function cycle(a,p){let r=one,out=[];do{out.push(r);r=mul(r,a,p);assert(out.length<=p*p-1,"cycle bound")}while(key(r)!==key(one));return out}
 const cycles=[3,47,71].map(p=>({p,order:cycle(pi,p).length}));assert(cycles.map(r=>r.order).join()==="8,2208,360","orders");
 const g=pow(pi,2208,71),sub=cycle(g,71);assert(sub.length===15,"relative degree");
 const seen=new Set(),reps=[];
 for(let a=0;a<71;a++)for(let b=0;b<71;b++)if(a||b){
  if(seen.has(key([a,b])))continue;const orbit=sub.map(s=>mul([a,b],s,71));
  for(const x of orbit){assert(!seen.has(key(x)),"orbit overlap");seen.add(key(x))}
  reps.push([a,b])
 }
 assert(seen.size===5040&&reps.length===336,"quotient partition");
 function normSign(a,p){const norm=mod(a[0]*a[0]+a[1]*a[1],p);let v=1;for(let j=0;j<(p-1)/2;j++)v=mod(v*norm,p);assert(v===1||v===p-1,"norm character");return v===1?1:-1}
 const repSigns={positive:0,negative:0};
 for(const a of reps){const sign=normSign(a,71);for(const g of sub)assert(normSign(mul(a,g,71),71)===sign,"sign constant on inner trace");repSigns[sign===1?"positive":"negative"]++}
 const rep3=cycle(pi,3);
 const fullPiSign=[3,47,71].reduce((z,p)=>z*normSign(pi,p),1);assert(fullPiSign===1,"global Frobenius twist");
 // All 2208 positions on component 47 are reached exactly once; residual shifts are 15.
 const period47=cycle(pi,47);assert(new Set(period47.map(key)).size===2208,"primitive anchor");
 const relativeDegree=15,baseDegree=2208,totalOrbits=rep3.length*reps.length;
 assert(totalOrbits*relativeDegree*baseDegree===8*2208*5040,"global coverage");
 return {target:10011,cycles,relativeGenerator:g,relativeDegree,baseDegree,fullDegree:relativeDegree*baseDegree,representatives3:rep3,representatives71:reps,representativeSigns71:repSigns,checked71Elements:seen.size,globalFrobeniusSign:fullPiSign,totalTraceSeeds:totalOrbits,coveredUnitOrbits:totalOrbits*relativeDegree*baseDegree,targetArithmeticTraceComputed:false,tests:"PASS"};
}
const result=run();
assert.deepEqual(result,JSON.parse(readFileSync(new URL("theory-stage24-orbits.json",import.meta.url),"utf8")));
console.log(JSON.stringify(result,null,2));

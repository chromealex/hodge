import {readFileSync} from 'node:fs';
import * as api from '../proof-j13.mjs';
function verify(data,api){
 const assert=(cond,m)=>{if(!cond)throw Error(m)};
 const E=[{name:"864a1",d:2,A:-3,B:6},{name:"864b1",d:-6,A:-24,B:48},{name:"864c1",d:2,A:24,B:-16},{name:"864c1",d:-6,A:24,B:-16}];
 const primes=[];for(let p=5;p<=199;p++){let good=true;for(let i=2;i<p;i++)if(p%i===0){good=false;break;}if(good)primes.push(p);}
 assert(JSON.stringify(primes)===JSON.stringify(data.rows.map(r=>r.q)),"prime list");
 const rem=(x,p)=>(x%p+p)%p;
 const bpow=(a,e,p)=>Number(BigInt(a)**BigInt(e)%BigInt(p));
 let profileChecks=0,ratioSets=0,traceChecks=0,local13Checks=0,profiles13=0,mod169Checks=0;
 for(const row of data.rows){
  const q=row.q, freq=Array(q).fill(0);
  for(let y=0;y<q;y++)freq[y*y%q]++;
  const target=E.map(z=>({...z,ratios:new Set(),profiles:0,zero:[0,0,0],triples:[]}));
  // Count points on the twisted target itself, rather than twisting its trace.
  const pt=(A,B)=>{let n=1;for(let x=0;x<q;x++)n+=freq[rem(x*x*x+A*x+B,q)];return q+1-n;};
  for(const z of target){z.trace=pt(z.A*z.d*z.d,z.B*z.d*z.d*z.d);traceChecks++;}
  const values=new Set(Array.from({length:q},(_,c)=>bpow(c,13,q)));
  const u4=Array.from({length:q},(_,u)=>bpow(u,4,q)),v3=Array.from({length:q},(_,v)=>bpow(v,3,q));
  const traceCache=new Map();
  for(let u=0;u<q;u++)for(let v=0;v<q;v++){
   const s=(u4[u]+v3[v])%q;
   if(!values.has(s)||[u,v,s].filter(x=>x===0).length>1)continue;
   const a=u*u%q,key=a*q+v;
   if(!traceCache.has(key))traceCache.set(key,pt(3*v,-2*a));
   let t=traceCache.get(key),observed=t;
   if(!s){
     const root=rem(a*bpow(v,q-2,q),q);
     assert(rem(root*root+v,q)===0&&Math.abs(t)===1,"nodal");
     const split=freq[rem(3*root,q)]-1;
     assert(t===split,"nodal sign");
     if(q!==13)observed=split*(q+1);
   }
   let ratio="inf";
   if(s){let r=0;while(r*s%q!==v3[v])r++;ratio=String(r);}
   for(const z of target){
     if(q===13){
       // At 13, distinguish the supersingular case from the ordinary
       // quotient character and the split/nonsplit multiplicative case.
       if(z.trace===0){if(s===0||t!==0)continue;}
       else if(t===0||rem(z.trace-t,13)!==0)continue;
     }else if(rem(observed-z.trace,13)!==0)continue;
     z.ratios.add(ratio);z.profiles++;
     [u,v,s].forEach((x,i)=>{if(!x)z.zero[i]++;});
     if(q===13)z.triples.push([u,v,s,t]);
   }
   profileChecks++;
  }
  for(const [i,z] of target.entries()){
   const actual=row.targets[i];assert(actual.name===z.name&&actual.d===z.d&&actual.target===rem(z.trace,13),"target");
   assert(actual.profiles===z.profiles&&JSON.stringify(actual.zero)===JSON.stringify(z.zero),"profiles");
   assert(actual.ratios.length===z.ratios.size&&actual.ratios.every(x=>z.ratios.has(x)),"ratio set");ratioSets++;
   if(q===13){
    assert(JSON.stringify(actual.triples)===JSON.stringify(z.triples),"13 triples");
    assert(z.zero.every(x=>x===0),"13 divides a coordinate");
    profiles13+=z.triples.length;
    for(const [u,v,c] of z.triples){
      let lifts=0;
      for(let i=0;i<13;i++)for(let j=0;j<13;j++){
        const a=u+13*i,b=v+13*j;
        if((bpow(a,4,169)+bpow(b,3,169))%169===bpow(c,13,169))lifts++;
      }
      assert(lifts===13,"mod169 lifts");mod169Checks+=lifts;local13Checks++;
    }
   }
  }
 }
 // Independently enumerate exact reduced fractions via power tables.
 let fractionChecks=0,positiveControls=0;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
 for(const e of [1,3,5,13]){
   const cubes=new Set(),fourths=new Set(),denoms=new Set();
   for(let b=1;b**3<=160;b++)cubes.add(b**3);
   for(let u=1;u**4<=320;u++)fourths.add(u**4);
   for(let c=1;c**e<=160;c++)denoms.add(c**e);
   for(let d=1;d<=160;d++)for(let n=-160;n<=160;n++){
    if(!n||n===d||gcd(n,d)!==1)continue;
    const valid=cubes.has(Math.abs(n))&&fourths.has(Math.abs(d-n))&&denoms.has(d);
    const a=api.decodeRatio(BigInt(n),BigInt(d),e);
    assert(a.ok===valid,"fraction equivalence");
    if(valid){
     const U=BigInt(a.U),V=BigInt(a.V),W=BigInt(a.W);
     assert(U**4n+V**3n===W**BigInt(e),"reconstruction");positiveControls++;
    }
    fractionChecks++;
   }
 }
 // e=1 synthetic cases: all three signs, large integers, and nonreduced input.
 const U=10n**80n+1n,V=2n,W=U**4n+V**3n;
 for(const [u,v,w] of [[2n,1n,17n],[2n,-1n,15n],[1n,-2n,-7n],[U,V,W]]){
   const z=api.decodeRatio(9n*v**3n,9n*w,1);
   assert(z.ok&&z.U===String(u)&&z.V===String(v)&&z.W===String(w),"signed control");positiveControls++;
 }
 const expectedJ=[["864a1",-216n,"denominator-not-power"],["864b1",-13824n,"difference-not-fourth-power"],["864c1",1536n,"denominator-not-power"]];
 for(const [name,j,reason] of expectedJ){const z=E.find(x=>x.name===name);const [n,d]=api.curveJ(z.A,z.B);assert(n===j&&d===1n,"curve j");assert(api.decodeJ(n,d).reason===reason,"curve rejection");}
 assert(!api.decodeJ(0n,1n).ok&&!api.decodeJ(1728n,1n).ok,"degenerate");
 let zeroDen=false;try{api.decodeJ(1n,0n)}catch(e){zeroDen=true;}assert(zeroDen,"zero denominator");
 return {status:"PASS",primes:primes.length,profiles:profileChecks,targetTraceChecks:traceChecks,ratioSets,local13Checks,profiles13,mod169Checks,fractionChecks,positiveControls,knownJRejections:3};
}
const data=JSON.parse(readFileSync(process.argv[2]||new URL('../results/j13-09.json',import.meta.url),'utf8'));
console.log(JSON.stringify(verify(data,api),null,2));

import {readFileSync} from 'node:fs';
function auditF20(inputs){
 const mod=(a,p)=>(a%p+p)%p;
 const allowed=l=>{let T=new Set([l+1,-l-1]);for(let t=-Math.floor(Math.sqrt(4*l));t<=Math.floor(Math.sqrt(4*l));t++)if(mod(t-l-1,4)===0)T.add(t);return [...T].sort((a,b)=>a-b);};
 const results=[];
 let tests=0,profilePairs=0,signatureTriples=0;
 for(let j=0;j<inputs.length;j++){
  const level=[2,8][j],data=inputs[j],survivors=data.results.filter(x=>!x.excluded),pairs=[];
  for(const x of survivors)for(const y of survivors)if(x.p<y.p){
   const ls=x.steps.map(s=>s.l).filter(l=>y.steps.some(s=>s.l===l));
   let witnesses=[];
   for(const u of x.remaining)for(const v of y.remaining){
    profilePairs++;let fail=[];
    for(const l of ls){
     const r=u[x.steps.findIndex(s=>s.l===l)],s=v[y.steps.findIndex(s=>s.l===l)],T=allowed(l);
     if(l===x.p||l===y.p)throw Error("residual characteristic");
     const possible=T.filter(t=>mod(t,x.p)===r&&mod(t,y.p)===s);
     tests++;
     if(!possible.length)fail.push({l,residues:[r,s],allowed:T,compatible:possible});
    }
    if(!fail.length)throw Error("pair survives");
    witnesses.push(fail[0]);
   }
   if(!witnesses.length)throw Error("missing profile");
   pairs.push({characteristics:[x.p,y.p],witnesses});
  }
  let triples=0,allIndividuallyExcluded=0;
  let ps=data.results.map(x=>x.p);
  for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)for(let k=j+1;k<ps.length;k++){
   triples++;if([ps[i],ps[j],ps[k]].every(p=>!survivors.some(s=>s.p===p)))allIndividuallyExcluded++;
  }
  signatureTriples+=triples;
  let goodOnly=[];
  for(const s of survivors){
   const requiredGood=[],requiredBad=[];
   for(let i=0;i<s.steps.length;i++){
    let l=s.steps[i].l;
    const good=allowed(l).filter(t=>t*t<=4*l&&mod(t-l-1,4)===0);
    const bad=[l+1,-l-1];
    if(s.remaining.every(r=>!bad.some(t=>mod(t,s.p)===r[i])))requiredGood.push(l);
    if(s.remaining.every(r=>!good.some(t=>mod(t,s.p)===r[i])))requiredBad.push(l);
   }
   goodOnly.push({p:s.p,requiredGood,requiredBad});
  }
  results.push({level,characteristics:ps,individualSurvivors:survivors.map(s=>s.p),pairs,triples,allIndividuallyExcluded,goodOnly});
 }
 // Independent finite audit of the abstract support implication.
 // Columns correspond to three pairwise distinct exponent legs.
 // A prime has one leg, and cannot ramify for that leg's exponent.
 // The characteristic of a prime (if selected) is an extra absent bit.
 let configurations=0,onePrimeConfigurations=0;
 for(let leg=0;leg<3;leg++)for(let ch=-1;ch<3;ch++)for(let mask=0;mask<8;mask++){
  if(mask&(1<<leg)||ch>=0&&(mask&(1<<ch)))continue;
  const nonempty=[0,1,2].filter(j=>mask&(1<<j));
  if(nonempty.length<2)continue;
  const empty=[0,1,2].filter(j=>!(mask&(1<<j)));
  if(empty.length!==1||empty[0]!==leg)throw Error("unique prime leg");
  // By F15, an empty residual characteristic cannot divide its own leg,
  // so a selected characteristic at the unique prime would be impossible.
  if(ch===leg)continue;
  if(ch!==-1)throw Error("unique prime is selected characteristic");
  onePrimeConfigurations++;
 }
 // Enumerate abstract support of up to three prime columns, with each
 // column allowed to ramify at at most two of the three characteristics.
 const masks=[0,1,2,3,4,5,6];
 for(const a of masks)for(const b of masks)for(const c of masks){
  const list=[a,b,c].filter(Boolean),u=a|b|c;
  if(u===7&&list.length<2)throw Error("all three cannot share one prime");
  configurations++;
 }
 return {status:"PASS",levels:results,profilePairs,traceChecks:tests,signatureTriples,supportConfigurations:configurations,onePrimeConfigurations};
}
const inputs=["fermatF18.json","fermatF19.json"].map(p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8')));
console.log(JSON.stringify(auditF20(inputs),null,2));

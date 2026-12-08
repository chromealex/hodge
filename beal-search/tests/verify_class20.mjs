import {readFileSync} from 'node:fs';
function verify(log,units,sieve){
 const require=(ok,msg)=>{if(!ok)throw Error(msg)};
 const targets=["864a1","864b1","864c1"],models=[];
 const l=log.trim().split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 require(l.length===30,"log length");
 for(let i=0;i<3;i++){
  const t=targets[i],a=l.slice(10*i,10*i+10);
  require(a[0]==="START COMPUTATION"&&a[1]==="TARGET "+t&&a[5]==="START_QUOTIENT_CERTIFICATION"&&a[6]==="CLASS_GROUP_QUOTIENT_CERTIFIED 1"&&a[7]==="CL7_TRIVIAL_UNCONDITIONAL 1"&&a[8]==="END_TARGET "+t&&a[9]==="FINISHED COMPUTATION","missing markers");
  require(/^PROVISIONAL_CLASS_NUMBER [1-9][0-9]*$/.test(a[2])&&a[3].startsWith("PROVISIONAL_CLASS_CYCLIC_INVARIANTS ")&&a[4]==="PROVISIONAL_CL7_SIZE 1","provisional markers");
  const h=BigInt(a[2].split(" ")[1]),cyc=JSON.parse(a[3].slice("PROVISIONAL_CLASS_CYCLIC_INVARIANTS ".length));
  require(Array.isArray(cyc)&&cyc.every(x=>Number.isSafeInteger(x)&&x>=2),"cyclic invariants");
  require(cyc.reduce((s,x)=>s*BigInt(x),1n)===h&&h%7n!==0n,"class-group order");
  require(units.models[i].name===t&&sieve.models[i].name===t,"model names");
  const hits=Object.values(sieve.models[i].branches).flatMap(b=>b.hits);
  const c=hits.map(h=>h.coefficients);
  require(c.length===(i===0?7:1)&&c.every(v=>v.length===7&&v.slice(i===0?1:0).every(x=>x===0)),"unit class support");
  require(new Set(c.map(v=>v[0])).size===c.length,"unit classes unique");
  if(i===2)require(sieve.models[i].branches.singular.hits.length===0,"singular branch");
  models.push({name:t,provisionalClassNumber:String(h),provisionalCyclicInvariants:cyc,quotientCertificateReported:true,classNumberDivides:String(h),cl7Trivial:true,unitClasses:c.length});
 }
 const A=units.models[0];
 require(JSON.stringify(A.units[0].terms)===JSON.stringify([[2,"1"],[4,"-28"],[5,"14"]]),"unit formula");
 require(A.elements[2].c[0]===13&&A.elements[2].c.slice(1).every(x=>x===0),"rational factor");
 // epsilon_1 = 13*(element_5/element_4^2)^14, exactly.
 const bad=[log.replace("CLASS_GROUP_QUOTIENT_CERTIFIED 1","CLASS_GROUP_QUOTIENT_CERTIFIED 0"),log.replace("PROVISIONAL_CLASS_NUMBER 2","PROVISIONAL_CLASS_NUMBER 7"),log.replace("CL7_TRIVIAL_UNCONDITIONAL 1\n","")];
 return {status:"PASS_LOG_CONSISTENCY",scope:"User-supplied successful PARI/GP logs; GP computations not rerun here",models,unitFormula:"epsilon_1=13*(element_5/element_4^2)^14",unitClassesTotal:models.reduce((s,x)=>s+x.unitClasses,0)};
}
const read=p=>JSON.parse(readFileSync(new URL('../results/'+p,import.meta.url),'utf8'));
const log=readFileSync(new URL('../results/class20-mac.log',import.meta.url),'utf8');
const units=read('units19-certificate.json'),sieve=read('unit-sieve19.json');
const result=verify(log,units,sieve);let rejected=0;
for(const x of [log.replace('CLASS_GROUP_QUOTIENT_CERTIFIED 1','CLASS_GROUP_QUOTIENT_CERTIFIED 0'),log.replace('PROVISIONAL_CLASS_NUMBER 2','PROVISIONAL_CLASS_NUMBER 7'),log.replace('CL7_TRIVIAL_UNCONDITIONAL 1\n','')]){try{verify(x,units,sieve)}catch{rejected++}}
if(rejected!==3)throw Error('negative controls');result.negativeControls=rejected;
console.log(JSON.stringify(result,null,2));

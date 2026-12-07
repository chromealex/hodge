import { Q, add, sub, mul, div, cmp, min, max, expUpper, serialize } from "./two-plaquettes.mjs";
import { cover, floorNonnegative, improvedIncidence, inverseOnes, rowBudget, certificate, verify } from "./overlap.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000000n/a[1])/1e12;
 t("cover exact 14-fold multiplicity and two shared incidences",()=>[[4,4,4],[4,5,6],[5,4,4]].every(s=>{const c=cover(s);return c.verified&&c.blocks===6*c.sites&&c.links===3*c.sites&&c.sharedMin===2&&c.sharedMax===2&&c.outerMin===12&&c.outerMax===12}));
 t("old threshold gives exactly unit cover row",()=>{const r=rowBudget(Q(1n,14n),Q(1n));return [r.sharedBlockRow,r.outerBlockRow,r.averagedCoverRow].every(a=>eq(a,Q(1n)))});
 t("inverse residual exact",()=>[Q(1n,100n),Q(1n,14n),Q(1n,5n)].every(x=>{const u=inverseOnes(x);return eq(sub(u.shared,mul(mul(Q(6n),x),u.outer)),Q(1n))&&eq(sub(u.outer,mul(x,add(u.shared,mul(Q(2n),u.outer)))),Q(1n))}));
 t("weighted rows agree with block boundary equations",()=>{const x=Q(1n,20n),r=Q(1n,4n),z=rowBudget(x,r),s=add(r,div(Q(1n),r));return eq(sub(z.sharedBlockRow,mul(mul(Q(6n),x),z.outerBlockRow)),mul(x,add(Q(6n),s)))&&eq(sub(z.outerBlockRow,mul(x,add(z.sharedBlockRow,mul(Q(2n),z.outerBlockRow)))),mul(x,add(Q(9n),s)))&&eq(z.averagedCoverRow,div(add(mul(Q(2n),z.sharedBlockRow),mul(Q(12n),z.outerBlockRow)),Q(14n)))});
 t("overlap cannot move old threshold with same local majorant",()=>[Q(7n,100n),Q(1n,14n),Q(3n,40n)].every(x=>{const r=rowBudget(x,Q(1n));return cmp(r.singleSiteTiltedRow,Q(1n))===cmp(r.averagedCoverRow,Q(1n))}));
 t("Haar density lower bound samples",()=>[.01,.1,.15,.5,1].every(b=>{const a=improvedIncidence(BigInt(Math.round(b*100)),100n);return num(a.densityLower)<=Math.exp(-6*b-4.5*b*b)+1e-12&&cmp(a.incidenceUpper,mul(a.beta,Q(1n,2n)))<0}));
 t("Taylor unavailable honest fallback",()=>{const a=improvedIncidence(10n,1n,2,48);return !a.usedTaylor&&eq(a.densityLower,Q(0n))&&eq(a.incidenceUpper,Q(5n))});
 t("new global range beta .15",()=>{const c=certificate(3n,20n);return c.globalGapCertified&&verify(3n,20n,c)&&num(c.ratioUpper)<.72});
 t("near endpoint beta .1511",()=>certificate(1511n,10000n).globalGapCertified);
 t("outside endpoint beta .1512",()=>{const c=certificate(189n,1250n);return !c.globalGapCertified&&!c.criterion&&verify(189n,1250n,c)});
 t("strict old threshold surpassed",()=>{const c=certificate(1n,7n);return c.globalGapCertified&&num(c.ratioUpper)<.41});
 t("exact grid and tilted row witnesses at several precisions",()=>[8,16,32,64,128].every(bits=>{const c=certificate(3n,20n,24,bits);return c.globalGapCertified&&verify(3n,20n,c)&&cmp(c.weightedRows.averagedCoverRow,Q(1n))<0}));
 t("tampered continuum assertion refused",()=>{const c=certificate(3n,20n);c.continuumCertified=true;return !verify(3n,20n,c)});
 t("tampered comparison row refused",()=>{const c=certificate(3n,20n);c.weightedRows.averagedCoverRow=Q(0n);return !verify(3n,20n,c)});
 t("invalid inputs and geometry budgets",()=>[()=>certificate(0n,1n),()=>certificate(1n,0n),()=>certificate(1n,10n,129),()=>rowBudget(Q(1n,20n),Q(0n)),()=>cover([3,4,4]),()=>cover([100,100,100])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

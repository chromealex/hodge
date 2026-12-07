import {base,character,jet,centerCheck,sameReduction} from "./cyclotomic-jet.mjs";
import {witness} from "./kato-localization.mjs";

function schedule(n,C,previous){
 const completed=new Set(previous.map(j=>`${j.p}/${j.depth}`));
 const options=[];
 for(const p of [5,13,17,29,37])if(n%p!==0)for(const depth of [2,3,4]){
   const den=p**depth,work=C.residues.length*(den-den/p)/2;
   if(den<=100000&&work<=3000000&&!completed.has(`${p}/${depth}`))options.push({p,depth,work});
 }
 return options.sort((a,b)=>a.work-b.work||a.p-b.p||a.depth-b.depth);
}

function certify(B,r,old){
 const C=character(r.n),center=centerCheck(B,C);
 if(center!==0)throw Error("central nonzero candidate "+r.n);
 const trials=old?old.jets.slice():[];
 let selected=trials.find(j=>j.coefficients[2]!==0)||null;
 let work=0;
 for(const j of trials)if(j.coefficients[0]||j.coefficients[1])throw Error("lower coefficients "+r.n);
 if(!selected){
  for(const opt of schedule(r.n,C,trials)){
   if(work+opt.work>8000000)break;
   const j=jet(B,C,opt.p,opt.depth);work+=opt.work;
   for(const a of trials)if(a.p===j.p){
     if(a.depth<j.depth)sameReduction(a,j);else if(a.depth>j.depth)sameReduction(j,a);else throw Error("duplicate level");
   }
   if(j.coefficients[0]||j.coefficients[1])throw Error("contradiction to p-converse "+r.n);
   trials.push(j);
   if(j.coefficients[2]){selected=j;break}
  }
 }
 const localization=selected&&r.rank>0?witness(r.n,r.points,selected.p):null;
 if(localization&&localization.p!==selected.p)throw Error("localization mismatch");
 const corank=selected?2:null;
 return {n:r.n,rankLower:r.rank,trials,selected: selected?{p:selected.p,depth:selected.depth,modulus:selected.modulus,secondCoefficient:selected.coefficients[2]}:null,selmerCorank:corank,localization,katoNonvanishingByTheorem:Boolean(selected&&r.rank>0),finiteOddPrimaryShaByTheorem:Boolean(selected&&r.rank===2),shaOriginUnresolved:Boolean(selected&&r.rank===1)};
}

function summarize(rows){
 const s={candidates:rows.length,certifiedOddPrimeSelmerCorankTwo:0,knownRankTwoFiniteAtPrime:0,onePointKatoNonvanishing:0,noPointKnownCorankTwo:0,unresolved:[],ordinaryPrimeDistribution:{},depthDistribution:{},actualKatoClassesComputed:0,newRankTwoProofs:0};
 for(const r of rows){
   if(!r.selected){s.unresolved.push(r.n);continue}
   s.certifiedOddPrimeSelmerCorankTwo++;
   if(r.rankLower===2)s.knownRankTwoFiniteAtPrime++;else if(r.rankLower===1)s.onePointKatoNonvanishing++;else s.noPointKnownCorankTwo++;
   const p=r.selected.p,k=r.selected.depth;s.ordinaryPrimeDistribution[p]=(s.ordinaryPrimeDistribution[p]||0)+1;s.depthDistribution[k]=(s.depthDistribution[k]||0)+1;
 }
 return s
}

function run(s20,s23,minN,maxN){
 if(!Number.isInteger(minN)||!Number.isInteger(maxN)||minN<1||maxN<minN||maxN>10000)throw Error("bounds");
 const B=base(),old=new Map(s23.rows.filter(r=>r.center===0).map(r=>[r.n,r]));
 const rows=s20.rows.filter(r=>r.n>=minN&&r.n<=maxN).map(r=>certify(B,r,old.get(r.n)));
 return {range:[minN,maxN],summary:summarize(rows),rows};
}

export {run,summarize};

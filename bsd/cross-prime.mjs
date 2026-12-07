import {base,character,jet,centerCheck,sameReduction} from "./cyclotomic-jet.mjs";
import {witness} from "./kato-localization.mjs";
import {certificate} from "./bsd.mjs";

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}

function inv(a,m){let x=1,y=0,r=(a%m+m)%m,s=m;while(s){const q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}if(r!==1)throw Error("nonunit");return (x%m+m)%m}

function crt(a,m,b,n){if(gcd(m,n)!==1)throw Error("not coprime");let x=a+m*(((b-a)*inv(m,n)%n+n)%n);x=(x%(m*n)+m*n)%(m*n);if(x%m!==a||x%n!==b)throw Error("CRT");return x}

function options(C,first){
 const out=[];
 for(const p of [5,13,17,29,37])if(p!==first&&C.n%p)for(const k of [2,3,4]){
   const den=p**k,work=C.residues.length*(den-den/p)/2;
   if(den<=100000&&work<=3000000)out.push({p,k,work})
 }
 return out.sort((a,b)=>a.work-b.work||a.p-b.p||a.k-b.k)
}

function run(s24,s25,s26){
 const B=base(),old=new Map(s24.batches.flatMap(b=>b.rows).map(r=>[r.n,r])),prior=new Map(s26.rows.map(r=>[r.n,r]));
 const targets=s25.rows.filter(r=>r.rank<2),rows=[];
 if(targets.length!==88||targets.filter(r=>r.rank===1).length!==77)throw Error("target mismatch");
 for(const r of targets){
   const o=old.get(r.n),a=prior.get(r.n),c=certificate(r.n,r.points);
   if(!o?.selected||o.selmerCorank!==2||a?.rankLower!==r.rank||a.analyticRank!==2||c.lower!==r.rank||c.upper!==2)throw Error("input mismatch "+r.n);
   const C=character(r.n);if(centerCheck(B,C)!==0)throw Error("central nonzero");
   const p=o.selected.p,trials=[];let selected=null,work=0;
   // Independently replay the first selected coefficient, then find a distinct prime.
   const first=jet(B,C,p,o.selected.depth);
   if(first.modulus!==o.selected.modulus||first.coefficients[2]!==o.selected.secondCoefficient||first.coefficients[0]||first.coefficients[1])throw Error("first jet mismatch");
   for(const t of options(C,p)){
     if(work+t.work>8000000)break;
     work+=t.work;const j=jet(B,C,t.p,t.k);
     if(j.coefficients[0]||j.coefficients[1])throw Error("lower coefficient contradiction "+r.n);
     for(const z of trials)if(z.p===j.p){if(z.depth<j.depth)sameReduction(z,j);else sameReduction(j,z)}
     trials.push(j);
     if(j.coefficients[2]){selected=j;break}
   }
   let localization=null;
   if(selected&&r.rank===1){
     const x=witness(r.n,r.points,p),y=witness(r.n,r.points,selected.p);
     const m=p**3,n=selected.p**3;
     const u=x.normalizedLogModP3[0],v=y.normalizedLogModP3[0];
     if(u%p===0||v%selected.p===0)throw Error("nonunit log after normalization");
     // One integral multiple of the known point can realize arbitrary normalized
     // residue pairs. Illustrate using the target (1,-1) in the two local lattices.
     const k=crt(inv(u,m),m,(n-inv(v,n))%n,n);
     if(k*u%m!==1||k*v%n!==n-1)throw Error("CRT localization");
     localization={first:x,second:y,example:{multiple:k,moduli:[m,n],normalizedResidues:[1,n-1]}};
   }
   rows.push({n:r.n,rankLower:r.rank,first,trials,selected,localization});
 }
 return {summary:{targets:rows.length,twoDistinctOrdinaryCorankTwo:rows.filter(r=>r.selected).length,onePointAtTwoPrimes:rows.filter(r=>r.localization).length,noPointAtTwoPrimes:rows.filter(r=>r.rankLower===0&&r.selected).length,unresolved:rows.filter(r=>!r.selected).map(r=>r.n),newRankTwoProofs:0,actualKatoClassesComputed:0},rows}
}

export {run,crt};

import {writeFileSync} from 'node:fs';
function audit(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const p=13,mod=a=>(a%p+p)%p;
 const inv=a=>{for(let x=1;x<p;x++)if(mod(x*a)===1)return x;throw Error("inverse")};
 const canon=a=>{a=a.map(mod);const first=a.find(x=>x);return first>6?a.map(x=>mod(-x)):a};
 const key=a=>canon(a).join(",");
 const matrices=new Map();
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++)if(mod(a*d-b*c)===1){const m=canon([a,b,c,d]);matrices.set(key(m),m)}
 const G=[...matrices.values()];assert(G.length===1092,"PSL order");
 const lines=Array.from({length:p},(_,i)=>[i,1]).concat([[1,0]]);
 const cusps=new Map();
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(a||b){const v=canon([a,b]);cusps.set(key(v),v)}
 const C=[...cusps.values()];assert(C.length===84,"cusps");
 const act=(m,[a,b])=>[mod(m[0]*a+m[1]*b),mod(m[2]*a+m[3]*b)];
 const lineIndex=([a,b])=>b===0?13:mod(a*inv(b));
 const cuspAct=(m,v)=>key(act(m,v));
 const perms=G.map(m=>lines.map(v=>lineIndex(act(m,v))));
 assert(new Set(perms.map(String)).size===G.length,"faithful action");
 const pairOrbits=new Set(perms.map(s=>s[0]+","+s[13]));assert(pairOrbits.size===14*13,"two transitive");
 const H=G.filter(m=>lineIndex(act(m,lines[0]))===0&&lineIndex(act(m,lines[13]))===13);
 assert(H.length===6,"split Cartan");
 const cuspSets=lines.map((_,i)=>C.filter(v=>lineIndex(v)===i));
 assert(cuspSets.every(c=>c.length===6),"partition");
 const stabilizers=C.map(v=>G.filter(m=>cuspAct(m,v)===key(v)));
 assert(stabilizers.every(s=>s.length===13),"cusp stabilizer");
 const cuspInertiaChecks=stabilizers.reduce((s,gs,i)=>s+gs.filter(m=>key(m)!=="1,0,0,1").map(m=>{const fixed=lines.map((v,j)=>lineIndex(act(m,v))===j?j:-1).filter(j=>j!==-1);assert(fixed.length===1&&fixed[0]===lineIndex(C[i]),"inertia line");return 1}).length,0);
 for(const i of [0,13]){const v=cuspSets[i][0];assert(new Set(H.map(m=>cuspAct(m,v))).size===6,"split Cartan cusp orbit")}
 function cycles(m){const a=lines.map(v=>lineIndex(act(m,v))),seen=new Set(),sizes=[];for(let i=0;i<a.length;i++){if(seen.has(i))continue;let j=i,k=0;while(!seen.has(j)){seen.add(j);k++;j=a[j]}assert(j===i,"cycle");sizes.push(k)}return sizes.sort((a,b)=>a-b)}
 const S=[0,-1,1,0],ST=[0,-1,1,1],T=[1,1,0,1];
 const branchCycles=[S,ST,T].map(cycles);
 assert(JSON.stringify(branchCycles)==="[[1,1,2,2,2,2,2,2],[1,1,3,3,3,3],[1,13]]","branch cycles");
 const genus=1+G.length*(1-1/2-1/3-1/13)/2;
 assert(Math.round(genus)===50,"genus"); // exact integer check below
 const chi2=G.length-G.length/2-G.length/3-G.length/13;assert(chi2===98,"RH");
 // The 13-cycle action on F7 augmentation: Phi_13 is irreducible
 // because the order of 7 mod 13 is 12.
 const powers=[];let z=1;do{z=mod(z*7);powers.push(z)}while(z!==1);
 assert(powers.length===12,"ord13(7)");
 const aug=Array.from({length:13},(_,i)=>Array.from({length:14},(_,j)=>j===i?1:j===13?6:0));
 const mod7=a=>(a%7+7)%7;
 function rank(A){A=A.map(r=>r.map(mod7));let k=0;for(let j=0;j<A[0].length&&k<A.length;j++){let i=A.findIndex((r,i)=>i>=k&&r[j]!==0);if(i<0)continue;[A[k],A[i]]=[A[i],A[k]];let u=1;while(mod7(u*A[k][j])!==1)u++;A[k]=A[k].map(a=>mod7(a*u));for(let i=0;i<A.length;i++)if(i!==k){const c=A[i][j];A[i]=A[i].map((x,j)=>mod7(x-c*A[k][j]))}k++}return k}
 const perm=lines.map(v=>lineIndex(act(T,v)));
 const shift=a=>{let b=Array(14).fill(0);for(let i=0;i<14;i++)b[perm[i]]=a[i];return b};
 const image=aug.map(a=>shift(a).map((b,i)=>mod7(b-a[i])));
 assert(rank(aug)===13&&rank(image)===12,"augmentation ranks");
 // Divisor of g_i=u_i-1: +13 on the six cusps of its line, -1 elsewhere.
 const divisors=lines.map((_,i)=>C.map(v=>lineIndex(v)===i?13:-1));
 let divisorChecks=0;
 for(let i=0;i<14;i++){assert(divisors[i].reduce((s,x)=>s+x,0)===0,"degree");for(let j=i+1;j<14;j++){const d=divisors[i].map((x,k)=>x-divisors[j][k]);assert(d.every((x,k)=>x===14*((lineIndex(C[k])===i?1:0)-(lineIndex(C[k])===j?1:0))),"cusp divisor");divisorChecks++}}
 assert(C.every((_,j)=>divisors.reduce((s,d)=>s+d[j],0)===0),"product divisor");
 // X0(169) genus via its index, elliptic fixed points and cusps.
 const N=169,idx=N+13,ell2=2,ell3=2,cusps0=14;
 const genus0numerator=12+idx-3*ell2-4*ell3-6*cusps0;
 assert(genus0numerator===96,"pair quotient genus");
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const etaOrders=[1,13,169].map(d=>{const num=-N+gcd(d,N)**2,den=24*gcd(d*d,N);assert(num%den===0,"eta cusp order");return {denominator:d,order:num/den}});
 assert(JSON.stringify(etaOrders.map(x=>x.order))==="[-7,0,7]"&&(N-1)%24===0,"eta checks");
 const degree=7n**12n,g=1n+49n*degree;
 const orderedComponents=Array.from({length:14},(_,i)=>BigInt(i+1)).reduce((s,x)=>s*x,1n)/1092n;
 const fiber=2n*14n**12n,componentsPerOrdering=fiber/degree;
 assert(fiber%degree===0n&&componentsPerOrdering===8192n,"component count");
 return {status:"PASS_EXACT_FINITE_CHECKS",PSLorder:G.length,lines:lines.length,cusps:C.length,cuspsPerLine:6,orderedPairOrbit:pairOrbits.size,splitCartanOrder:H.length,cuspInertiaChecks,branchCycles,genusX13:50,genusX0169:genus0numerator/12,augmentationRank:rank(aug),augmentationNontrivialRank:rank(image),order7Modulo13:powers.length,powers7Modulo13:powers,divisorChecks,etaOrders,kummer7Rank:12,geometricCoverDegree:String(degree),geometricCoverGenus:String(g),orderedRootComponents:String(orderedComponents),genericFiberBothSigns:String(fiber),geometricComponentsPerOrderedRootComponent:String(componentsPerOrdering),scope:"Finite group, divisor-pattern and arithmetic checks; geometric rank uses the proof in PROOF-21 and the Newman-Ligozat eta-quotient formulas, not a computed rational point classification"};
}
const out=JSON.stringify(audit(),null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);

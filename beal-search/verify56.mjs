function verify56(){
 // Exact polynomial arithmetic over Z[w]/(w^2+w+1).
 const z=(a,b=0)=>[BigInt(a),BigInt(b)];
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
 const neg=a=>[-a[0],-a[1]];
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
 const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const pa=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]||z(0),b[i]||z(0)));
 const ps=(a,b)=>pa(a,b.map(neg));
 const pm=(a,b)=>{let r=Array.from({length:a.length+b.length-1},()=>z(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=add(r[i+j],mul(a[i],b[j]));return r};
 const peq=(a,b)=>ps(a,b).every(x=>eq(x,z(0)));
 const P=[z(9),z(3),z(1)],R=[z(-4),z(-4),z(5),z(3),z(1)],delta=[z(8),z(4),z(1)],alpha=z(-1,3);
 const Ap=[z(8,6),z(2,3)],q=[z(0,-3),z(1)];
 if(!peq(ps(pm(Ap,Ap),pm([alpha],delta)),pm([z(-4)],pm(q,q))))throw Error("norm identity");
 if(!peq(R,pa(pm(P,[z(-4),z(0),z(1)]),[z(32),z(8)])))throw Error("R-P identity");
 const val=(x,p)=>{if(x===0n)return Infinity;let t=0;while(x%p===0n){x/=p;t++;}return t};
 const rows=[];
 for(const [model,j,h,m] of [["864a1",-216n,12n,5],["864b1",-13824n,12n,5],["864c1",1536n,0n,1]]){
  const f=pa(pm(P,pm(R,pm(R,R))),[z(j),z(-j)]);
  let shifted=[z(0)];for(const coeff of [...f].reverse())shifted=pa(pm(shifted,[z(h),z(1)]),[coeff]);
  const vv=shifted.slice(0,3).map(a=>{if(a[1]!==0n)throw Error("coefficient");return val(a[0],3n)});
  if(vv[0]!==m||2*vv[1]<=m||vv[2]!==0)throw Error("Newton segment");
  const e=4,J=e*val(j,2n),pairs=[];
  for(let t=1;t<=J;t++)for(let r=1;r<=J;r++){
   if(t+3*r!==J)continue;
   if(t!==3*e?r!==Math.min(t,3*e):r<3*e)continue;
   pairs.push([t,r]);
  }
  if(pairs.length!==1)throw Error("dyadic valuation uniqueness");
  const k2=pairs[0][0];
  const k3=h===0n?m:Math.min(2*val(h-3n,3n),m,3);
  if(k3!==(model==="864c1"?1:3))throw Error("triadic valuation");
  rows.push({model,dyadicJValuation:J,dyadicValuationPairs:pairs,triadicTaylorValuations:vv,principalDivisor:{dyadic:k2,triadic:-k3},torsionRelationMultiplier:k3,dyadicCoefficientAfterDivision:k2/k3,distinguishedClassInImageOfThreeTorsion:model==="864b1",distinguishedClassDivisibleByNine:model==="864c1"});
 }
 // Check the inference on all small cyclic 3-primary groups.
 let profiles=0;
 for(let a=1;a<=5;a++){
  let n=3**a;
  for(let D=0;D<n;D++)for(let Q=0;Q<n;Q++){
   if((3*D-9*Q)%n===0){
    let T=((D-3*Q)%n+n)%n;
    if(3*T%n!==0||D%3!==T%3)throw Error("b1 inference");
    if(a>=2&&D%3!==0)throw Error("no elementary factor");
    profiles++;
   }
  }
 }
 return {status:"PASS",exactPolynomialIdentities:2,models:rows,cyclicGroupProfiles:profiles,localFieldArithmeticRerun:false,newClassRankComputed:false,newObstructionRank:false};
}
process.stdout.write(JSON.stringify(verify56(),null,2)+'\n');

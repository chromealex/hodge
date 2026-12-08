// Combinatorial replay of the finite Kummer-group density theorem; no prime-density sampling.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const frac=(a,b)=>{let g=gcd(a,b);return `${a/g}/${b/g}`};
 return {status:"PASS",fixtures:[[34,5],[210,13]].map(([D,p])=>{
  let ranks=[0,0,0];
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
   const r=(a*d-b*c)%p!==0?2:(a||b||c||d)?1:0;ranks[r]++;
  }
  ok(ranks[0]===1&&ranks[1]===(p*p-1)**2/(p-1)&&ranks[2]===(p*p-1)*(p*p-p),"matrix counts");
  let torus=[0,0,0];for(let a=1;a<p;a++)for(let b=1;b<p;b++)torus[Number(a===1)+Number(b===1)]++;
  ok(torus[0]===(p-2)**2&&torus[1]===2*(p-2)&&torus[2]===1,"torus counts");
  let all=[torus[0]*p**4+torus[1]*p*p+1,torus[1]*(p**4-p*p)+ranks[1],ranks[2]],den=(p-1)**2*p**4;
  ok(all.reduce((a,b)=>a+b,0)===den,"total counts");
  ok(all[2]*p**3===(p+1)*den,"density identity");
  return {D,p,matrices:p**4,rankCounts:ranks,conditionalOnFullTorsion:ranks.map(a=>frac(a,p**4)),splitPrimeRanks:all.map(a=>frac(a,den)),allRationalPrimeRankTwo:frac(all[2],2*den),kummerDegree:p**4,degreeOverK:den};
 })};
}
console.log(JSON.stringify(verify(),null,2));

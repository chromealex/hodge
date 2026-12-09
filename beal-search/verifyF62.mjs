function auditF62(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 function binom(n,k){if(n<k||k<0)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-k+i)/BigInt(i);return a}
 function ceilLog2Ratio(a,b){let j=0;while(b<a){b*=2n;j++}return j}
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
 let degreeCounts=0,cutoffChecks=0,tailChecks=0,subsetChecks=0,proxyChecks=0,heightChecks=0;
 for(let m=2;m<=20;m++)for(let q of [2,3,5,11]){
   let D=(m+1)*q,N=binom(D+m-1,m),N0=0n;
   for(let r=0;r*q<D;r++)N0+=binom(D-r*q+m-1,m);
   check(N0>=N,"full degree rows");
   let gcounts=[],sum=0n,gaps=0n;
   for(let g=1;g<=D;g++){let c=binom(D-g+m-1,m-1);gcounts.push(c);sum+=c;gaps+=BigInt(g)*c;degreeCounts++}
   check(sum===N&&(gaps*BigInt(m+1)===N*BigInt(D+m)),"all counts and mean");
   let n=0n,G=0n;
   for(let g=D;g>=1;g--){
     n+=gcounts[g-1];G+=BigInt(g)*gcounts[g-1];let B=D-g+1;
     check(n===binom(B+m-1,m),"cutoff count");
     check(G*BigInt(m+1)===n*BigInt(D*(m+1)-m*(B-1)),"cutoff gap");
     cutoffChecks++;
     // Exact ratio of tail counts; each product factor is <= 1-(g-1)/(D+m-1).
     check(n*BigInt(D+m-1)**BigInt(m)<=N*BigInt(D+m-g)**BigInt(m),"tail rational bound");
     tailChecks++;
   }
   // Any subset of size n has total gap at most the n largest gaps.
   let sizes=new Set([1n,2n,3n,N/1000n,N/100n,N/10n,N/2n,N-1n,N].filter(x=>x>=1n&&x<=N));
   for(let n of sizes){
     let left=n,S=0n;
     for(let g=D;g>=1&&left;g--){let take=left<gcounts[g-1]?left:gcounts[g-1];S+=BigInt(g)*take;left-=take}
     check(left===0n,"top subset");
     let log=ceilLog2Ratio(N,n);
     check(S<=3n*BigInt(q)*n*BigInt(1+log),"subset mean bound");
     subsetChecks++;
     for(let W of [3n,10n,100n,1000n,1000000n]){
       let h=BigInt(q)*W;
       let num=n*h+BigInt(D)*(N0+n);
       check(num*3n*BigInt(1+ceilLog2Ratio(W,1n))>=W*S,"proxy lower");
       proxyChecks++;
     }
   }
 }
 // Exact primitive coordinates for monomials at two adjacent x values and other columns.
 const rat=(a,b)=>{let g=gcd(a,b);a/=g;b/=g;return b<0n?[-a,-b]:[a,b]};
 const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]);
 const rp=(x,n)=>{let a=[1n,1n];if(n<0){x=[x[1],x[0]];n=-n}for(let i=0;i<n;i++)a=mul(a,x);return a};
 for(let a=1n;a<=20n;a++)for(let b=a+1n;b<=25n;b++)if(gcd(a,b)===1n){
  let z=[-a,b],w=[3n,7n],points=[[-2,1],[-1,1],[0,2],[3,0]];
  let vals=points.map(([x,y])=>mul(rp(z,x),rp(w,y)));
  let L=vals.reduce((s,v)=>s*v[1]/gcd(s,v[1]),1n),coords=vals.map(v=>v[0]*(L/v[1])),G=coords.reduce((s,v)=>gcd(s,v),0n);
  coords=coords.map(c=>c/G);check(coords.reduce((s,c)=>gcd(s,c),0n)===1n,"primitive");
  check(coords[1]*b===-a*coords[0],"adjacent ratio");
  let max=coords.reduce((s,c)=>{if(c<0n)c=-c;return c>s?c:s},0n);
  check(max>=b,"height floor");heightChecks++;
 }
 return {status:"PASS",degreeCounts,cutoffChecks,tailChecks,subsetChecks,proxyChecks,heightChecks,scope:"Exact combinatorial and projective-height regression tests; not an analytic proof of Pasten's theorem or Beal"};
}
console.log(JSON.stringify(auditF62(),null,2));

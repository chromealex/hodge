function verifyGlobal02(){
 const as=(b,m)=>{if(!b)throw Error(m)};
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
 function v2(n){if(!n)return Infinity;let r=0;while(n%2n===0n){n/=2n;r++}return r}
 function factors(n){n=abs(n);let s=[];for(let p=2n;p*p<=n;p++){if(n%p===0n){s.push(p);while(n%p===0n)n/=p}}if(n>1n)s.push(n);return s}
 function add(a,b){let r=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<r.length;i++)r[i]=(a[i]||0n)+(b[i]||0n);while(r.length>1&&r.at(-1)===0n)r.pop();return r}
 function mul(a,b){let r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];while(r.length>1&&r.at(-1)===0n)r.pop();return r}
 function sc(a,n){return a.map(x=>x*n)}
 let pairs=0,oddChecks=0,mapChecks=0,maxInvariantScaling=0;
 for(let a=1n;a<=64n;a++)for(let b=1n;b<=64n;b++){if(gcd(a,b)!==1n)continue;let c=a+b,u=b-a,v=-a*b,d=u*u-4n*v;
   as(d===c*c,"square coefficient");
   let c4=16n*(u*u+12n*v),c6=64n*u*(36n*v-u*u),delta=256n*v*d*d;
   as(c4**3n-c6*c6===1728n*delta&&delta===-256n*a*b*c**4n,"invariants");
   let scaling=Math.min(Math.floor(v2(c4)/4),Math.floor(v2(c6)/6));as(scaling<=2,"2-adic invariant bound");maxInvariantScaling=Math.max(maxInvariantScaling,scaling);
   for(let p of factors(a*b*c).filter(p=>p!==2n)){as(delta%p===0n&&c4%p!==0n,"odd multiplicative");oddChecks++}
   // X=(x^2+u*x+v)/x, Y=y*(x^2-v)/x^2. Clear x^3 in quotient equation.
   const Q=[v,u,1n],x=[0n,1n],x2v=[-v,0n,1n];
   const lhs=mul(Q,mul(x2v,x2v)),rhs=mul(Q,add(mul(add(Q,sc(x,-u)),add(Q,sc(x,-u))),sc(mul(x,x),-4n*v)));
   as(lhs.join()===rhs.join(),"quotient rational map polynomial identity");mapChecks++;pairs++;
 }
 let twoResidues=0,criticalResidues=0;
 for(let u=0n;u<128n;u++)for(let v=1n;v<128n;v+=2n){
   const c4=16n*(u*u+12n*v),c6=64n*u*(36n*v-u*u);
   if(u%2n===0n&&v2(c4)>=12){as(v2(c6)===11,"critical valuation");criticalResidues++}
   as(Math.min(Math.floor(v2(c4)/4),Math.floor(v2(c6)/6))<=2,"2 residue");twoResidues++;
 }
 function f(a,b=1n){as(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
 const plus=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],minus=(x,y)=>plus(x,neg(y)),times=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),ge=(x,y)=>x[0]*y[1]>=y[0]*x[1],min=(x,y)=>ge(x,y)?y:x,ceil=x=>(x[0]+x[1]-1n)/x[1],show=x=>x[1]===1n?String(x[0]):x.join("/");
 let cubeChecks=0;for(let C=2n;C<=1000n;C++){as(C**3n-(C-1n)**3n>=C*C,"cube gap");cubeChecks++}
 let parameterChecks=[];
 for(let n of [61n,70n,75n,80n,82n,83n,84n,845n,849n]){
   const alpha=f(n,n>=100n?100n:10n),gap=minus(f(17n),times(f(2n),alpha));as(gap[0]>0n,"alpha");
   let E0=ceil(div(times(f(4n),alpha),gap));if(E0<ceil(alpha))E0=ceil(alpha);
   let d1=minus(f(5n),times(f(7n,12n),alpha)),d2=div(gap,f(6n)),delta=min(d1,d2);
   let smallSummand=plus(minus(f(5n),times(f(2n,3n),alpha)),times(f(2n,3n),minus(f(1n),div(alpha,f(E0)))));
   let largestTerm=minus(minus(f(6n),times(f(2n,3n),alpha)),div(alpha,f(E0)));
   as(ge(smallSummand,d2)&&ge(largestTerm,d2)&&delta[0]>0n,"uniform gap endpoints");
   parameterChecks.push({alpha:show(alpha),exponentThreshold:String(E0),otherSignaturesGap:show(d1),twoCubeGap:show(d2),uniformGap:show(delta),twoCubesActualLowerAtThreshold:show(smallSummand)});
 }
 let target=parameterChecks.find(x=>x.alpha==="42/5");as(target.exponentThreshold==="168"&&target.uniformGap==="1/30","concrete target");
 as(ge(f(75n),plus(f(16n),times(f(7n),f(42n,5n)))),"constant");
 return {status:"PASS",coprimePairs:pairs,mapChecks,oddMinimalityChecks:oddChecks,twoAdicResidues:twoResidues,criticalResidues,maxInvariantScaling,cubeChecks,parameterChecks,concrete:{alpha:"42/5",exponentThreshold:168,delta:"1/30",constant:"2^-75",lowerBound:"abs(Delta_min(E0)) >= 2^-75 * N^(42/5) * c^(1/30)",conditionalExponentBound:"max(p,q,r) <= 30*(75+log2(K)) for max>=168 if Delta<=K*N^(42/5)"},unconditionalUpperBoundProved:false,universalBealProved:false};
}
console.log(JSON.stringify(verifyGlobal02(),null,2));

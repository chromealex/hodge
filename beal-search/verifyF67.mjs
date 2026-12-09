function auditF67(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function val(a,p){a=abs(a);ck(a!==0n,"zero valuation");let e=0;while(a%p===0n){a/=p;e++}return e}
 function primes(n){let out=[];for(let p=2n;p*p<=n;p++){if(n%p===0n){out.push(p);while(n%p===0n)n/=p}}if(n>1n)out.push(n);return out}
 const disc=(a,b)=>16n*b*b*(a*a-4n*b);
 let triples=0,quotientModels=0,dyadicCases=0,oddValuations=0,productIdentities=0,signatureEndpoints=0,distinctEndpoints=0,dyadicHigh=0;
 function checkTriple(X,Y){
   let Z=X+Y;if(gcd(X,Y)!==1n)return;
   let P=X*Y*Z, e=val(P,2n);if(e<3)return;
   triples++;
   let roots=[0n,X,-Y],G=disc(Y-X,-X*Y),dprod=1n,ds=[];
   ck(G===16n*P*P,"central disc");
   for(let i=0;i<3;i++){
     let d1=roots[(i+1)%3]-roots[i],d2=roots[(i+2)%3]-roots[i],a=-(d1+d2),b=d1*d2;
     let c4=16n*(a*a+12n*b),D=disc(-2n*a,a*a-4n*b),T=abs(d1-d2);
     ck(abs(D)===256n*P*T**3n,"quotient discriminant");quotientModels++;dprod*=abs(D);ds.push(abs(D));
     let v=val(c4,2n);
     if(b%2n===0n)ck(v===4,"even adjacent gap");else {ck(v===8,"even opposite gap");dyadicHigh++}
     ck(v<=8,"dyadic c4 bound");dyadicCases++;
     for(let l of primes(P))if(l!==2n){
       ck(c4%l!==0n,"odd minimal c4");
       ck(val(D,l)===(T%l===0n?4:1)*val(P,l),"odd val");oddValuations++;
     }
   }
   ck(dprod===2n**24n*P**6n,"quotient product");productIdentities++;
   ck(ds[0]===256n*X*Y*Z**4n,"largest gap quotient");
   ck(ds.every(d=>d<=ds[0]),"largest raw quotient");
 }
 for(let z=2n;z<=160n;z++)for(let x=1n;x<=z/2n;x++)checkTriple(x,z-x);
 // stress high dyadic valuations including sign arrangements in translated models
 for(let e=3;e<=40;e++)for(let a of [1n,3n,5n,7n,9n,11n,13n])checkTriple(a,2n**BigInt(e));
 // exact endpoint tests; coefficients are rational, no floating point
 const exps=[3n,4n,5n,7n,11n,13n,17n,19n,23n,29n,31n];
 for(let x of exps)for(let y of exps)for(let z of exps){
   if(x===3n&&y===3n&&z===3n)continue;
   ck(72n*(x+z)<=55n*x*z,"universal endpoint 0");
   ck(72n*(x*y+y*z+z*x)<=66n*x*y*z,"universal endpoint 1");signatureEndpoints+=2;
   if(x!==4n&&y!==4n&&z!==4n&&x!==y&&x!==z&&y!==z){
     ck(630n*(x+z)<=355n*x*z,"distinct endpoint 0");
     ck(630n*(x*y+y*z+z*x)<=426n*x*y*z,"distinct endpoint 1");distinctEndpoints+=2;
   }
 }
 return {status:"PASS",triples,quotientModels,dyadicCases,dyadicHigh,oddValuations,productIdentities,signatureEndpoints,distinctEndpoints,scope:"exact integral-model formulas and endpoint arithmetic; not a computation of minimal models at 2 or a proof of Beal"};
}
console.log(JSON.stringify(auditF67(),null,2));

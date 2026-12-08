// Exact moment-model and CM order checks; NOT a computation of any modular fiber or analytic rank.
function verify(){
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
 function bin(n,k){let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r;}
 function oddprod(n){let r=1n;for(let j=1;j<=n;j++)r*=BigInt(2*j-1);return r;}
 let models=[];
 for(let j=0;j<=8;j++){
   let c=Array.from({length:j+1},(_,k)=>{let r=bin(j,k)*2n**BigInt(k);for(let z=0;z<j-k;z++)r*=BigInt(2*j+1-2*z);return (j-k)%2?-r:r;});
   let moments=[];for(let k=0;k<=j;k++){let a=c.reduce((s,v,l)=>s+v*oddprod(k+l+1)*2n**BigInt(j-l),0n);if(k<j?a!==0n:a<=0n)throw Error("Gaussian moment");moments.push(String(a));}
   models.push({analyticOrder:2*(j+1),scaledCoefficients:c.map(String),momentNumerators:moments});
 }
 function ringClass(f){let n=f,h=f;for(let p=2n;p*p<=n;p++){if(n%p)continue;while(n%p===0n)n/=p;if(p!==2n){if(h%p)throw Error("division");h=h/p*(p-(p%4n===1n?1n:-1n));}}if(n>2n){if(h%n)throw Error("division");h=h/n*(n-(n%4n===1n?1n:-1n));}if(h%2n)throw Error("unit index");return h/2n;}
 let small=0,rectangles=0;for(let f=2;f<=80;f++){let h=0,disc=4*f*f;for(let a=1;3*a*a<=disc;a++)for(let b=-a;b<=a;b++){if((b*b+disc)%(4*a))continue;let c=(b*b+disc)/(4*a);if(c<a||((Math.abs(b)===a||a===c)&&b<0))continue;if(gcd(gcd(BigInt(a),BigInt(b)),BigInt(c))===1n)h++;}
 if(BigInt(h)!==ringClass(BigInt(f)))throw Error("class count "+f);small++;
 for(let a=1;a<=f;a++)if(f%a===0){let b=f/a;if(gcd(BigInt(a),BigInt(b))!==1n)continue;let t=BigInt(f)*BigInt(f)*BigInt(b),q=BigInt(a),g=gcd(t,q);let conductor=t/g*(q/g);if(conductor!==BigInt(a)*BigInt(b)**3n||(conductor===BigInt(f))!==(b===1))throw Error("CM axis");rectangles++;}
 }
 const D=251398945898609190730856497212413935039366774001970n,ps=[3n,5n,7n,8447n,169691n,1604179n,1943561n,5151919n,5491301n,9468639366181n];
 if(2n*ps.reduce((s,p)=>s*p,1n)!==D)throw Error("D factorization");
 let h=4n*ps.reduce((s,p)=>s*(p-(p%4n===1n?1n:-1n)),1n);
 if(h!==613010821826949152040867030851791115369054208000000n)throw Error("large ring class");
 return {status:"PASS",gaussianMomentModels:models,smallRingClassChecks:small,rectangularConductorChecks:rectangles,largeRingClassNumber:String(h),largeConductor:String(16n*D*D)};
}
console.log(JSON.stringify(verify(),null,2));

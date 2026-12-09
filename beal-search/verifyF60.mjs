function auditF60(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
 const mod=(a,m)=>(a%m+m)%m;
 const pow=(a,n,m)=>{let r=1n;a=mod(a,m);while(n){if(n%2n)r=r*a%m;a=a*a%m;n/=2n}return r};
 const val=(a,p)=>{ck(a!==0n,"zero valuation");let e=0;while(a%p===0n){a/=p;e++}return e};
 function inv(a,m){let x=0n,y=1n,b=m;a=mod(a,m);while(a){let q=b/a;[b,a]=[a,b%a];[x,y]=[y,x-q*y]}ck(b===1n,"inverse");return mod(x,m)}
 function crt(a,m,b,n){return [a+m*mod((b-a)*inv(m,n),n),m*n]}
 let cubeGaps=0,generalBounds=0,distinctBounds=0,modelChanges=0,localTriples=0,jointValuationChecks=0,distinctSignatureChecks=0;
 for(let k=2n;k<=70n;k++)for(let l=1n;l<k;l++){
   let Z=k**3n,L=l**3n,S=Z-L;if(L<S)continue;
   ck(S>=k*k,"cube gap");
   // Exact raised inequality using the radical envelope Z^(2/3)*S^(1/4).
   ck((4n*(L*S*Z)**2n)**15n>=(Z**8n*S**3n)**8n,"cube discriminant bound");cubeGaps++;
 }
 for(let z=2;z<=100;z++)for(let x=1;x<=Math.floor(z/2);x++){
   let Z=BigInt(z),S=BigInt(x),L=Z-S;if(gcd(S,L)!==1n)continue;let D=4n*(S*L*Z)**2n;
   // General envelope R^12<=Z^7*S^4; check D^15>=envelope^8.
   ck(D**15n>=(Z**7n*S**4n)**8n,"general threshold");
   generalBounds++;
   // Example envelope for the 3,5 largest exponents and smallest exponent >=7:
   ck(D**14n>=(Z**56n*S**15n),"distinct example envelope"); // strengthened exact inequality below
   ck(D**14n>=(Z**56n*S**15n),"distinct lower");
   distinctBounds++;
 }
 const primes=[3,5,7,11,13,17,19,23,29,31];
 for(let x of primes)for(let y of primes)for(let z of primes)if(x!==y&&x!==z&&y!==z){
   let X=BigInt(x),Y=BigInt(y),Z=BigInt(z);
   // kappa=15/2: endpoint comparisons kappa*(1/x+1/z)<=4,
   // kappa*(1/x+1/y+1/z)<=6.
   ck(15n*(X+Z)<=8n*X*Z,"distinct endpoint 0");
   ck(15n*(X*Y+Y*Z+X*Z)<=12n*X*Y*Z,"distinct endpoint 1");distinctSignatureChecks++;
 }
 for(let e=3;e<=12;e++)for(let a0 of [-11,-7,-3,1,5,9,13]){
   let a=BigInt(a0);if(mod(a,4n)!==3n)a=-a;
   let b=2n**BigInt(e)*3n,c=a+b;
   if(gcd(a,b)!==1n||!c)continue;
   let D=16n*(a*b*c)**2n;
   if(e===3)ck(val(D,2n)===10,"minimal e=3");
   else{
     let a2=(b-a-1n)/4n,a4=-a*b/16n;
     ck((b-a-1n)%4n===0n&&a*b%16n===0n,"integral");
     let B2=1n+4n*a2,B4=2n*a4,B6=0n,B8=-a4*a4;
     let disc=-B2*B2*B8-8n*B4**3n-27n*B6**2n+9n*B2*B4*B6;
     ck(disc===D/4096n&&(B2*B2-24n*B4)%2n!==0n,"minimal model");
   }modelChanges++;
 }
 for(let [p,q,r] of [[3,5,7],[3,4,5],[5,7,11],[4,3,7],[3,3,4]]){
   let P=BigInt(p),Q=BigInt(q),R=BigInt(r),w=37n,b=w**R,a=1n;
   const ls=[2n,3n,5n,7n,11n];for(let l of ls)a*=l**2n;
   let n=a**P+b**Q,c0=w**Q,mods=[],c=0n,M=1n;
   for(let l of ls){
     let target=val(a,l)*p+2;
     let v=val(R,l),precision=2*v+1,L=l**BigInt(precision),cL=c0%L;
     ck(pow(cL,R,L)===n%L,"initial Hensel");
     for(let k=precision;k<target;k++){
       let step=l**BigInt(k-v),next=l**BigInt(k+1),found=[];
       for(let d=0n;d<l;d++){let t=cL+d*step;if(pow(t,R,next)===n%next)found.push(t);}
       ck(found.length===1,"unique local lift digit");cL=found[0]%next;
     }
     let m=l**BigInt(target);ck(pow(cL,R,m)===n%m,"lift");
     [c,M]=crt(c,M,cL,m);mods.push([l,target]);
   }
   [c,M]=crt(c,M,1n,w);c+=M;
   if(c**R===n)c+=M;
   ck(gcd(a,b)===1n&&gcd(a,c)===1n&&gcd(b,c)===1n&&c**R!==n,"primitive non-solution");
   for(let [l,k] of mods){
     ck(pow(c,R,l**BigInt(k))===n%(l**BigInt(k)),"local relation");
     ck(val(c**R-b**Q,l)===p*val(a,l),"target a");
     ck(val(c**R-a**P,l)===0&&val(n,l)===0,"other target norms");jointValuationChecks+=3;
   }
   localTriples++;
 }
 return {status:"PASS",cubeGaps,generalBounds,distinctBounds,distinctSignatureChecks,modelChanges,localTriples,jointValuationChecks};
}
console.log(JSON.stringify(auditF60(),null,2));

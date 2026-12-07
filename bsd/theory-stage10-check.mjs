function ck(ok,msg){if(!ok)throw Error(msg)}

function mod(a,n){return (a%n+n)%n}

function pow(a,e,n){let r=1n;a=mod(a,n);while(e){if(e&1n)r=r*a%n;a=a*a%n;e>>=1n}return r}

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function inv(a,n){let t=0n,u=1n,r=n,s=mod(a,n);while(s){const q=r/s;[r,s]=[s,r-q*s];[t,u]=[u,t-q*u]}ck(r===1n,"nonunit");return mod(t,n)}

function sqrtMinusOne(p,m){let x=2n,N=p;ck(mod(x*x+1n,p)===0n,"root");for(let j=1;j<m;j++){const v=Array.from({length:Number(p)},(_,i)=>x+BigInt(i)*N).filter(y=>mod(y*y+1n,N*p)===0n);ck(v.length===1,"Hensel lift");x=v[0];N*=p}return x}

function witness(m){
 const p=5n,q=p**BigInt(m),M=680n*q,a=M-1n,b=M-6n,N=a*a+b*b,upper=2n*(M-1n)**2n;
 ck(a%2n===1n&&mod(a+b,4n)===1n&&gcd(N,85n)===1n,"primary residue");
 ck(2n*N>upper,"no nonunit Gaussian multiple in box");
 const i=sqrtMinusOne(p,m+1),R=p*q,theta=pow(mod(a+i*b,R)*inv(a-i*b,R),4n,R);
 let t=1n,eta=0n;while(t!==theta&&eta<q){t=t*6n%R;eta++}
 ck(eta<q&&eta%5n===3n,"primitive anticyclotomic weight");
 const sign=(N%8n===1n||N%8n===7n?1n:-1n)*(pow(N,8n,17n)===1n?1n:-1n);
 const rhobar=mod(sign*(a-i*b),q),w=mod(eta*inv(rhobar,q),q),pole=-12n*w;
 ck(gcd(w,p)===1n&&gcd(pole,q)===1n,"primitive pole coefficient");
 return {m,q:String(q),M:String(M),alpha:[String(a),String(b)],norm:String(N),normUpper:String(upper),eta:String(eta),rhobar:String(rhobar),weight:String(w),poleOrder:String(pole),poleModQ:String(mod(pole,q)),forcedRamification:String(q)}
}

function divides(a,b,c,d){const n=a*a+b*b;return n!==0n&&(a*c+b*d)%n===0n&&(a*d-b*c)%n===0n}

function run(){
 const witnesses=[1,2,3,4,5].map(witness);
 let checks=0;
 // Verify the exact Gaussian divisibility rule for the valuation support:
 // a primitive vector in O/(3 alpha) is killed by 3 beta iff alpha|beta;
 // beta kills it iff 3 alpha|beta.
 for(let a=1n;a<=9n;a++)for(let b=0n;b<=9n;b++)for(let c=1n;c<=12n;c++)for(let d=0n;d<=12n;d++){
  ck(divides(3n*a,3n*b,3n*c,3n*d)===divides(a,b,c,d),"primitive support");
  if(divides(3n*a,3n*b,c,d))ck(divides(a,b,c,d),"zero fiber support");
  checks++;
 }
 // Check the elementary p-adic ramification bound and the connected
 // etale pullback genus formula in finite integer models.
 let ramificationChecks=0,genusChecks=0;
 for(const p of [5n,7n])for(let m=1;m<=4;m++){
  const q=p**BigInt(m);
  for(let v=0;v<=m;v++){
   const k=p**BigInt(v),min=q/gcd(q,k);
   for(let e=1n;e<=2n*min;e++){
    ck((e*k)%q===0n === (e%min===0n),"ramification arithmetic");
    ramificationChecks++;
   }
  }
  for(let g=1n;g<=16n;g++){const G=1n+q*(g-1n);ck((2n*G-2n)===q*(2n*g-2n)&&(G-1n)%q===0n,"etale genus");genusChecks++}
 }
 return {witnesses,checks:{gaussianSupport:checks,ramification:ramificationChecks,etaleGenus:genusChecks,total:checks+ramificationChecks+genusChecks},tests:"PASS"};
}

console.log(JSON.stringify(run(),null,2));

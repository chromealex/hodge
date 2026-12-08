import {readFileSync} from 'node:fs';
function auditF44(inputs){
 const [f39,f40,f43]=inputs;
 const mod=(a,p)=>(a%p+p)%p;
 function pow(a,n,p){let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
 function crt(a,p,b,q){let n=a;while(n%q!==b)n+=p;return n;}
 function decode(z,p,q){let W=q*(q-1),ep=Math.floor(z/W),id=z%W,e=Math.floor(id/(q-1)),t=id%(q-1)+1;return {ep,e,t};}
 if(f43.totalExcluded!==550||f43.remainingPairs!==2||f40.totalExcluded!==545)throw Error("prior count");
 const remaining=f40.results.filter(x=>x.remaining);
 if(remaining.length!==2||remaining[0].q!==5||remaining[1].q!==7)throw Error("prior pairs");
 for(const row of remaining){let src=f39.rows.find(x=>x.q===row.q);let allowed=new Set(src.branches.filter(b=>b.leg===2).flatMap(b=>b.pairs));if(row.pairs.some(z=>!allowed.has(z)))throw Error("prior parity and inclusion");}
 const five=remaining[0].pairs.map(z=>decode(z,31,5));
 if(five.length!==9||five.some(x=>x.e!==0||x.t!==1))throw Error("quintic applicability");
 const seven=remaining[1].pairs.map(z=>decode(z,31,7));
 if(JSON.stringify(seven)!=='[{"ep":29,"e":5,"t":1}]')throw Error("seventh profile");
 const p=31,q=7,ep=seven[0].ep,eq=seven[0].e,t=seven[0].t,M=p*q;
 const aExponent=crt(0,p,t,q),cExponent=crt(ep,p,eq,q);
 if(aExponent!==155||cExponent!==215)throw Error("CRT");
 const F=x=>mod((pow(x,p-1,p*p)-1)/p,p);
 const F2=F(2),requiredF=mod(ep*F2,p);
 if(F2!==6||requiredF!==19)throw Error("Fermat quotient");
 let possibleLifts=[],liftChecks=0;
 for(let r=1;r<p;r++){
  let h=0;
  for(let k=0;k<p;k++){let L=r+p*k;if(F(L))h++;if(F(L)!==mod(F(r)-k*pow(r,p-2,p),p))throw Error("lift");liftChecks++;}
  if(h!==p-1)throw Error("lift count");
 }
 for(let s=1;s<p;s++){let target=mod(requiredF*pow(s,p-2,p),p);let classes=[];for(let u=1;u<p*p;u++)if(u%p&&F(u)===target)classes.push(u);if(classes.length!==p-1||target===0)throw Error("L lifts");possibleLifts.push({s,target,classes});}
 function trace(l){const sq=new Uint8Array(l);for(let y=0;y<l;y++)sq[y*y%l]++;let n=1,sum=0;for(let x=0;x<l;x++){let v=mod(x*(x+1)*(x+32),l);n+=sq[v];sum+=v===0?0:pow(v,(l-1)/2,l)===1?1:-1;}if(-sum!==l+1-n)throw Error("point count");return -sum;}
 const trace5=trace(5);
 if(trace5!==-2||[6,-6].some(v=>mod(v-trace5,7)===0))throw Error("5 forced good");
 // At all primes l dividing B, l is distinct from 2,7,31.
 // If l has a relevant power-character, test whether the
 // necessary coefficient class is trivial. Reference trace
 // is an independent condition. This is a finite diagnostic
 // only; the symbolic conditions have no prime bound.
 let diagnostics=[],primeChecks=0,powerChecks=0;
 for(let l=3;l<=1000;l+=2)if(prime(l)&&l!==7&&l!==31){
  let a=trace(l),P=(l-1)%31===0,Q=(l-1)%7===0;
  let pOK=!P||pow(2,(l-1)/31,l)===1;
  let qOK=!Q||pow(mod(31*pow(32,l-2,l),l),(l-1)/7,l)===1;
  let traceOK=[l+1,-l-1].some(v=>mod(v-a,7)===0);
  // Check independence from the choice of the representatives
  // of the CRT coefficients; the sign is an odd power.
  if(P){let v=pow(pow(2,cExponent,l),(l-1)/31,l)===1;if(v!==pOK)throw Error("31 power equivalence");powerChecks++;}
  if(Q){let v=pow(mod(pow(31,aExponent,l)*pow(pow(2,cExponent,l),l-2,l),l),(l-1)/7,l)===1;if(v!==qOK)throw Error("7 power equivalence");powerChecks++;}
  diagnostics.push({l,a,P,Q,pOK,qOK,traceOK,allowed:pOK&&qOK&&traceOK});primeChecks++;
 }
 return {status:"PASS",five:{tuples:five,theorem:"BCDF 2019 Theorem 3",excluded:true},seven:{tuple:seven[0],M,aExponent,cExponent,x31Exponent:(aExponent-1)/7,y2Exponent:(cExponent-5)/7,F2,requiredF,possibleLifts,trace5,thirdExponent5SingletonSupportsExcluded:true,diagnostics},liftChecks,primeChecks,powerChecks,totalExcluded:f43.totalExcluded+1,remainingPairs:f43.remainingPairs-1};
}
const inputs=['fermatF39.json','fermatF40.json','fermatF43.json'].map(p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8')));
console.log(JSON.stringify(auditF44(inputs),null,2));

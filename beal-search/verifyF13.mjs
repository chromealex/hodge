function auditF13(){
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,p)=>(a%p+p)%p;
function pow(a,n,p){let r=1;while(n){if(n%2)r=r*a%p;a=a*a%p;n=Math.floor(n/2);}return r;}
function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;}
const signatures=[[3,5,7],[3,5,11],[3,7,13],[5,7,11],[3,4,13],[4,5,7]];
let cases=0,ratios=0,twists=0,traces=0,nonCoprimeFailures=0;
function trace(t,g,l){let s=0;for(let x=0;x<l;x++){let v=mod(x*(x-g*t%l)*(x+g*(1-t)%l),l);let c=v===0?0:pow(v,(l-1)/2,l)===1?1:-1;s+=c;}return -s;}
for(let l=5;l<=199;l++)if(prime(l)){
 let g=2;while(new Set(Array.from({length:l-1},(_,i)=>pow(g,i,l))).size!==l-1)g++;
 const powers=Array.from({length:l-1},(_,i)=>pow(g,i,l));
 const logs=new Map(powers.map((x,i)=>[x,i]));
 for(const [p,q,r] of signatures){
  const ds=[p,q,r].map(k=>gcd(k,l-1));const allOdd=[p,q,r].every(x=>x%2);
  if(gcd(p,q)*gcd(p,r)*gcd(q,r)!==1)throw Error("bad signature");
  cases++;
  for(let t=2;t<l;t++){
   const h=powers.filter(z=>(logs.get(z)+logs.get(t))%ds[0]===0&&(logs.get(z)+logs.get(mod(1-t,l)))%ds[1]===0&&logs.get(z)%ds[2]===0);
   if(h.length!==(l-1)/(ds[0]*ds[1]*ds[2]))throw Error("scaling count");
   ratios++;
   if(allOdd){for(let parity=0;parity<2;parity++){const z=h.find(z=>logs.get(z)%2===parity);if(z===undefined)throw Error("twist missing");twists++;
    const tr=trace(t,z,l),expected=(parity?-1:1)*trace(t,1,l);
    if(tr!==expected)throw Error("trace twist mismatch");traces++;}}
  }
 }
 // Countercheck why the pairwise-coprime hypothesis matters.
 if(l%3===1){
  const d=3;
  for(let t=2;t<l;t++)if(!powers.some(z=>(logs.get(z)+logs.get(t))%d===0&&(logs.get(z)+logs.get(mod(1-t,l)))%d===0&&logs.get(z)%d===0))nonCoprimeFailures++;
 }
}
return {status:"PASS",primeBound:199,signatures,primeSignatureCases:cases,ratiosChecked:ratios,twistWitnesses:twists,traceChecks:traces,nonCoprimeRatioFailures:nonCoprimeFailures};
}
console.log(JSON.stringify(auditF13(),null,2));

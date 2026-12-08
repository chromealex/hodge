// Exact local and global coefficient checks for the squarefree kernel reduction.
function jac(x,p){x=((x%p)+p)%p;let s=1;while(x){while(x%2===0){x/=2;if(p%8===3||p%8===5)s=-s;}[x,p]=[p,x];if(x%4===3&&p%4===3)s=-s;x%=p;}return p===1?s:0;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function trace(p){let a=0;for(let x=0;x<p;x++)a-=jac(x*(x*x-1),p);return BigInt(a);}
let pc=0,evenChecks=0,oddChecks=0,inertChecks=0;
for(let p=11;p<=397;p++)if(prime(p)){let a=trace(p),P=BigInt(p),b=[1n,a];for(let j=2;j<=41;j++)b.push(a*b[j-1]-P*b[j-2]);for(let j=0;j<=20;j++){let even=b[2*j]-(j>=1?(a*a-2n*P)*b[2*j-2]:0n)+(j>=2?P*P*b[2*j-4]:0n);if(even!==(j===0?1n:j===1?P:0n))throw Error("even");let odd=b[2*j+1]+(j>=1?P*b[2*j-1]:0n);if(odd!==a*b[2*j])throw Error("odd");evenChecks++;oddChecks++;if(p%4===3){if(b[2*j+1]!==0n)throw Error("inert");inertChecks++;}}pc++;}
const K=30000,spf=new Int32Array(K+1);for(let p=2;p<=K;p++)if(!spf[p])for(let n=p;n<=K;n+=p)if(!spf[n])spf[n]=p;
const fixed=new Set([2,3,5,7]),bad=new Set([11,13,17,19,23,29,31]),cache=new Map();
function ap(p){if(!cache.has(p))cache.set(p,fixed.has(p)?0n:trace(p));return cache.get(p);}
function coeff(p,e,tw){if(e===0)return 1n;if(fixed.has(p)||(tw&&bad.has(p)))return 0n;let a=ap(p)*(tw?BigInt(jac(11*13*17*19*23*29*31,p)):1n);let u=1n,v=a;for(let i=2;i<=e;i++)[u,v]=[v,a*v-BigInt(p)*u];return v;}
let global=0,square=0,vanishing=0;
for(let n=1;n<=K;n++){let t=n,base=1n,actual=1n,chi=1n,removed=false,core=1;while(t>1){let p=spf[t],e=0;while(t%p===0){t/=p;e++;}base*=coeff(p,e,false);actual*=coeff(p,e,true);if(e%2){core*=p;if(!fixed.has(p))chi*=BigInt(jac(11*13*17*19*23*29*31,p));}if(bad.has(p)&&e>=2)removed=true;}if(actual!==(removed?0n:base*chi))throw Error("global");if(core===1){if(!removed&&actual!==base)throw Error("square");square++;}if(core%4===3){if(base!==0n)throw Error("inert core");vanishing++;}global++;}
if(pc!==74||evenChecks!==1554||oddChecks!==1554||inertChecks!==798||global!==30000||square!==173||vanishing!==9999)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes:pc,evenChecks,oddChecks,inertChecks,globalCoefficientChecks:global,squareChecks:square,inertCoreChecks:vanishing},null,2));

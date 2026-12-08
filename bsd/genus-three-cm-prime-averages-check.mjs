// Finite-field sanity checks; symbolic derivations in theory-constructive-genus-three-cm-prime-averages.md.
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
function mod(a,p){return (a%p+p)%p;}
function jac(a,p){a=mod(a,p);let s=1;while(a){while(a%2===0){a/=2;if(p%8===3||p%8===5)s=-s;}[a,p]=[p,a];if(a%4===3&&p%4===3)s=-s;a%=p;}return p===1?s:0;}
function F(t,p){let s=t;for(let x of [t*t-1,9*t*t-1,3*t*t+1])s=mod(s*mod(x,p),p);return s;}
function trace(p,A){let s=0;for(let x=0;x<p;x++)s+=jac(mod(x*mod(x*x+A,p),p),p);return -s;}
function pow(x,n,p){let r=1;while(n){if(n%2)r=mod(r*x,p);x=mod(x*x,p);n=Math.floor(n/2);}return r;}
let counts=0,points=0,large=0,samples=[];
for(let p=5;p<=1000;p+=2){if(!prime(p))continue;let a=trace(p,-1),b=trace(p,27),c=0,z=1,plus=0,minus=0;
for(let t=0;t<p;t++){let f=F(t,p),h=jac(f,p);c-=h;if(!h)z++;else if(h===1)plus++;else minus++;
let d=mod(9*t*t-1,p),e=mod(3*t*t+1,p);if(d&&e){let u=mod(9*t*mod(t*t-1,p)*pow(d,p-2,p),p),k=mod(u*u+3,p),Y2=mod(81*f%p*pow(e,p-5,p)%p*k%p*k,p);
if(Y2!==mod(27*u%p*k,p))throw Error("quotient "+[p,t]);points++;}
}
if(c!==2*a+b||z!==7+jac(-3,p)||plus+minus!==p+1-z||plus-minus!==-c)throw Error("trace "+[p,a,b,c,z]);if(p>=53){if(!plus||!minus)throw Error("sign");large++;}
if([5,11,13,17,29,53,97].includes(p))samples.push({p,a,b,c,z,plus,minus});counts++;}
if(counts!==166||points!==75630||large!==153)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes:counts,quotientIdentities:points,largeBothSigns:large,samples},null,2));

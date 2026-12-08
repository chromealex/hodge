// Finite-field checks for the projective Eisenstein norm correlations.
function mod(x,p){return (x%p+p)%p;}
function jac(x,p){x=mod(x,p);let s=1;while(x){while(x%2===0){x/=2;if(p%8===3||p%8===5)s=-s;}[x,p]=[p,x];if(x%4===3&&p%4===3)s=-s;x%=p;}return p===1?s:0;}
function inv(x,p){for(let i=1;i<p;i++)if(mod(i*x,p)===1)return i;throw Error("inverse");}
function D(m,n,p){let s=1;for(let x of [m,n,m-n,m+n,3*m-n,3*m+n,3*m*m+n*n])s=mod(s*mod(x,p),p);return s;}
let count=0,corr=0,gen=0,split=0,signchecks=0,samples=[];
for(let p of [11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127]){
 const T=Array.from({length:p+1},(_,t)=>t===p?[0,1]:[1,t]).filter(([n,m])=>mod(n*n+3*m*m,p)!==0);
 const key=([n,m])=>n===0?p:mod(m*inv(n,p),p);
 const mul=([n,m],[a,b])=>[mod(n*a-3*m*b,p),mod(n*b+m*a,p)];
 const g=([n,m])=>jac(D(m,n,p),p);
 let H=[],x=[1,0];for(let j=0;j<6;j++){H.push(key(x));x=mul(x,[3,1]);}if(key(x)!==0||new Set(H).size!==6)throw Error("subgroup");
 let zeros=T.filter(z=>g(z)===0).map(key);if(zeros.length!==6||zeros.some(z=>!H.includes(z)))throw Error("zero set");
 let sum=T.reduce((s,z)=>s+g(z),0),d=T.length-6;
 for(let z of T){let [n,m]=mul(z,[3,1]);if(D(m,n,p)!==mod(-20736*D(z[1],z[0],p),p))throw Error("generator");gen++;}
 for(let w of T){let c=T.reduce((s,z)=>s+g(z)*g(mul(w,z)),0);if(H.includes(key(w))){let j=H.indexOf(key(w)),s=jac(-1,p)**j;if(c!==s*d)throw Error("exception");}else if(Math.max(0,Math.abs(c)-2)**2>100*p)throw Error("Weil");corr++;}
 if(jac(-3,p)===1){let s=0;while(mod(s*s+3,p))s++;for(let z of T){let [n,m]=z,plus=mod(n+s*m,p),minus=mod(n-s*m,p),r=mod(plus*inv(minus,p),p);let rr=1;for(let i=0;i<6;i++)rr=mod(rr*r,p);let val=jac(mod(r*(rr-1)*inv(mod(12*s,p),p),p),p);if(val!==g(z))throw Error("split coordinate");signchecks++;}split++;}
 if([13,17,29,53].includes(p))samples.push({p,torus:T.length,zeroDirections:zeros.length,meanNumerator:sum});count++;
}
if(count!==27||corr!==1704||gen!==1704||split!==13||signchecks!==846)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes:count,correlations:corr,generatorIdentities:gen,splitPrimes:split,splitCoordinateChecks:signchecks,samples},null,2));

// Exact local/primitivity checks and NON-RIGOROUS spectral diagnostics.
function mod(a,p){return (a%p+p)%p;}
function jac(a,p){a=mod(a,p);let s=1;while(a){while(a%2===0){a/=2;if(p%8===3||p%8===5)s=-s;}[a,p]=[p,a];if(a%4===3&&p%4===3)s=-s;a%=p;}return p===1?s:0;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],conj=([a,b])=>[a-b,-b],N=([a,b])=>a*a-a*b+b*b;
function egcd(a,b){while(N(b)){let [x,y]=mul(a,conj(b)),n=N(b);let q=[Math.round(x/n),Math.round(y/n)],qb=mul(q,b);[a,b]=[b,[a[0]-qb[0],a[1]-qb[1]]];}return a;}
let primitive=0,local=0,spectral=0,maxRatio=0;
let S=[];for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++)if(gcd(a,b)===1&&gcd(N([a,b]),6)===1)S.push([a,b]);
for(let a of S)for(let b of S){let z=mul(a,b);if((gcd(...z)===1)!==(N(egcd(a,conj(b)))===1))throw Error("primitive");primitive++;}
for(let p of [11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127]){
 const T=Array.from({length:p+1},(_,t)=>t===p?[0,1]:[1,t]).filter(([n,m])=>mod(n*n+3*m*m,p));
 const key=([n,m])=>n===0?p:mod(m*Tinv(n,p),p);
 function Tinv(x,p){let r=1,n=p-2;while(n){if(n%2)r=mod(r*x,p);x=mod(x*x,p);n=Math.floor(n/2);}return r;}
 const tmul=([n,m],[a,b])=>[mod(n*a-3*m*b,p),mod(n*b+m*a,p)];
 const forms=([n,m])=>[m,n,m-n,m+n,3*m-n,3*m+n];
 const g=z=>jac(forms(z).reduce((a,b)=>mod(a*b,p),mod(z[0]**2+3*z[1]**2,p)),p);
 let L=T.length,gen=null,powers=[];
 for(let z of T){let x=[1,0],arr=[];do{arr.push(x);x=tmul(x,z);}while(key(x)!==0);if(arr.length===L){gen=z;powers=arr;break;}}
 if(!gen)throw Error("cyclic");
 let vals=powers.map(g);for(let k=0;k<L;k++){let re=0,im=0;for(let j=0;j<L;j++){let theta=2*Math.PI*k*j/L;re+=vals[j]*Math.cos(theta);im+=vals[j]*Math.sin(theta);}let mag=Math.hypot(re,im);if(mag>6*Math.sqrt(p)+1e-8)throw Error("spectral diagnostic");maxRatio=Math.max(maxRatio,mag/Math.sqrt(p));spectral++;}
 for(let a of T)for(let b of T){let z=tmul(a,b),k=key(z);let ds=[0,p,1,p-1,Tinv(3,p),mod(-Tinv(3,p),p)];let f=forms(z);for(let i=0;i<6;i++)if((mod(f[i],p)===0)!==(k===ds[i]))throw Error("direction");local++;}
}
if(primitive!==79524||local!==138744||spectral!==1704)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primitivePairs:primitive,projectiveProductPairs:local,spectralDiagnostics:spectral,maxNormalizedSpectrum:maxRatio,spectralChecksRigorous:false},null,2));

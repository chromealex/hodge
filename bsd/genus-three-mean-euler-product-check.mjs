// Exact local-factor sanity checks for theory-constructive-genus-three-mean-euler-product.md.
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b;}let d=gcd(a,b);return[a/d,b/d];}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function jac(a,p){a=(a%p+p)%p;let s=1;while(a){while(a%2===0){a/=2;if(p%8===3||p%8===5)s=-s;}[a,p]=[p,a];if(a%4===3&&p%4===3)s=-s;a%=p;}return p===1?s:0;}
function trace(p,A){let s=0;for(let x=0;x<p;x++)s+=jac(x*(x*x+A),p);return -s;}
let primes=0,coeffChecks=0,rationalChecks=0,factorsPositive=0;for(let p=11;p<=397;p+=2){if(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d))continue;let a=trace(p,-1),b=trace(p,27),d=p-6-jac(-3,p),T=-2*a-b,B=rat(a*T,d),one=rat(1),y=rat(1,p),ax=rat(a,p),m=rat(T,d);
let plus=div(add(one,m),mul(rat(2),sub(add(one,y),ax))),minus=div(sub(one,m),mul(rat(2),add(add(one,y),ax))),L=add(plus,minus);
let q=div(add(add(one,y),mul(m,ax)),sub(mul(add(one,y),add(one,y)),mul(ax,ax)));if(!eq(L,q)||L[0]<=0n)throw Error("factor");rationalChecks++;
const P=BigInt(p),a1=BigInt(a);
function Rpoly(A,B){let a=BigInt(A),b=BigInt(B);return [1n,-a*b,P*(a*a+b*b)-2n*P*P,-P*P*a*b,P**4n];}
function poly(v,x){return v.reduceRight((s,c)=>add(mul(s,x),rat(c)),rat(0));}
let rff=poly(Rpoly(a,a),rat(1,P*P)),rfg=poly(Rpoly(a,b),rat(1,P*P));
let sym=mul(sub(one,y),add(sub(one,rat(a1*a1-2n*P,P*P)),rat(1,P*P)));
if(rff[0]<=0n||rfg[0]<=0n||sym[0]<=0n)throw Error("local positivity");if(!eq(rff,mul(sub(one,y),sym)))throw Error("sym factor");factorsPositive++;
let h=div(mul(q,sym),mul(mul(rff,rff),rfg));if(h[0]<=0n)throw Error("correction");
let A=[1n,a1];for(let j=2;j<=20;j++)A.push(a1*A[j-1]-P*A[j-2]);let avg=A.map((v,j)=>j%2?mul(rat(v),m):rat(v));for(let j=0;j<=20;j++){let v=avg[j];if(j>=2)v=add(v,mul(rat(2n*P-a1*a1),avg[j-2]));if(j>=4)v=add(v,mul(rat(P*P),avg[j-4]));let expect=j===0?one:j===1?B:j===2?rat(P):rat(0);if(!eq(v,expect))throw Error("series");coeffChecks++;}
primes++;}
if(primes!==74||coeffChecks!==1554||rationalChecks!==74||factorsPositive!==74)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes,coefficientIdentities:coeffChecks,localRationalIdentities:rationalChecks,positiveLocalFactors:factorsPositive},null,2));

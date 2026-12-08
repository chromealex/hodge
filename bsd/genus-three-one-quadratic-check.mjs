// Finite sanity checks; the symbolic argument is in theory-constructive-genus-three-one-quadratic.md.
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}let d=gcd(a,b);return[a/d,b/d];}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),pow=(a,n)=>rat(a[0]**BigInt(n),a[1]**BigInt(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let checked=0;for(let m=-30;m<=30;m++)for(let n=1;n<=30;n++){let M=BigInt(m),N=BigInt(n);let D=M*N*(M-N)*(M+N)*(3n*M-N)*(3n*M+N)*(3n*M*M+N*N);if(D===0n)continue;let Q=3n*M*M+N*N,x1=rat(Q,4n*M*N),x2=rat(-Q,(M+N)*(3n*M-N)),y1=rat(1n,8n*M*M*N*N),y2=rat(2n,(M+N)**2n*(3n*M-N)**2n);for(let [x,y] of [[x1,y1],[x2,y2]]){if(!eq(sub(pow(x,3),x),mul(rat(D),pow(y,2))))throw Error("point");checked++;}}
function count(p,fn){let n=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((y*y-fn(x))%p===0)n++;return n;}
let p5={C:count(5,x=>x*(x*x-1)*(9*x*x-1)*(3*x*x+1)),E:count(5,x=>x*x*x-x)};
let local=[];for(let p of [2,3,5,7,11,13,17,19,23,29,31]){let good=0;for(let u=0;u<p;u++)for(let v=0;v<p;v++){let a=210*u+1,m=210*a,n=210*v+1,fs=[a,n,m-n,m+n,3*m-n,3*m+n,3*m*m+n*n];if(fs.every(f=>f%p!==0))good++;}if(!good)throw Error("local");local.push([p,good]);}
if(checked!==3440||p5.C!==6||p5.E!==8)throw Error("unexpected coverage");
console.log(JSON.stringify({status:"PASS",pointChecks:checked,p5,local},null,2));

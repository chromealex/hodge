// Exact mod-13 height certificate. See theory-constructive-genus-three-padic-regulator.md.
const D=251398945898609190730856497212413935039366774001970n,m=1773870n,n=169691n,Q0=3n*m*m+n*n, A=-D*D;
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function valid(P){if(P===null)return true;let [x,y,z]=P;return z>0n&&gcd(x,z)===1n&&gcd(y,z)===1n&&y*y===x*x*x+A*x*z**4n;}
function norm(x,y,z){if(z===0n)return null;let g=gcd(x,z*z),d=isqrt(g);if(d*d!==g||z%d||y%(g*d))throw Error("normalization");x/=g;y/=g*d;z/=d;if(z<0n){z=-z;y=-y;}return [x,y,z];}
function from(xn,xd,yn,yd){let gx=gcd(xn,xd),gy=gcd(yn,yd);xn/=gx;xd/=gx;yn/=gy;yd/=gy;if(xd<0n){xd=-xd;xn=-xn;}if(yd<0n){yd=-yd;yn=-yn;}let z=isqrt(xd);if(z*z!==xd||z**3n!==yd)throw Error("denom");let p=[xn,yn,z];if(!valid(p))throw Error("point");return p;}
function dbl(P){if(P===null||P[1]===0n)return null;let [x,y,z]=P,M=3n*x*x+A*z**4n,S=4n*x*y*y,X=M*M-2n*S,Y=M*(S-X)-8n*y**4n;return norm(X,Y,2n*y*z);}
function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y,z]=P,[a,b,c]=Q,u=x*c*c,v=a*z*z,s=y*c**3n,t=b*z**3n,H=v-u,R=t-s;if(H===0n)return R===0n?dbl(P):null;let X=R*R-H**3n-2n*u*H*H,Y=R*(u*H*H-X)-s*H**3n;return norm(X,Y,H*z*c);}
function mul(P,k){let R=null;while(k){if(k%2)R=add(R,P);k=Math.floor(k/2);if(k)P=dbl(P);}return R;}
let P=from(D*Q0,4n*m*n,D*D,8n*m*m*n*n),B=(m+n)*(3n*m-n),T=from(-D*Q0,B,2n*D*D,B*B),U=add(P,T);
let bad=[2n,3n,5n,7n,8447n,169691n,1604179n,1943561n,5151919n,5491301n,9468639366181n];
if(bad.reduce((s,p)=>s*p,1n)!==D||!valid(U))throw Error("bad list");
function mod(a,m){return (a%m+m)%m;}
function pow(a,n,m){let r=1n;a=mod(a,m);while(n){if(n%2n)r=r*a%m;a=a*a%m;n/=2n;}return r;}
function count(p){let k=1;for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if(mod(y*y-x*x*x-A*x,p)===0n)k++;return k;}
const p=13n,M=count(p);if(M!==20||D%p===0n)throw Error("good ordinary multiplier");
let heights=[];for(let L of [P,T,U]){let Q=mul(L,M);if(!Q||!valid(Q))throw Error("multiply");let [x,y,z]=Q;if(z%p!==0n)throw Error("formal");if(!bad.every(l=>z%l===0n||x%l!==0n||y%l!==0n))throw Error("bad reduction");
let pp=p*p,u=mod(-x*pow(y,p*(p-1n)-1n,pp),pp),v=pow(u,p-1n,pp);if(v%p!==1n)throw Error("unit");let h=mod(((v-1n)/p)*pow((p-1n)*BigInt(M)**2n,p-2n,p),p);
heights.push({height:String(h),M,denominatorDigits:z.toString().length,xMod:String(mod(x,pp)),yMod:String(mod(y,pp)),zMod:String(mod(z,p)),u:String(u),fermat:String(v)});}
let [a,b,c]=heights.map(x=>BigInt(x.height)),off=mod(a+b-c,p),det=mod(4n*a*b-off*off,p);
if(heights.map(x=>x.height).join(",")!=="1,11,8"||det!==2n)throw Error("regulator");
if(heights.map(x=>x.xMod+","+x.yMod+","+x.u+","+x.fermat).join(";")!=="79,118,38,40;16,105,127,92;159,77,55,144")throw Error("residue certificate");
console.log(JSON.stringify({status:"PASS",p:String(p),M,heights,pairing:[String(mod(-2n*a,p)),String(off),String(mod(-2n*b,p))],det:String(det),complexAnalyticRankCertified:false,sha13Certified:false},null,2));

// Exact Gaussian coefficient and primitive rational-scaling checks.
const K=12000, mod=(x,p)=>(x%p+p)%p;
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function jac(x,p){x=mod(x,p);let s=1;while(x){while(x%2===0){x/=2;if(p%8===3||p%8===5)s=-s;}[x,p]=[p,x];if(x%4===3&&p%4===3)s=-s;x%=p;}return p===1?s:0;}
const spf=new Int32Array(K+1);for(let p=2;p<=K;p++)if(!spf[p])for(let n=p;n<=K;n+=p)if(!spf[n])spf[n]=p;
const fixed=210, bad=210*11*13*17;
let full=new Int32Array(K+1),prim=new Int32Array(K+1),fullTw=new Int32Array(K+1),primTw=new Int32Array(K+1),lattice=0;
for(let a=-Math.floor(Math.sqrt(K));a<=Math.sqrt(K);a++)for(let b=-Math.floor(Math.sqrt(K));b<=Math.sqrt(K);b++){
 let n=a*a+b*b;if(n<1||n>K||mod(a,2)!==1||mod(b,2)!==0||mod(a+b,4)!==1||gcd(n,fixed)!==1)continue;
 full[n]+=a;if(gcd(a,b)===1)prim[n]+=a;
 if(gcd(n,bad)===1){let t=n,sign=1;while(t>1){let p=spf[t];sign*=jac(bad,p);t/=p;}fullTw[n]+=a*sign;if(gcd(a,b)===1)primTw[n]+=a*sign;}
 lattice++;
}
let ap=new Map();function coeff(p,e,tw){if(e===0)return 1;if(gcd(p,tw?bad:fixed)>1)return 0;if(!ap.has(p)){let a=0;for(let x=0;x<p;x++)a-=jac(mod(x*(x*x-1),p),p);ap.set(p,a);}let a=ap.get(p)*(tw?jac(bad,p):1),u=1,v=a;for(let j=2;j<=e;j++)[u,v]=[v,a*v-p*u];return v;}
let baseChecks=0,twChecks=0,convChecks=0,primInert=0;
for(let n=1;n<=K;n++){
 let t=n,c=1,d=1,inert=false;while(t>1){let p=spf[t],e=0;while(t%p===0){e++;t/=p;}c*=coeff(p,e,false);d*=coeff(p,e,true);if(p%4===3)inert=true;}
 if(c!==full[n]||d!==fullTw[n])throw Error("Gaussian coefficients "+n);baseChecks++;twChecks++;
 let s=0,v=0;for(let r=1;r*r<=n;r+=2)if(n%(r*r)===0&&gcd(r,fixed)===1){let a=r*(r%4===1?1:-1);s+=a*prim[n/(r*r)];if(gcd(r,bad)===1)v+=a*primTw[n/(r*r)];}
 if(s!==c||v!==d)throw Error("convolution "+n);convChecks+=2;
 if(inert){if(prim[n]!==0||primTw[n]!==0)throw Error("inert primitive");primInert++;}
}
if(lattice!==2618||baseChecks!==12000||twChecks!==12000||convChecks!==24000||primInert!==9337)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",limit:K,latticePoints:lattice,baseChecks,twChecks,convChecks,primInert},null,2));

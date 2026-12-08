// Exact mod-13 jet compression: direct measure, reflected pairs, and CRT.
const p=13,mod=(a,m=p)=>(a%m+m)%m;
function inv(a,m=p){for(let i=1;i<m;i++)if(mod(a*i,m)===1)return i;throw Error("inverse");}
function pow(a,n,m){let r=1;a=mod(a,m);while(n){if(n%2)r=mod(r*a,m);a=mod(a*a,m);n=Math.floor(n/2);}return r;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function jac(a,b){if(b%2===0)throw Error("odd");a=mod(a,b);let s=1;while(a){while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s;}[a,b]=[b,a];if(a%4===3&&b%4===3)s=-s;a%=b;}return b===1?s:0;}
// Integer normalized symbols certified by genus-three-padic-jet-check.mjs.
const M=[1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-1,-2,-1,0,0,0,1,2,1,2,1,0,0,0,-1,-2];
const table=Array.from({length:32},(_,c)=>Array.from({length:32},(_,d)=>gcd(gcd(c,d),32)>1?null:d%2?M[mod(c*inv(d,32),32)]:M[32+mod(d*inv(c,32),32)/2]));
function F(a,b){if(b===0)return 0;if(b<0){a=-a;b=-b;}let prev=[1,0],older=[0,1],v=0;while(b){let k=Math.floor(a/b),cur=[k*prev[0]+older[0],k*prev[1]+older[1]];let det=prev[0]*cur[1]-cur[0]*prev[1];if(Math.abs(det)!==1)throw Error("cf");v+=table[mod(prev[1],32)][mod(cur[1]*det,32)];[older,prev]=[prev,cur];[a,b]=[b,a-k*b];}return v;}
const ell=a=>mod((pow(a,12,169)-1)/13*inv(12));
let results=[];
for(let D of [210,5610]){
 const f=4*D,q=169,L=f*q;let chars=[];for(let j=1;j<f;j+=2){let ch=jac(f,j);if(ch)chars.push([j,ch]);}
 let ap=0;for(let x=0;x<p;x++)ap-=jac(x*(x*x-mod(D,p)**2),p);let ai=inv(mod(ap));
 let c=[0,0,0],corr=[0,0,0],compressed=[0,0,0],single=0,lower=new Map(),sym=0,active=0;
 function twist(a,b){let sum=0;for(let [j,ch] of chars)sum+=ch*F(f*a+j*b,f*b);return mod(sum);}
 for(let a=1;a<q;a++)if(a%13){let k=ell(a),u=twist(a,q),l=a%13;if(!lower.has(l))lower.set(l,twist(l,13));for(let i=0;i<3;i++){let b=i===0?1:i===1?k:k*(k-1)/2;c[i]=mod(c[i]+u*b);corr[i]=mod(corr[i]+lower.get(l)*b);}}
 for(let a=1;a<=84;a++)if(a%13){let k=ell(a);for(let [j,ch] of chars){let t=mod(f*a+j*q,L);if(F(t,L)!==F(L-t,L))throw Error("sym");sym++;let v=ch*F(t,L);for(let i=0;i<3;i++)compressed[i]=mod(compressed[i]+2*v*(i===0?1:i===1?k:k*(k-1)/2));if(k!==0&&k!==1){single=mod(single+2*v*k*(k-1)/2);active++;}}}
 const ef=ell(f),fi=inv(f%q,q),sum=[0,0,0];let crtCount=0;
 for(let t=1;t<L/2;t+=2)if(t%13){let ch=jac(f,t);if(!ch)continue;let k=mod(ell(t)-ef);if(k!==ell(mod(t*fi,q)))throw Error("ell CRT");let v=2*ch*F(t,L);for(let i=0;i<3;i++)sum[i]=mod(sum[i]+v*(i===0?1:i===1?k:k*(k-1)/2));crtCount++;}
 if(corr.some(Boolean)||c.some((x,i)=>x!==compressed[i]||x!==sum[i])||single!==c[2])throw Error("compression");
 let normalized=c.map(x=>mod(x*ai*ai*inv(16)));
 if(ap!==-6||normalized.join(",")!==(D===210?"0,0,7":"0,0,12")||active!==66*chars.length||sym!==78*chars.length||crtCount!==sym)throw Error("certificate");
 results.push({D,f,ap,phi:chars.length,old:c,lowerCorrection:corr,compressed,crt:sum,normalized,active,sym,crtCount});
}
const ray=2n*[3n,5n,11n,17n].reduce((x,p)=>x*(p-1n)*(p-(p%4n===1n?1n:-1n)),1n);
const phi=229821551586051831764443337375579999873778892800000n;
if(ray!==7864320n||ray%13n!==9n||66n*phi!==15168222404679420896453260266788279991669406924800000n)throw Error("counts");
if(mod(9*inv(2)+2*inv(9))!==4)throw Error("CM commutator trace");
console.log(JSON.stringify({status:"PASS",results,ray5610:String(ray),ray5610Mod13:String(ray%13n),largeDirectTerms:String(66n*phi),largeCoefficientComputed:false},null,2));

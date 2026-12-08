// Exact arithmetic certificate for the CM 13-Selmer reduction.
function verify(){
 const D=251398945898609190730856497212413935039366774001970n,m=1773870n,n=169691n,Q0=3n*m*m+n*n,A=-D*D,p=13n;
 const abs=x=>x<0n?-x:x,mod=(a,b=p)=>(a%b+b)%b;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function pow(a,n,m){let r=1n;a=mod(a,m);while(n){if(n%2n)r=r*a%m;a=a*a%m;n/=2n;}return r;}
 // Polynomial operations over Z[i], coefficients in increasing order.
 const z=(a,b=0)=>[BigInt(a),BigInt(b)],addc=(a,b)=>[a[0]+b[0],a[1]+b[1]],mulc=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
 const P=(...a)=>a.map(x=>Array.isArray(x)?x:z(x));
 function addp(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>addc(a[i]||z(0),b[i]||z(0)));}
 function mulp(a,b){let r=Array.from({length:a.length+b.length-1},()=>z(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=addc(r[i+j],mulc(a[i],b[j]));return r;}
 const sc=(a,c)=>a.map(x=>mulc(x,Array.isArray(c)?c:z(c)));
 function power(a,n){let r=P(1);while(n--)r=mulp(r,a);return r;}
 function eq(a,b){let L=Math.max(a.length,b.length);for(let i=0;i<L;i++){let x=a[i]||z(0),y=b[i]||z(0);if(x[0]!==y[0]||x[1]!==y[1])return false;}return true;}
 const X=P(0,1),pi=z(3,2),f=P(1,z(-11,10),z(7,-4),pi),rf=f.slice().reverse(),cf=f.map(a=>[a[0],-a[1]]);
 const psi=P(-1,-6,3),j=P(1,-5,-5,1);
 let num=addp(addp(sc(mulp(mulp(X,P(-1,1)),power(psi,2)),4),sc(mulp(mulp(X,power(P(-1,1),2)),j),-32)),mulp(power(P(1,1),2),power(psi,2)));
 if(!eq(num,mulp(f,cf))||!eq(num,P(1,-22,235,-228,39,26,13)))throw Error("kernel factorization");
 const oneMinus=P(1,-1);
 let sub=addp(addp(sc(power(X,3),4096),sc(mulp(power(X,2),power(oneMinus,2)),z(11264,-10240))),addp(sc(mulp(X,power(oneMinus,4)),z(1792,-1024)),sc(power(oneMinus,6),z(-192,-128))));
 if(!eq(sub,sc(mulp(rf,f),-64)))throw Error("formal parameter polynomial");
 const evalPi=c=>mod(c[0]+5n*c[1]);
 if(mod(5n*5n+1n)||evalPi(pi)||evalPi(z(3,-2))===0n||rf.slice(0,3).some(c=>evalPi(c)))throw Error("Eisenstein");
 if(D%13n===0n||evalPi(z(44,-40))||evalPi(z(112,-64))||mod(64n*D**6n)===0n)throw Error("Eisenstein scaled");
 // Exact rational elliptic arithmetic: x=X/Z^2, y=Y/Z^3.
 function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
 function valid(P){if(P===null)return true;let [x,y,z]=P;return z>0n&&gcd(x,z)===1n&&gcd(y,z)===1n&&y*y===x*x*x+A*x*z**4n;}
 function norm(x,y,z){if(z===0n)return null;let g=gcd(x,z*z),d=isqrt(g);if(d*d!==g||z%d||y%(g*d))throw Error("normalization");x/=g;y/=g*d;z/=d;if(z<0n){z=-z;y=-y;}return [x,y,z];}
 function from(xn,xd,yn,yd){let gx=gcd(xn,xd),gy=gcd(yn,yd);xn/=gx;xd/=gx;yn/=gy;yd/=gy;if(xd<0n){xd=-xd;xn=-xn;}if(yd<0n){yd=-yd;yn=-yn;}let z=isqrt(xd);if(z*z!==xd||z**3n!==yd)throw Error("denom");let p=[xn,yn,z];if(!valid(p))throw Error("point");return p;}
 function dbl(P){if(P===null||P[1]===0n)return null;let [x,y,z]=P,M=3n*x*x+A*z**4n,S=4n*x*y*y,X=M*M-2n*S,Y=M*(S-X)-8n*y**4n;return norm(X,Y,2n*y*z);}
 function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y,z]=P,[a,b,c]=Q,u=x*c*c,v=a*z*z,s=y*c**3n,t=b*z**3n,H=v-u,R=t-s;if(H===0n)return R===0n?dbl(P):null;let X=R*R-H**3n-2n*u*H*H,Y=R*(u*H*H-X)-s*H**3n;return norm(X,Y,H*z*c);}
 function mul(P,k){let R=null;while(k){if(k%2)R=add(R,P);k=Math.floor(k/2);if(k)P=dbl(P);}return R;}
 let P1=from(D*Q0,4n*m*n,D*D,8n*m*m*n*n),B=(m+n)*(3n*m-n),P2=from(-D*Q0,B,2n*D*D,B*B),U=add(P1,P2);
 const factors=[2n,3n,5n,7n,8447n,169691n,1604179n,1943561n,5151919n,5491301n,9468639366181n];
 if(factors.reduce((a,b)=>a*b,1n)!==D||!valid(U))throw Error("D or sum");
 let count=1;for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if(mod(y*y-x*x*x-A*x)===0n)count++;
 if(count!==20||D%p!==7n)throw Error("local count");
 let values=[P1,P2,U].map(L=>{const Z=mul(L,count);if(!Z||!valid(Z)||Z[2]%p)throw Error("formal point");let [x,y,z]=Z,ell=mod(-x*(z/p)*pow(y,p-2n,p));return {A:String(mod(x)),B:String(mod(y)),dOver13:String(mod(z/p)),ell:String(ell)};});
 if(values.map(v=>v.ell).join(",")!=="1,12,0")throw Error("local certificate");
 return {status:"PASS",D:String(D),kernelPolynomialIdentity:true,formalParameterPolynomialIdentity:true,eisensteinAtPi:true,ordinaryPointCount:count,localImages:values,unramifiedCombination:"P1+P2",classGroupComputed:false};
}
console.log(JSON.stringify(verify(),null,2));

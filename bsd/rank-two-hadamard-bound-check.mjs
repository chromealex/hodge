// Unconditional analytic-rank upper bound by Hadamard positivity and exact interval integration.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const S=10n**24n,J=32,K=2048,L=12,Y=1n<<BigInt(L);
 const ceil=(a,b)=>(a+b-1n)/b,rat=(a,b)=>[a*S/b,ceil(a*S,b)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[1],a[1]-b[0]],mul=(a,b)=>[a[0]*b[0]/S,ceil(a[1]*b[1],S)],div=(a,n)=>[a[0]/n,ceil(a[1],n)],scale=(a,n)=>[a[0]*n,a[1]*n];
 function atanInv(n){let a=[0n,0n];for(let j=0;j<32;j++){let t=rat(1n,BigInt(2*j+1)*n**BigInt(2*j+1));a=j%2?sub(a,t):add(a,t);}let r=rat(1n,65n*n**65n);return [a[0],a[1]+r[1]];}
 const pi=sub(scale(atanInv(5n),16n),scale(atanInv(239n),4n));
 function logRatio(a,b){if(a===b)return [0n,0n];let x=a-b,y=a+b,z=[0n,0n];for(let j=0;j<32;j++){let k=BigInt(2*j+1);z=add(z,rat(2n*x**k,k*y**k));}let tail=rat(2n*x**65n*y*y,65n*y**65n*(y*y-x*x));return [z[0],z[1]+tail[1]];}
 const log2=logRatio(2n,1n),logTable=Array.from({length:J+1},(_,j)=>logRatio(BigInt(J+j),BigInt(J)));
 function expNeg(x){let k=0;while(x[1]>S/2n){x=div(x,2n);k++;}let term=[S,S],sum=[S,S],upper;for(let j=1;j<=25;j++){term=div(mul(term,x),BigInt(j));sum=j%2?sub(sum,term):add(sum,term);if(j===24)upper=sum[1];}let out=[sum[0],upper];ok(out[0]>=0n,"negative exp");while(k--)out=mul(out,out);return out;}
 function isqrt(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let b=(a+n/a)/2n;if(b>=a)return a;a=b}}
 function jac(a,b){a=(a%b+b)%b;let s=1;while(a){while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s;}[a,b]=[b,a];if(a%4===3&&b%4===3)s=-s;a%=b;}return b===1?s:0;}
 const floorSigned=(a,b)=>a>=0n?a/b:-ceil(-a,b),ceilSigned=(a,b)=>a>=0n?ceil(a,b):-((-a)/b);
 function one(D,B){
  const c=div(pi,BigInt(2*D));ok(c[0]*BigInt(B)>S,"c lower bound");
  const sp=Array(K+1).fill(0);for(let p=2;p<=K;p++)if(!sp[p])for(let k=p;k<=K;k+=p)if(!sp[k])sp[k]=p;
  let ap={},an=Array(K+1).fill(0);an[1]=1;for(let k=2;k<=K;k++){let p=sp[k],n=k,e=0;while(n%p===0){n/=p;e++;}if(ap[p]===undefined){ap[p]=0;if(D%p!==0){let s=0;for(let x=0;x<p;x++)s+=jac(((x*x%p)*x-D*D*x)%p,p);ap[p]=-s;}}let A=1,C=ap[p];for(let j=2;j<=e;j++)[A,C]=[C,ap[p]*C-(D%p===0?0:p)*A];an[k]=an[n]*C;ok(Number.isSafeInteger(an[k])&&Math.abs(an[k])<=2*k,"coefficient bound");}
  const pos=an.map(x=>BigInt(Math.max(x,0))*S),neg=an.map(x=>BigInt(Math.max(-x,0))*S);
  function endpoint(k,j){let numerator=BigInt(J+j)*(1n<<BigInt(k)),q=expNeg(div(scale(pi,numerator),BigInt(2*D*J)));let pl=0n,ph=0n,nl=0n,nh=0n;for(let i=K;i>=1;i--){pl=(pl+pos[i])*q[0]/S;ph=ceil((ph+pos[i])*q[1],S);nl=(nl+neg[i])*q[0]/S;nh=ceil((nh+neg[i])*q[1],S);}
   const root=isqrt(numerator*S*S/BigInt(J)),sq=[root,root+1n],rec=[S*S/sq[1],ceil(S*S,sq[0])],log=add(scale(log2,BigInt(k)),logTable[j]),diff=sub(sq,rec);
   if(diff[0]<0n)diff[0]=0n;
   return {p:[pl,ph],n:[nl,nh],weights:[add(sq,rec),mul(diff,log)]};}
  let lower=[0n,0n],upper=[0n,0n],cells=0;
  for(let k=0;k<L;k++){let a=endpoint(k,0);for(let j=1;j<=J;j++){let b=endpoint(k,j),fl=b.p[0]-a.n[1],fh=a.p[1]-b.n[0],step=1n<<BigInt(k);for(let w=0;w<2;w++){let l=a.weights[w][0],h=b.weights[w][1];lower[w]+=floorSigned(fl*(fl<0n?h:l)*step,S*BigInt(J));upper[w]+=ceilSigned(fh*(fh<0n?l:h)*step,S*BigInt(J));}a=b;cells++;}}
  const BB=BigInt(B),kk=BigInt(K+1),t1=kk/BB,t2=Y/BB;
  ok(2n*2n**t2<=5n**t2,"tail exp <=1/2");
  const e1=ceil(4n*(BB*kk*kk+2n*BB**2n*kk+2n*BB**3n)*(BB+1n)*2n**t1*S,kk*kk*5n**t1);
  const e2=ceil(16n*(BB*Y**2n+2n*BB**2n*Y+2n*BB**3n)*2n**t2*S,5n**t2);
  lower=lower.map(x=>x-e1-e2);upper=upper.map(x=>x+e1+e2);
  ok(lower[0]>0n&&upper[1]<8n*lower[0],"rank <4");
  return {D,conductor:16*D*D,K,cells,B,Y:String(Y),tailBounds:[String(e1),String(e2)],Lambda:[String(lower[0]),String(upper[0])],LambdaPrime:[String(lower[1]),String(upper[1])],upperBoundScaled:String(ceil(upper[1]*S,2n*lower[0]))};
 }
 return {status:"PASS",scale:String(S),rows:[one(138,88),one(154,99)]};
}
console.log(JSON.stringify(verify(),null,2));

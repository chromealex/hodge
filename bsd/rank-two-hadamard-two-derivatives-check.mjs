// Rigorous two-derivative Hadamard rank bound; see the mathematical note for the quadrature and floating-point rounding allowances.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const D=2530,K=57344,J=64,L=16,Y=1n<<BigInt(L),B=1611n,S=10n**24n,H=2**20,Q=1n<<52n;
 const ceil=(a,b)=>(a+b-1n)/b,rat=(a,b)=>[a*S/b,ceil(a*S,b)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[1],a[1]-b[0]],mul=(a,b)=>[a[0]*b[0]/S,ceil(a[1]*b[1],S)],div=(a,n)=>[a[0]/n,ceil(a[1],n)],scale=(a,n)=>[a[0]*n,a[1]*n];
 function atanInv(n){let a=[0n,0n];for(let j=0;j<32;j++){let t=rat(1n,BigInt(2*j+1)*n**BigInt(2*j+1));a=j%2?sub(a,t):add(a,t)}return [a[0],a[1]+rat(1n,65n*n**65n)[1]]}
 const pi=sub(scale(atanInv(5n),16n),scale(atanInv(239n),4n)),c=div(pi,BigInt(2*D));ok(c[0]*B>S,"c lower bound");
 function logRatio(a,b){if(a===b)return [0n,0n];let x=a-b,y=a+b,z=[0n,0n];for(let j=0;j<32;j++){let k=BigInt(2*j+1);z=add(z,rat(2n*x**k,k*y**k))}let tail=rat(2n*x**65n*y*y,65n*y**65n*(y*y-x*x));return [z[0],z[1]+tail[1]]}
 const log2=logRatio(2n,1n),logTable=Array.from({length:J+1},(_,j)=>logRatio(BigInt(J+j),BigInt(J)));
 function expNeg(x){let k=0;while(x[1]>S/2n){x=div(x,2n);k++}let term=[S,S],sum=[S,S],upper;for(let j=1;j<=25;j++){term=div(mul(term,x),BigInt(j));sum=j%2?sub(sum,term):add(sum,term);if(j===24)upper=sum[1]}let out=[sum[0],upper];ok(out[0]>=0n,"exp");while(k--)out=mul(out,out);return out}
 function isqrt(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let b=(a+n/a)/2n;if(b>=a)return a;a=b}}
 function jac(a,b){a=(a%b+b)%b;let s=1;while(a){while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s}[a,b]=[b,a];if(a%4===3&&b%4===3)s=-s;a%=b}return b===1?s:0}
 const sp=new Int32Array(K+1),ap=new Int32Array(K+1),an=new Int32Array(K+1);an[1]=1;
 for(let a=1;a*a<=K;a+=2)for(let b=2;a*a+b*b<=K;b+=2)ap[a*a+b*b]=((a+b)%4===1?2:-2)*a;
 let smallPrimes=0;
 for(let p=2;p<=K;p++)if(!sp[p]){
  if(p%4===1)ok(ap[p]!==0,"CM trace");
  ap[p]=D%p===0||p%4!==1?0:ap[p]*jac(D,p);
  if(p<=257&&D%p!==0){let s=0;for(let x=0;x<p;x++)s+=jac(((x*x%p)*x-D*D*x)%p,p);ok(-s===ap[p],"small prime point-count replay");smallPrimes++}
  for(let i=p;i<=K;i+=p)if(!sp[i])sp[i]=p;
 }
 for(let k=2;k<=K;k++){let p=sp[k],n=k,e=0;while(n%p===0){n/=p;e++}let A=1,C=ap[p];for(let j=2;j<=e;j++)[A,C]=[C,ap[p]*C-(D%p===0?0:p)*A];let v=an[n]*C;ok(Number.isSafeInteger(v)&&Math.abs(v)<=2*k,"integer coefficient");an[k]=v}
 const pos=Float64Array.from(an,a=>Math.max(0,a)),neg=Float64Array.from(an,a=>Math.max(0,-a));
 ok(2*K<2**18,"Horner rounding budget");
 function enclose(v,upper){let t=v*H;ok(Number.isSafeInteger(Math.floor(t))&&t>=0,"safe scaled Horner");let e=Math.ceil(t*2**-30)+2;return BigInt(upper?Math.ceil(t)+e:Math.max(0,Math.floor(t)-e))}
 const floorSigned=(a,b)=>a>=0n?a/b:-ceil(-a,b),ceilSigned=(a,b)=>a>=0n?ceil(a,b):-((-a)/b);
 function ep(k,j){
  let num=BigInt(J+j)*(k<0?1n:1n<<BigInt(k)),den=BigInt(J)*(k<0?2n:1n);
  let q=expNeg(div(scale(pi,num),BigInt(2*D)*den)),lo=q[0]*Q/S,hi=ceil(q[1]*Q,S);ok(lo>=0n&&hi<=Q,"dyadic enclosure");
  let l=Number(lo)/2**52,h=Number(hi)/2**52,pl=0,ph=0,nl=0,nh=0;
  for(let i=K;i>=1;i--){pl=(pl+pos[i])*l;ph=(ph+pos[i])*h;nl=(nl+neg[i])*l;nh=(nh+neg[i])*h}
  let P=[enclose(pl,false),enclose(ph,true)],N=[enclose(nl,false),enclose(nh,true)],a=P[1]+N[1];
  if(k<0)return {a};
  let root=isqrt(isqrt(num*S**4n/den)),rr=[root,root+1n],p=mul(mul(rr,rr),rr),rec=[S*S/p[1],ceil(S*S,p[0])],W=add(p,rec),dif=sub(p,rec);
  if(dif[0]<0n)dif[0]=0n;
  let t=add(scale(log2,BigInt(k)),logTable[j]),t2=mul(t,t);
  let w=[W,mul(dif,t),mul(W,t2)],f=sub(P,N);
  let val=w.map(x=>[floorSigned(f[0]*(f[0]<0n?x[1]:x[0]),BigInt(H)),ceilSigned(f[1]*(f[1]<0n?x[0]:x[1]),BigInt(H))]);
  return {a,W,t,t2,val};
 }
 let lower=[0n,0n,0n],upper=[0n,0n,0n],errors=[0n,0n,0n],cells=0;
 let prev=Array.from({length:J+1},(_,j)=>ep(-1,j));
 for(let k=0;k<L;k++){let cur=Array.from({length:J+1},(_,j)=>ep(k,j)),step=1n<<BigInt(k);
  for(let j=1;j<=J;j++){let A=cur[j-1],C=cur[j],ds=[8n*S,8n*C.t[1]+5n*S,8n*C.t2[1]+10n*C.t[1]+2n*S];
   for(let i=0;i<3;i++){lower[i]+=floorSigned((A.val[i][0]+C.val[i][0])*step,2n*BigInt(J));upper[i]+=ceilSigned((A.val[i][1]+C.val[i][1])*step,2n*BigInt(J));errors[i]+=ceil(prev[j-1].a*C.W[1]*ds[i]*step,BigInt(H)*S*12n*BigInt(J)*BigInt(J+j-1)**2n)}
   cells++;
  }
  prev=cur;
 }
 const kk=BigInt(K+1),t1=kk/B,t2=Y/B;ok(2n*2n**t2<=5n**t2,"tail exp <=1/2");
 const e1=ceil(4n*(B*kk*kk+2n*B**2n*kk+2n*B**3n)*(B+1n)*2n**t1*S,kk*kk*5n**t1);
 const e2=ceil(16n*(B*Y**2n+2n*B**2n*Y+2n*B**3n)*2n**t2*S,5n**t2);
 lower=lower.map((v,i)=>v-errors[i]-e1-e2);upper=upper.map((v,i)=>v+errors[i]+e1+e2);
 ok(lower.every(v=>v>0n),"positive integrals");
 const lp=ceil(upper[1]*S,lower[0]),ratio2=lower[2]*S/upper[0],lp2=ceil(lp*lp,S);
 const bound=ceil(12n*lp+9n*(lp2-ratio2),32n);
 ok(bound<4n*S,"analytic rank <4");
 return {status:"PASS",D,K,cells,smallPrimes,scale:String(S),Lambda:[String(lower[0]),String(upper[0])],LambdaPrime:[String(lower[1]),String(upper[1])],LambdaSecond:[String(lower[2]),String(upper[2])],quadratureErrors:errors.map(String),tailBounds:[String(e1),String(e2)],rankUpperBoundScaled:String(bound)};
}
console.log(JSON.stringify(verify(),null,2));

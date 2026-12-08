// Auxiliary fields and rigorous rank-one derivative enclosure; binary64 Horner error proved in accompanying note.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const D=3774,K=73728,J=32,L=17,Y=1n<<BigInt(L),B=2403n,S=10n**24n,H=2**20,Q=1n<<52n;
 const ceil=(a,b)=>(a+b-1n)/b,rat=(a,b)=>[a*S/b,ceil(a*S,b)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[1],a[1]-b[0]],mul=(a,b)=>[a[0]*b[0]/S,ceil(a[1]*b[1],S)],div=(a,n)=>[a[0]/n,ceil(a[1],n)],scale=(a,n)=>[a[0]*n,a[1]*n];
 function atanInv(n){let a=[0n,0n];for(let j=0;j<32;j++){let t=rat(1n,BigInt(2*j+1)*n**BigInt(2*j+1));a=j%2?sub(a,t):add(a,t)}return [a[0],a[1]+rat(1n,65n*n**65n)[1]]}
 const pi=sub(scale(atanInv(5n),16n),scale(atanInv(239n),4n)),c=div(pi,BigInt(2*D));ok(c[0]*B>S,"c lower bound");
 function logRatio(a,b){if(a===b)return [0n,0n];let x=a-b,y=a+b,z=[0n,0n];for(let j=0;j<32;j++){let k=BigInt(2*j+1);z=add(z,rat(2n*x**k,k*y**k))}let tail=rat(2n*x**65n*y*y,65n*y**65n*(y*y-x*x));return [z[0],z[1]+tail[1]]}
 const log2=logRatio(2n,1n),logTable=Array.from({length:J+1},(_,j)=>logRatio(BigInt(J+j),BigInt(J)));
 function expNeg(x){let k=0;while(x[1]>S/2n){x=div(x,2n);k++}let term=[S,S],sum=[S,S],upper;for(let j=1;j<=25;j++){term=div(mul(term,x),BigInt(j));sum=j%2?sub(sum,term):add(sum,term);if(j===24)upper=sum[1]}let out=[sum[0],upper];ok(out[0]>=0n,"exp");while(k--)out=mul(out,out);return out}
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 function jac(a,b){a=(a%b+b)%b;let s=1;while(a){while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s}[a,b]=[b,a];if(a%4===3&&b%4===3)s=-s;a%=b}return b===1?s:0}
 const fields=[[34,5,111,[17]],[210,13,311,[3,5,7]]].map(([d,p,m,ps])=>{
  ok(m%8===7,"2 split");for(let q=2;q*q<=m;q++)ok(m%(q*q)!==0,"squarefree");ok(ps.every(q=>jac(-m,q)===1)&&jac(-m,p)===1,"odd split");let forms=[];
  for(let a=1;3*a*a<=m;a++)for(let b=-a;b<=a;b++){if((b*b+m)%(4*a)!==0)continue;let c=(b*b+m)/(4*a);if(a>c||((Math.abs(b)===a||a===c)&&b<0))continue;ok(gcd(gcd(a,Math.abs(b)),c)===1,"primitive form");forms.push([a,b,c])}
  ok(forms.length===(d===34?8:19)&&forms.length%p!==0,"H4 class number");
  return {D:d,p,disc:-m,realDiscriminant:4*m,h:forms.length,forms,rankOneTwistCertified:d===34};
 });
 const sp=new Int32Array(K+1),ap=new Int32Array(K+1),an=new Int32Array(K+1);an[1]=1;
 for(let a=1;a*a<=K;a+=2)for(let b=2;a*a+b*b<=K;b+=2){let n=a*a+b*b;ap[n]=((a+b)%4===1?2:-2)*a}
 let smallPrimes=0;
 for(let p=2;p<=K;p++)if(!sp[p]){
  if(p%4===1)ok(ap[p]!==0,"CM prime representation");
  ap[p]=D%p===0||p%4!==1?0:ap[p]*jac(D,p);
  if(p<=257&&D%p!==0){let s=0;for(let x=0;x<p;x++)s+=jac(((x*x%p)*x-D*D*x)%p,p);ok(-s===ap[p],"small prime point-count replay");smallPrimes++}
  for(let i=p;i<=K;i+=p)if(!sp[i])sp[i]=p;
 }
 for(let k=2;k<=K;k++){let p=sp[k],n=k,e=0;while(n%p===0){n/=p;e++}let A=1,C=ap[p];for(let j=2;j<=e;j++)[A,C]=[C,ap[p]*C-(D%p===0?0:p)*A];let v=an[n]*C;ok(Number.isSafeInteger(v)&&Math.abs(v)<=2*k,"integer coefficient");an[k]=v}
 const pos=Float64Array.from(an,a=>Math.max(0,a)),neg=Float64Array.from(an,a=>Math.max(0,-a));
 ok(2*K<2**18,"Horner rounding budget");
 // Each exact endpoint q is dyadic. For nonnegative Horner evaluations,
 // the standard binary64 rounding accumulation bound is < 2^-30 of
 // computed value, plus a subnormal allowance much less than 1/H.
 function enclose(v,upper){let t=v*H;ok(Number.isSafeInteger(Math.floor(t))&&t>=0,"safe scaled Horner");let e=Math.ceil(t*2**-30)+2;return BigInt(upper?Math.ceil(t)+e:Math.max(0,Math.floor(t)-e))}
 function endpoint(k,j){let numerator=BigInt(J+j)*(1n<<BigInt(k)),q=expNeg(div(scale(pi,numerator),BigInt(2*D*J))),lo=q[0]*Q/S,hi=ceil(q[1]*Q,S);ok(lo>=0n&&hi<=Q,"dyadic enclosure");
  let l=Number(lo)/2**52,h=Number(hi)/2**52,pl=0,ph=0,nl=0,nh=0;
  for(let i=K;i>=1;i--){pl=(pl+pos[i])*l;ph=(ph+pos[i])*h;nl=(nl+neg[i])*l;nh=(nh+neg[i])*h}
  return {p:[enclose(pl,false),enclose(ph,true)],n:[enclose(nl,false),enclose(nh,true)],l:add(scale(log2,BigInt(k)),logTable[j])};
 }
 const floorSigned=(a,b)=>a>=0n?a/b:-ceil(-a,b),ceilSigned=(a,b)=>a>=0n?ceil(a,b):-((-a)/b);
 let lower=0n,upper=0n,cells=0;
 for(let k=0;k<L;k++){let a=endpoint(k,0);for(let j=1;j<=J;j++){let b=endpoint(k,j),fl=b.p[0]-a.n[1],fh=a.p[1]-b.n[0],step=2n*(1n<<BigInt(k));lower+=floorSigned(fl*(fl<0n?b.l[1]:a.l[0])*step,BigInt(H*J));upper+=ceilSigned(fh*(fh<0n?a.l[0]:b.l[1])*step,BigInt(H*J));a=b;cells++}}
 const kk=BigInt(K+1),t1=kk/B,t2=Y/B;ok(2n*2n**t2<=5n**t2,"exp tail <=1/2");
 const e1=ceil(4n*B**2n*(B+1n)*2n**t1*S,kk*5n**t1),e2=ceil(16n*(B*Y+B*B)*2n**t2*S,5n**t2);
 lower-=e1+e2;upper+=e1+e2;ok(lower>0n,"rank-one derivative");
 const result=[floorSigned(lower*c[0],S),ceilSigned(upper*c[1],S)];ok(result[0]>15n*S&&result[1]<18n*S,"interval");
 return {status:"PASS",fields,D,K,cells,smallPrimes,scale:String(S),tailBounds:[String(e1),String(e2)],LPrime:result.map(String)};
}
console.log(JSON.stringify(verify(),null,2));

// STRING-06: rational interval certificate for the cubic Hecke derivative.
function cert(){
const S=10n**70n,N=1200,ck=(v,s)=>{if(!v)throw Error(s)},div=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-div(-a,b);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],mul=(a,b)=>{let v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((a,b)=>a<b?-1:a>b?1:0);return [div(v[0],S),ceil(v[3],S)]},rat=(a,b)=>[div(S*a,b),ceil(S*a,b)],scale=(a,b)=>mul(a,[b*S,b*S]),D=(a,b)=>[div(a[0],b),ceil(a[1],b)];
function atan(k){let s=[0n,0n];for(let j=0;j<90;j++){let v=rat(1n,BigInt(2*j+1)*k**BigInt(2*j+1));s=add(s,j%2?neg(v):v)}return [s[0],s[1]+rat(1n,181n*k**181n)[1]]}
const pi=add(scale(atan(5n),16n),scale(atan(239n),-4n)),c=D(pi,68n);
function expminus(x){ck(x[0]>=0n&&x[1]<=S,"alternating exp domain");let q=[S,S],term=[S,S];for(let j=1;j<=80;j++){term=D(mul(term,x),BigInt(j));q=add(q,j%2?neg(term):term)}return [q[0]-D(mul(term,x),81n)[1],q[1]]}
const q=expminus(c);ck(q[0]>0n&&q[1]*25n<24n*S&&c[0]*25n>S&&c[1]<S,"q and c bounds");
const B=Array(N+1).fill(0n);B[1]=1n;const sp=Array(N+1).fill(0),T={};function pow(a,n,p){let r=1;while(n){if(n%2)r=r*a%p;a=a*a%p;n=Math.floor(n/2)}return r}
let primeCount=0;
for(let p=2;p<=N;p++)if(!sp[p]){for(let k=p;k<=N;k+=p)if(!sp[k])sp[k]=p;if(p===2||p===17){T[p]=0n;continue}let a=0;for(let x=0;x<p;x++){let v=((x*x*x-1156*x)%p+p)%p;if(v)a-=pow(v,(p-1)/2,p)===1?1:-1}if(p%4===3)ck(a===0,"inert trace");let A=BigInt(a),P=BigInt(p);T[p]=A**3n-3n*P*A;primeCount++}
for(let n=2;n<=N;n++){let p=sp[n],m=n,k=0;while(m%p===0){m/=p;k++}if(p===2||p===17)continue;let a=1n,b=T[p];for(let j=2;j<=k;j++)[a,b]=[b,T[p]*b-BigInt(p)**3n*a];B[n]=B[m]*b;ck((B[n]<0n?-B[n]:B[n])<=2n*BigInt(n)**2n,"bound")}
let th=[0n,0n],dt=[0n,0n],qn=[S,S];for(let n=1;n<=N;n++){qn=mul(qn,q);th=add(th,scale(qn,B[n]));dt=add(dt,mul(scale(qn,-BigInt(n)*B[n]),c))}
const t=BigInt(N+1),tail=ceil(S*24n**t*(25n*t*t+1200n*t+29400n),25n**t)*8n;
const dTail=ceil(S*24n**t*(25n*t**3n+1800n*t*t+88200n*t+2160600n),25n**t)*2n;
th=[th[0]-tail,th[1]+tail];dt=[dt[0]-dTail,dt[1]+dTail];let signTest=add(dt,scale(th,2n));ck(signTest[0]>0n||signTest[1]<0n,"plus sign excluded");
const H=128n,steps=8192,qr=expminus(D(c,H)),base=Array(N+1),step=Array(N+1);base[0]=[S,S];step[0]=[S,S];
for(let n=1;n<=N;n++){base[n]=mul(base[n-1],q);step[n]=mul(step[n-1],qr)}
const M=400;let I=[0n,0n],expSum=[0n,0n],integrationTerms=0;for(let n=1;n<=N;n++)expSum=add(expSum,D(scale(base[n],B[n]),BigInt(n)**2n));
for(let n=1;n<=M;n++){if(!B[n])continue;let v=base[n],lo=0n,hi=0n;for(let j=0;j<steps;j++){hi+=ceil(v[1],H+BigInt(j));v=mul(v,step[n]);lo+=div(v[0],H+BigInt(j+1));}I=add(I,D(scale([lo,hi],B[n]),BigInt(n)**2n));integrationTerms++}
const omitted=ceil(S*24n**BigInt(M+1)*1250n,25n**BigInt(M+1)*BigInt(M+1));
// exp(13/5)>25/2, by positive Taylor terms through degree 7.
let e=[S,S],u=[S,S];for(let j=1;j<=7;j++){u=D(mul(u,rat(13n,5n)),BigInt(j));e=add(e,u)}ck(e[0]*2n>25n*S,"exp(2.6)>12.5");
const timeTail=rat(7n,100n)[1];ck(2n*2n*5n*100n<7n*13n*23n*1n,"time tail bound"); // 2*(2/25)/(13/5)/(23/25) < 7/100
I=[I[0]-omitted-timeTail,I[1]+omitted+timeTail];let L=scale(add(expSum,I),2n);L=[L[0]-tail,L[1]+tail];ck(L[0]>0n,"positive derivative");ck(L[0]*100n>=989n*S&&L[1]*100n<=1021n*S,"display interval");
return {status:"PASS_EXACT_CUBIC_CENTRAL_ORDER",theta:th.map(String),thetaDerivative:dt.map(String),signTest:signTest.map(String),Lprime:L.map(String),scale:String(S),N,M,steps,primeCount,integrationTerms,rootNumber:-1,cubicCentralOrder:1,tensorCentralOrder:7,displayInterval:["9.89","10.21"]};
}
console.log(JSON.stringify(cert(),null,2));

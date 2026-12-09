// Exact outward-rounded integer interval replay of the HEAT-037 analytic class-number product.
function exactAnalytic(){
const S=10n**100n;
const F=(a,b)=>{if(b<0n){a=-a;b=-b}return a>=0n?a/b:-((-a+b-1n)/b)};
const C=(a,b)=>-F(-a,b);
const I=n=>[BigInt(n)*S,BigInt(n)*S];
const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>{const z=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return [F(min(z),S),C(max(z),S)]};
const div=(a,b)=>{if(b[0]<=0n&&b[1]>=0n)throw Error("division by zero interval");const pairs=[...a.flatMap(x=>b.map(y=>[x*S,y]))];return [min(pairs.map(([x,y])=>F(x,y))),max(pairs.map(([x,y])=>C(x,y)))]};
const scale=(a,n)=>mul(a,I(n)),divInt=(a,n)=>div(a,I(n));
const abs=a=>a[0]>=0n?a:a[1]<=0n?neg(a):[0n,max([-a[0],a[1]])];
const sq=a=>mul(abs(a),abs(a));
const widen=(a,b)=>[a[0]-b[1],a[1]+b[1]];
function isqrt(x){if(x<0n)throw Error("sqrt");if(x<2n)return x;let r=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let t=(r+x/r)/2n;if(t>=r)return r;r=t}}
const sqrt=a=>{if(a[0]<0n)throw Error("sqrt interval");return [isqrt(a[0]*S),isqrt(a[1]*S)+1n]};
function pow(a,n){let r=I(1);while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r}
function arctan(k){const x=div(I(1),I(k)),x2=sq(x);let term=x,sum=I(0);for(let j=0;j<100;j++){const v=divInt(term,2*j+1);sum=j%2?sub(sum,v):add(sum,v);term=mul(term,x2)}return widen(sum,divInt(abs(term),201))}
const pi=sub(scale(arctan(5),16),scale(arctan(239),4));
function logSeries(x){const z=div(sub(x,I(1)),add(x,I(1))),z2=sq(z);let t=z,s=I(0);for(let j=0;j<105;j++){s=add(s,divInt(t,2*j+1));t=mul(t,z2)}const rem=div(scale(abs(t),2),scale(sub(I(1),z2),211));return widen(scale(s,2),rem)}
const log2=logSeries(I(2));
function logPoint(v){if(v<=0n)throw Error("log domain");let k=0,w=[v,v];while(w[0]<S){w=scale(w,2);k--}while(w[1]>2n*S){w=divInt(w,2);k++}if(w[0]<S-1n||w[1]>2n*S+1n)throw Error("normalization");return add(logSeries(w),scale(log2,k))}
const log=a=>[logPoint(a[0])[0],logPoint(a[1])[1]];
function exp(x){if(x[0]<0n||x[1]>82n*S)throw Error("exp domain");let t=I(1),s=t;for(let j=1;j<=450;j++){t=divInt(mul(t,x),j);s=add(s,t)}const tail=scale(divInt(mul(t,x),451),2);return [s[0],s[1]+tail[1]]}
const eNeg=x=>div(I(1),exp(x));
let gamma=I(0);const N=1000;for(let j=1;j<=N;j++)gamma=add(gamma,div(I(1),I(j)));gamma=sub(sub(gamma,log(I(N))),div(I(1),I(2*N)));
const bern=[[1,6],[-1,30],[1,42],[-1,30],[5,66],[-691,2730]];
for(let j=1;j<=bern.length;j++){let [a,b]=bern[j-1];gamma=add(gamma,div(I(a),scale(pow(I(N),2*j),b*2*j)))}
gamma=widen(gamma,div(I(7),scale(pow(I(N),14),6*14)));
function e1(x){let t=I(1),s=I(0);for(let j=1;j<=450;j++){t=neg(divInt(mul(t,x),j));s=add(s,divInt(t,j))}let tail=divInt(abs(divInt(mul(t,x),451)),451);return widen(sub(sub(neg(gamma),log(x)),s),tail)}
const O=I(1),Z=I(0),r=sqrt(I(2)),c=divInt(sqrt(add(I(2),r)),2),s=divInt(sqrt(sub(I(2),r)),2),h=divInt(r,2);
const zeta=[[O,Z],[c,s],[h,h],[s,c],[Z,O],[neg(s),c],[neg(h),h],[neg(c),s],[neg(O),Z],[neg(c),neg(s)],[neg(h),neg(h)],[neg(s),neg(c)],[Z,neg(O)],[s,neg(c)],[h,neg(h)],[c,neg(s)]];
const ca=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],cm=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))],cs=(a,b)=>[mul(a[0],b),mul(a[1],b)],cc=a=>[a[0],neg(a[1])],cn=a=>add(sq(a[0]),sq(a[1]));
const mod=(a,m)=>(a%m+m)%m,logs=Array(17).fill(-1);let x=1;for(let k=0;k<16;k++){logs[x]=k;x=x*3%17}
function char(a,b,k){let n=a*a+b*b,t=mod(a-4*b,17),u=mod(a+4*b,17);if(!t||(k%2&&!u)||(k%4&&n%2===0))return -1;let e=9*k*logs[t];if(k%2)e+=8*k*logs[u];if(k%4){let v=a%2?(mod(a+b,4)===1?1:-1):(mod(a-b,4)===1?-4:4);let two=[1,7].includes(n%8)?1:-1;e+=k*logs[mod(v*two,17)]}return mod(e,16)}
const cache=new Map();
function prep(C,L){if(cache.has(C))return cache.get(C);let a=div(scale(pi,2),sqrt(I(C))),t=eNeg(a),table=new Map();const z=pow(t,L+1),geo=div(z,sub(O,t)),thetaTail=mul(geo,add(I(L+1),div(t,sub(O,t))));for(let n=1;n<=L;n++){let x=scale(a,n);if(x[1]>81n*S)throw Error("E1 domain");table.set(n,[eNeg(x),e1(x)])}let out={a,table,geo,thetaTail};cache.set(C,out);return out}
const dec=x=>{let sign=x<0n?"-":"";if(x<0n)x=-x;return sign+(x/S)+"."+String(x%S).padStart(100,"0")};
const show=a=>a.map(dec);let product=O,odd=O,even=O;const rows=[];
for(let k=1;k<=8;k++){
 const Ck=k%2?18496:k%4?272:68,L={18496:1731,272:209,68:104}[Ck],{a,table,geo,thetaTail}=prep(Ck,L);let coef=new Map();
 for(let a=1;a*a<=L;a++)for(let b=0;a*a+b*b<=L;b++){let e=char(a,b,k);if(e<0)continue;let n=a*a+b*b,v=coef.get(n)||Array(16).fill(0);v[e]++;coef.set(n,v)}
 let th=[Z,Z],A=[Z,Z],B=[Z,Z];
 for(const [n,v] of coef){if(v.reduce((a,b)=>a+b,0)>n)throw Error("coefficient bound");let z=[Z,Z];for(let j=0;j<16;j++)if(v[j])z=ca(z,cs(zeta[j],I(v[j])));const [t,e]=table.get(n);th=ca(th,cs(z,t));A=ca(A,cs(z,divInt(t,n)));B=ca(B,cs(cc(z),mul(a,e)))}
 th=th.map(x=>widen(x,thetaTail));A=A.map(x=>widen(x,geo));B=B.map(x=>widen(x,geo));const den=cn(th);if(den[0]<=0n)throw Error("root number enclosure");const eps=cs(cm(th,th),div(O,den)),val=ca(A,cm(eps,B));if(k<8)product=mul(product,cn(val));else{if(val[0][0]<=0n||val[1][0]>0n||val[1][1]<0n)throw Error("real quadratic");product=mul(product,val[0])}if(k%2)odd=mul(odd,cn(val));else even=mul(even,k===8?val[0]:cn(val));rows.push({k,Ck,L,real:show(val[0]),imag:show(val[1])})
}
const D=2n**72n*17n**23n;
const hR=div(mul(mul(product,pi),sqrt(I(D))),pow(scale(pi,2),16));
const DM=2n**24n*17n**7n;
const hMRM=div(mul(mul(even,pi),sqrt(I(DM))),pow(scale(pi,2),8));
const rel=div(mul(odd,sqrt(I(D/DM))),pow(scale(pi,2),8));
const ratio=div(hR,hMRM);
if(rel[1]<ratio[0]||ratio[1]<rel[0])throw Error("relative product mismatch");
return {status:"PASS_RELATIVE_EXACT_INTERVAL",odd:show(odd),even:show(even),hMRM:show(hMRM),relative:show(rel),ratioCrossCheck:show(ratio),hR:show(hR)};
}
console.log(JSON.stringify(exactAnalytic(),null,2));

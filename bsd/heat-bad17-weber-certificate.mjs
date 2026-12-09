// Exact Weber norm-unit certificate. Uses inherited certified relative analytic product.
function verify(){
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

const mod=(a,m)=>(a%m+m)%m,logs=Array(17).fill(-1);let x=1;for(let k=0;k<16;k++){logs[x]=k;x=x*3%17}
function char(a,b,k){let n=a*a+b*b,t=mod(a-4*b,17),u=mod(a+4*b,17);if(!t||(k%2&&!u)||(k%4&&n%2===0))return -1;let e=9*k*logs[t];if(k%2)e+=8*k*logs[u];if(k%4){let v=a%2?(mod(a+b,4)===1?1:-1):(mod(a-b,4)===1?-4:4);let two=[1,7].includes(n%8)?1:-1;e+=k*logs[mod(v*two,17)]}return mod(e,16)}

const O=I(1),Z=I(0),N=68;
const check=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const reps=[],counts=Array(16).fill(0);
for(let a=0;a<N;a++)for(let b=0;b<N;b++){
 if(gcd(a*a+b*b,N)!==1)continue;
 const orb=[[a,b],[mod(-b,N),a],[mod(-a,N),mod(-b,N)],[b,mod(-a,N)]].map(([x,y])=>x*N+y);
 if(a*N+b!==Math.min(...orb))continue;
 const e=char(a,b,1);check(e>=0,"character");reps.push([a,b,e]);counts[e]++}
check(reps.length===512&&counts.every(x=>x===32),"ray class cosets");
const base=eNeg(divInt(pi,34)),pw=[O];for(let j=1;j<=2108;j++)pw.push(mul(pw[j-1],base));
function cos(x){let t=O,s=O,x2=sq(x);for(let n=1;n<=90;n++){t=neg(divInt(mul(t,x2),(2*n-1)*2*n));s=add(s,t)}return widen(s,abs(divInt(mul(t,x2),181*182)))}
const cs=Array.from({length:68},(_,a)=>cos(divInt(scale(pi,Math.min(a,68-a)),34)));
function factor(k,c,sign){const t=pw[k],v=add(add(O,scale(mul(t,c),2*sign)),sq(t));check(v[0]>0n,"zero theta factor");return v}
const tail=div(scale(pw[2040],64),sub(O,pw[68]));
check(pw[2040][1]*2n<S,"tail domain");
const W=Array.from({length:16},()=>Z);
for(let [a,b,e] of reps){b=Math.min(b,68-b);let c=cs[a],num=O,den=factor(b,c,-1);
 for(let n=1;n<=30;n++){let j=34*(2*n-1),k=68*n;num=mul(num,mul(factor(j-b,c,1),factor(j+b,c,1)));den=mul(den,mul(factor(k-b,c,-1),factor(k+b,c,-1)))}
 const w=widen(sub(scale(log(div(num,den)),4),divInt(scale(pi,8*b),68)),tail);W[e]=add(W[e],w)}
const U=W.map((v,i)=>sub(v,W[(i+8)%16]));
function det(A){A=A.map(r=>r.map(v=>v.slice()));let D=O;for(let k=0;k<A.length;k++){let j=k;for(let i=k+1;i<A.length;i++)if(abs(A[i][k])[0]>abs(A[j][k])[0])j=i;check(abs(A[j][k])[0]>0n,"pivot");if(j!==k){[A[j],A[k]]=[A[k],A[j]];D=neg(D)}let p=A[k][k];D=mul(D,p);for(let i=k+1;i<A.length;i++){let f=div(A[i][k],p);for(let j=k+1;j<A.length;j++)A[i][j]=sub(A[i][j],mul(f,A[k][j]))}}return abs(D)}
const R=det(Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>U[(i+j)%16])));
check(R[0]>0n,"independence");
function dec(x){let sign=x<0n?"-":"";if(x<0n)x=-x;return sign+(x/S)+"."+String(x%S).padStart(100,"0")}
function parse(s){let [a,b]=s.split(".");return BigInt(a)*S+BigInt(b.padEnd(100,"0"))}
const A=[parse("56960142036.21202008331920021842"),parse("56960142036.21202008331920021934")],ratio=div(A,R),Umax=C(R[1]*128n*24n,27n*S),d=2n**24n;
const err=max(ratio.map(x=>abs([x*d-S,x*d-S])[1]));
check(err*Umax<S,"rational separation failed");
// Exact finite-field reduction on E1 at a degree-one prime; no approximate log.
const l=1454249n,m=4913n,md=x=>(x%l+l)%l;
for(let p=2n;p*p<=l;p++)check(l%p!==0n,"not prime");
function fp(a,n){let r=1n;a=md(a);while(n){if(n%2n)r=md(r*a);a=md(a*a);n/=2n}return r}
const inv=x=>{check(md(x)!==0n,"zero inverse");return fp(x,l-2n)};
const ii=286576n,Q=[589042n,159709n];check(md(ii*ii)===l-1n&&md(Q[1]**2n-Q[0]**3n+Q[0])===0n,"point or CM root");
function ea(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[X,Y]=Q;if(x===X&&md(y+Y)===0n)return null;let t=x===X?md((3n*x*x-1n)*inv(2n*y)):md((Y-y)*inv(X-x));let u=md(t*t-x-X);return [u,md(t*(x-u)-y)]}
function em(n,P){if(n<0)return em(-n,P?[P[0],md(-P[1])]:null);let R=null;while(n){if(n%2)R=ea(R,P);P=ea(P,P);n=Math.floor(n/2)}return R}
function cm(a,b,P){return ea(em(a,P),em(b,P?[md(-P[0]),md(ii*P[1])]:null))}
check(em(68,Q)===null&&[[34,-34],[4,-16],[4,16]].every(([a,b])=>cm(a,b,Q)!==null),"not primitive Gaussian torsion");
const WF=Array(16).fill(1n);for(let [a,b,e] of reps){let T=cm(a,b,Q);check(T&&T[0]!==0n,"bad Weber value");WF[e]=md(WF[e]*T[0]*T[0])}
check((l-1n)%m===0n,"mod 4913 not available");
let h=1n;for(let g=2n;h===1n;g++){let x=fp(g,(l-1n)/m);if(fp(x,m/17n)!==1n)h=x}
const dl=new Map();let w=1n;for(let j=0;j<4913;j++){check(!dl.has(w),"log duplicate");dl.set(w,j);w=md(w*h)}check(w===1n,"log order");
let r=WF.map((x,j)=>dl.get(fp(md(x*inv(WF[(j+8)%16])),(l-1n)/m)));
check(r.every((v,j)=>Number.isInteger(v)&&(v+r[(j+8)%16])%4913===0),"relative residue");
const zeta=802n;check(zeta**8n%m===m-1n&&zeta**16n%m===1n,"root order");
let dft=Array.from({length:8},(_,i)=>Number(r.slice(0,8).reduce((s,v,j)=>(s+BigInt(v)*zeta**BigInt((2*i+1)*j))%m,0n)));
const v17=x=>{if(!x)return 3;let n=0;while(x%17===0){x/=17;n++}return n};
const valuations=dft.map(v17),total=valuations.reduce((a,b)=>a+b,0);
check(total<=2,"minor not certified");
// Independent direct determinant of actual residue matrix, via exact Bareiss elimination.
let M=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>BigInt(r[(i+j)%16]))),prev=1n,sgn=1n;
for(let k=0;k<7;k++){let j=k;while(j<8&&M[j][k]===0n)j++;check(j<8,"zero determinant");if(j!==k){[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}
 let pivot=M[k][k];for(let i=k+1;i<8;i++){for(let t=k+1;t<8;t++){let n=pivot*M[i][t]-M[i][k]*M[k][t];check(n%prev===0n,"Bareiss division");M[i][t]=n/prev}M[i][k]=0n}prev=pivot}
let minor=((sgn*M[7][7])%m+m)%m;
check(minor!==0n&&v17(Number(minor))===total,"DFT and direct minor disagree");
return {status:"PASS_EXACT_WEBER_RELATIVE_CERTIFICATE",cosets:counts,R:R.map(dec),ratio:ratio.map(dec),indexBound:Umax.toString(),rational:"1/16777216",prime:l.toString(),point:Q.map(String),i:ii.toString(),logGenerator:h.toString(),logs:r,DFT:dft,valuations,minorMod4913:minor.toString(),classNumber17ValuationUpper:total};
}
console.log(JSON.stringify(verify(),null,2));

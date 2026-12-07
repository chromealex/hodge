function primes(n){const out=[];for(let p=2;p<=n;p++)if(out.every(q=>q*q>p||p%q!==0))out.push(p);return out}

function factorSquarefree(n){if(!Number.isSafeInteger(n)||n<1||n>1000000)throw Error("n must be a positive squarefree integer <= 1000000");let v=n,ps=[];for(let p=2;p*p<=v;p++){if(v%p===0){v/=p;ps.push(p);if(v%p===0)throw Error("n must be squarefree")}}if(v>1)ps.push(v);return ps}

function leg(a,p){let x=BigInt(((a%p)+p)%p),e=BigInt((p-1)/2),r=1n,m=BigInt(p);if(!x)throw Error("nonunit Legendre argument");while(e){if(e&1n)r=r*x%m;x=x*x%m;e>>=1n}return r===1n?0:1}

function gf2Rank(rows){const basis=new Map();for(let x of rows){while(x){const i=x.toString(2).length-1;if(basis.has(i))x^=basis.get(i);else{basis.set(i,x);break}}}return basis.size}

function monsky(n){const ps=factorSquarefree(n).filter(p=>p!==2),k=ps.length;const A=ps.map((p,i)=>ps.map((q,j)=>i===j?0:leg(q,p)));for(let i=0;i<k;i++)A[i][i]=A[i].reduce((x,y)=>x^y,0);const d=(a,i,j)=>i===j?leg(a,ps[i]):0;const rows=[];for(let i=0;i<2*k;i++){let bits=0n;for(let j=0;j<2*k;j++){const u=i%k,v=j%k;let x;if(n%2){x=i<k&&j<k?A[u][v]^d(-2,u,v):i>=k&&j>=k?A[u][v]^d(2,u,v):d(2,u,v)}else{x=i<k&&j<k?d(2,u,v):i<k&&j>=k?A[u][v]^d(2,u,v):i>=k&&j<k?A[v][u]^d(2,u,v):d(-1,u,v)}if(x)bits|=1n<<BigInt(j)}rows.push(bits)}return {primes:ps,matrix:rows.map(r=>Array.from({length:2*k},(_,j)=>Number(r>>BigInt(j)&1n))),upper:2*k-gf2Rank(rows)}}

function squareMask(v,ps){if(v===0n)throw Error("zero squareclass");let mask=v<0n?1n:0n;v=v<0n?-v:v;for(let i=0;i<ps.length;i++){const p=BigInt(ps[i]);while(v%p===0n){mask^=1n<<BigInt(i+1);v/=p}}let s=0n,h=1n;while(h*h<=v)h*=2n;while(h-s>1n){const m=(h+s)/2n;if(m*m<=v)s=m;else h=m}if(s*s!==v)throw Error("squareclass outside allowed primes");return mask}

function kummer(n,P){const ps=[...new Set([2,...factorSquarefree(n)])],N=BigInt(n),[a,b,c]=P.map(BigInt);if(b<=0n||c*c!==a*a*a-N*N*a*b*b*b*b)throw Error("invalid point (x=a/b², y=c/b³)");const B=b*b;const x=a===0n?-N*N:a;const z=a===N*B?2n*N*N:a-N*B;const shift=BigInt(ps.length+1);return squareMask(x,ps)|(squareMask(z,ps)<<shift)}

function certificate(n,points){const rows=[kummer(n,[0,1,0]),kummer(n,[n,1,0]),...points.map(p=>kummer(n,p))],lower=gf2Rank(rows)-2,upper=monsky(n).upper;if(lower<0||lower>upper)throw Error("inconsistent rank certificate");return {n,lower,upper,sha2Dimension:lower===upper?0:null,kummerRows:rows.map(String),monsky:monsky(n).matrix}}

function ap(n,p){n%=p;const sq=new Uint32Array(p);for(let y=0;y<p;y++)sq[y*y%p]++;let a=p;for(let x=0;x<p;x++){const f=((x*x*x-n*n*x)%p+p)%p;a-=sq[f]}return a}

function coeff(n,M){factorSquarefree(n);if(n>1000000||M>10000||M<1||!Number.isInteger(M))throw Error("coefficient range unsupported");const a=Array(M+1).fill(0);a[1]=1;for(const p of primes(M)){if(2*n%p===0)continue;const b=ap(n,p);for(let q=p,v=b,w=1;q<=M;q*=p){for(let j=1;j*q<=M;j++)if(j%p!==0)a[j*q]=a[j]*v;[v,w]=[b*v-p*w,v]}}return a}

function rank34Analytic(){
const S=10n**18n,H=8,M=320,T=256;
const floor=(n,d)=>n>=0n?n/d:(n-d+1n)/d,ceil=(n,d)=>-floor(-n,d);
const mul=(a,b,up)=>up?ceil(a*b,S):floor(a*b,S);
const pow=(a,k,up)=>{let r=S;for(let i=0;i<k;i++)r=mul(r,a,up);return r};
// 157/50 < pi < 22/7. Alternating Taylor bounds for exp(-pi/(68H)).
const d=7n*68n*BigInt(H),u=22n,e=50n*68n*BigInt(H),v=157n;
const qlo=floor(S*(6n*d**3n-6n*u*d*d+3n*u*u*d-u**3n),6n*d**3n);
const qhi=ceil(S*(2n*e*e-2n*v*e+v*v),2n*e*e);
const series=(a,b)=>{const x=a-b,y=a+b;let l=0n;for(let i=0;i<12;i++){const k=BigInt(2*i+1);l+=floor(2n*S*x**k,y**k*k)}return [l,l+12n+ceil(9n*S,100n*3n**25n)]};
const log2=series(2n,1n);
const logs=(j)=>{let a=BigInt(j),b=BigInt(H),k=0n;while(a>=2n*b){b*=2n;k++}const [l,u]=series(a,b);return [mul(l+k*log2[0],l+k*log2[0],false),mul(u+k*log2[1],u+k*log2[1],true)]};
const a=coeff(34,M),terms=[];for(let m=1;m<=M;m++)if(a[m]){const l=pow(qlo,m,false),u=pow(qhi,m,true);terms.push({a:BigInt(a[m]),l,u,el:pow(l,H,false),eu:pow(u,H,true)})}
let low=0n,high=0n,L=logs(H);for(let j=H;j<T*H;j++){const R=logs(j+1);let f=0n,g=0n;for(const z of terms){const nl=mul(z.el,z.l,false),nu=mul(z.eu,z.u,true);f+=z.a*(z.a>0n?nl:z.eu);g+=z.a*(z.a>0n?z.eu:nl);z.el=nl;z.eu=nu}low+=mul(f,f>=0n?L[0]:R[1],false);high+=mul(g,g>=0n?R[1]:L[0],true);L=R}
low=floor(low,BigInt(H));high=ceil(high,BigInt(H));
// |a_m|<=2m, log(t)^2<=t, c>1/22, exp(-1/22)<22/23.
const p=22n,q=23n;
const tailM=ceil(S*44n*23n*q*p**BigInt(M+1),q**BigInt(M+1)); 
const tailT=ceil(S*44n*BigInt(T+22)*p**BigInt(T),q**BigInt(T)-p**BigInt(T));
const tail=tailM+tailT;return {integralLower:floor(low-tail,S).toString(),integralUpper:ceil(high+tail,S).toString(),tailUpper:ceil(tail*1000n,S).toString()+"/1000",positive:low>tail,terms:M,cutoff:T,stepsPerUnit:H};
}

function selftest(){
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({actual:a,expected:b}))};
eq(certificate(1,[]).lower,0);eq(certificate(1,[]).upper,0);eq(certificate(5,[[-4,1,6]]).lower,1);eq(certificate(5,[[-4,1,6]]).upper,1);eq(certificate(6,[[-3,1,9]]).lower,1);eq(certificate(6,[[-3,1,9]]).upper,1);
const r=certificate(34,[[-16,1,120],[-2,1,48]]);eq([r.lower,r.upper,r.sha2Dimension],[2,2,0]);
const r41=certificate(41,[[-64,5,8184],[18081,20,1023729]]);eq([r41.lower,r41.upper],[2,2]);
eq(coeff(34,29).slice(1),[1,0,0,0,-2,0,0,0,-3,0,0,0,-6,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,0,-10]);
for(const n of [1,5,6,34,41])for(const p of primes(101).filter(p=>2*n%p!==0)){let count=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((y*y-x*x*x+n*n*x)%p===0)count++;eq(ap(n,p),p+1-count)}
eq(ap(999983,9973),-114);const analytic=rank34Analytic();eq(analytic.positive,true);return {rank34:r,rank41:r41,analytic,tests:"PASS"};
}

export {monsky,certificate,coeff,rank34Analytic,selftest};

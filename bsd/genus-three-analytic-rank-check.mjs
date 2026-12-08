// Rigorous interval certificate for E_210; see theory-constructive-genus-three-analytic-rank.md.
const S=10n**24n;
const ceil=(a,b)=>(a+b-1n)/b,rat=(a,b)=>[a*S/b,ceil(a*S,b)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[1],a[1]-b[0]],mul=(a,b)=>[a[0]*b[0]/S,ceil(a[1]*b[1],S)],div=(a,n)=>[a[0]/n,ceil(a[1],n)],scale=(a,n)=>[a[0]*n,a[1]*n];
function atanInv(n){let a=[0n,0n];for(let j=0;j<32;j++){let t=rat(1n,BigInt(2*j+1)*n**BigInt(2*j+1));a=j%2?sub(a,t):add(a,t);}let r=rat(1n,65n*n**65n);return [a[0],a[1]+r[1]];}
const pi=sub(scale(atanInv(5n),16n),scale(atanInv(239n),4n));
function logRatio(a,b){if(a===b)return [0n,0n];let x=a-b,y=a+b,z=[0n,0n];for(let j=0;j<32;j++){let k=BigInt(2*j+1);z=add(z,rat(2n*x**k,k*y**k));}let tail=rat(2n*x**65n*y*y,65n*y**65n*(y*y-x*x));return [z[0],z[1]+tail[1]];}
const log2=logRatio(2n,1n),logTable=Array.from({length:33},(_,j)=>logRatio(32n+BigInt(j),32n));
function expNeg(x){let k=0;while(x[1]>S/2n){x=div(x,2n);k++;}let term=[S,S],sum=[S,S],upper;for(let j=1;j<=25;j++){term=div(mul(term,x),BigInt(j));sum=j%2?sub(sum,term):add(sum,term);if(j===24)upper=sum[1];}let out=[sum[0],upper];if(out[0]<0n)throw Error("negative exp");while(k--)out=mul(out,out);return out;}
function jac(a,b){a=(a%b+b)%b;let s=1;while(a){while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s;}[a,b]=[b,a];if(a%4===3&&b%4===3)s=-s;a%=b;}return b===1?s:0;}
const odd=[3,5,7],bit=(a,b)=>+(jac(a,b)===-1);let J=odd.map((q,i)=>odd.map((r,j)=>i===j?0:bit(r,q)));for(let i=0;i<3;i++)J[i][i]=J[i].reduce((a,b)=>a^b,0);let M=Array.from({length:6},()=>Array(6).fill(0));for(let i=0;i<3;i++){M[i][i]=bit(2,odd[i]);M[3+i][3+i]=bit(-1,odd[i]);for(let j=0;j<3;j++)M[i][3+j]=M[3+j][i]=J[i][j]^(i===j?bit(2,odd[i]):0);}
let R=M.map(x=>x.slice()),rank=0;for(let j=0;j<6;j++){let i=rank;while(i<6&&!R[i][j])i++;if(i===6)continue;[R[i],R[rank]]=[R[rank],R[i]];for(let k=0;k<6;k++)if(k!==rank&&R[k][j])for(let t=j;t<6;t++)R[k][t]^=R[rank][t];rank++;}
if(rank!==4)throw Error("Monsky rank");
if(11025n**2n!==(-735n)**3n+44100n*735n*16n||9800n**2n!==490n**3n-44100n*490n)throw Error("point identities");
let counts=[0,0];for(let x=-5;x<=5;x++)for(let y=-10;y<=10;y++)for(let z=-3;z<=3;z++)if(4*x*x+y*y+8*z*z===105)counts[Math.abs(z)%2]++;
if(counts[0]!==8||counts[1]!==8)throw Error("Tunnell counts");
const K=4096,sp=Array(K+1).fill(0);for(let p=2;p<=K;p++)if(!sp[p])for(let k=p;k<=K;k+=p)if(!sp[k])sp[k]=p;
let ap={},an=Array(K+1).fill(0);an[1]=1;for(let k=2;k<=K;k++){let p=sp[k],n=k,e=0;while(n%p===0){n/=p;e++;}if(ap[p]===undefined){ap[p]=0;if(210%p!==0){let s=0;for(let x=0;x<p;x++)s+=jac(((x*x%p)*x-44100*x)%p,p);ap[p]=-s;}}let A=1,B=ap[p];for(let j=2;j<=e;j++)[A,B]=[B,ap[p]*B-(210%p===0?0:p)*A];an[k]=an[n]*B;if(!Number.isSafeInteger(an[k])||Math.abs(an[k])>2*k)throw Error("coefficient bound");}
const pos=an.map(x=>BigInt(Math.max(x,0))*S),neg=an.map(x=>BigInt(Math.max(-x,0))*S);
function endpoint(k,j){let numerator=BigInt(32+j)*(1n<<BigInt(k)),q=expNeg(div(scale(pi,numerator),420n*32n));let pl=0n,ph=0n,nl=0n,nh=0n;for(let i=K;i>=1;i--){pl=(pl+pos[i])*q[0]/S;ph=ceil((ph+pos[i])*q[1],S);nl=(nl+neg[i])*q[0]/S;nh=ceil((nh+neg[i])*q[1],S);}let l=add(scale(log2,BigInt(k)),logTable[j]);return {p:[pl,ph],n:[nl,nh],l:mul(l,l)};}
const floorSigned=(a,b)=>a>=0n?a/b:-ceil(-a,b),ceilSigned=(a,b)=>a>=0n?ceil(a,b):-((-a)/b);
let lower=0n,upper=0n,cells=0;
for(let k=0;k<12;k++){let a=endpoint(k,0);for(let j=1;j<=32;j++){let b=endpoint(k,j),fl=b.p[0]-a.n[1],fh=a.p[1]-b.n[0],l=a.l[0],h=b.l[1],lo=fl*(fl<0n?h:l),hi=fh*(fh<0n?l:h),step2=2n*(1n<<BigInt(k));lower+=floorSigned(lo*step2,S*32n);upper+=ceilSigned(hi*step2,S*32n);a=b;cells++;}}
let eNumer=2n**29n,eDenom=5n**29n;
let coeffTailNum=8n*140n**3n*141n*eNumer,coeffTailDen=4097n**2n*eDenom;
let yTailNum=16n*(140n*4096n**2n+2n*140n**2n*4096n+2n*140n**3n)*eNumer,yTailDen=eDenom;
if(2n*coeffTailNum>=coeffTailDen||2n*yTailNum>=yTailDen)throw Error("tail");
lower-=S;upper+=S;
if(lower<=4364n*S||upper>=4657n*S)throw Error("bounds");
const c=div(pi,420n),l2lo=lower*c[0]/S,l2hi=ceil(upper*c[1],S);
if(l2lo<=32n*S||l2hi>=35n*S)throw Error("L'' bounds");
console.log(JSON.stringify({status:"PASS",D:210,conductor:705600,monskyRank:rank,tunnellCounts:counts,cells,coefficients:K,pi:pi.map(String),Lambda2:[String(lower),String(upper)],L2:[String(l2lo),String(l2hi)],scale:String(S)},null,2));

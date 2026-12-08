// Rigorous interval certificate and falsification of uniform positivity at D=226.
function verify(){
 const S=10n**24n,D=226,K=4096,B=8192,J=64;
 const ceil=(a,b)=>(a+b-1n)/b,rat=(a,b)=>[a*S/b,ceil(a*S,b)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[1],a[1]-b[0]],mul=(a,b)=>[a[0]*b[0]/S,ceil(a[1]*b[1],S)],div=(a,n)=>[a[0]/n,ceil(a[1],n)],scale=(a,n)=>[a[0]*n,a[1]*n];
 function atanInv(n){let a=[0n,0n];for(let j=0;j<32;j++){let t=rat(1n,BigInt(2*j+1)*n**BigInt(2*j+1));a=j%2?sub(a,t):add(a,t);}let r=rat(1n,65n*n**65n);return [a[0],a[1]+r[1]];}
 const pi=sub(scale(atanInv(5n),16n),scale(atanInv(239n),4n));
 function logRatio(a,b){if(a===b)return [0n,0n];let x=a-b,y=a+b,z=[0n,0n];for(let j=0;j<32;j++){let k=BigInt(2*j+1);z=add(z,rat(2n*x**k,k*y**k));}let tail=rat(2n*x**65n*y*y,65n*y**65n*(y*y-x*x));return [z[0],z[1]+tail[1]];}
 const log2=logRatio(2n,1n),logTable=Array.from({length:J+1},(_,j)=>logRatio(BigInt(J+j),BigInt(J)));
 function expNeg(x){let k=0;while(x[1]>S/2n){x=div(x,2n);k++;}let term=[S,S],sum=[S,S],upper;for(let j=1;j<=25;j++){term=div(mul(term,x),BigInt(j));sum=j%2?sub(sum,term):add(sum,term);if(j===24)upper=sum[1];}let out=[sum[0],upper];if(out[0]<0n)throw Error("negative exp");while(k--)out=mul(out,out);return out;}
 function jac(a,b){a=(a%b+b)%b;let s=1;while(a){while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s;}[a,b]=[b,a];if(a%4===3&&b%4===3)s=-s;a%=b;}return b===1?s:0;}
 const sp=Array(K+1).fill(0);for(let p=2;p<=K;p++)if(!sp[p])for(let k=p;k<=K;k+=p)if(!sp[k])sp[k]=p;
 let ap={},an=Array(K+1).fill(0);an[1]=1;for(let k=2;k<=K;k++){let p=sp[k],n=k,e=0;while(n%p===0){n/=p;e++;}if(ap[p]===undefined){ap[p]=0;if(D%p!==0){let s=0;for(let x=0;x<p;x++)s+=jac(((x*x%p)*x-D*D*x)%p,p);ap[p]=-s;}}let A=1,C=ap[p];for(let j=2;j<=e;j++)[A,C]=[C,ap[p]*C-(D%p===0?0:p)*A];an[k]=an[n]*C;if(!Number.isSafeInteger(an[k])||Math.abs(an[k])>2*k)throw Error("coefficient bound");}
 const pos=an.map(x=>BigInt(Math.max(x,0))*S),neg=an.map(x=>BigInt(Math.max(-x,0))*S);
 function endpoint(k,j){let numerator=BigInt(J+j)*(1n<<BigInt(k)),q=expNeg(div(scale(pi,numerator),BigInt(2*D*J)));let pl=0n,ph=0n,nl=0n,nh=0n;for(let i=K;i>=1;i--){pl=(pl+pos[i])*q[0]/S;ph=ceil((ph+pos[i])*q[1],S);nl=(nl+neg[i])*q[0]/S;nh=ceil((nh+neg[i])*q[1],S);}let l=add(scale(log2,BigInt(k)),logTable[j]);return {p:[pl,ph],n:[nl,nh],l:mul(l,l)};}
 const floorSigned=(a,b)=>a>=0n?a/b:-ceil(-a,b),ceilSigned=(a,b)=>a>=0n?ceil(a,b):-((-a)/b);
 let lower=0n,upper=0n,cells=0;
 for(let k=0;k<13;k++){let a=endpoint(k,0);for(let j=1;j<=J;j++){let b=endpoint(k,j),fl=b.p[0]-a.n[1],fh=a.p[1]-b.n[0],l=a.l[0],h=b.l[1],lo=fl*(fl<0n?h:l),hi=fh*(fh<0n?l:h),step2=2n*(1n<<BigInt(k));lower+=floorSigned(lo*step2,S*BigInt(J));upper+=ceilSigned(hi*step2,S*BigInt(J));a=b;cells++;}}
 const c=div(pi,452n);if(c[0]*145n<=S)throw Error("c");
 let eNumer=2n**28n,eDenom=5n**28n;
 let coeffTailNum=8n*145n**3n*146n*eNumer,coeffTailDen=4097n**2n*eDenom;
 let yTailNum=16n*(145n*8192n**2n+2n*145n**2n*8192n+2n*145n**3n)*2n**56n,yTailDen=5n**56n;
 if(2n*coeffTailNum>=coeffTailDen||2n*yTailNum>=yTailDen)throw Error("tail");
 lower-=S;upper+=S;
 const l2lo=floorSigned(lower*(lower<0n?c[1]:c[0]),S),l2hi=ceilSigned(upper*(upper<0n?c[0]:c[1]),S);
 const q=rat(491n,500n);let g=[0n,0n];for(let i=K;i>=1;i--){let a=rat(BigInt(Math.abs(an[i])),BigInt(i));if(an[i]<0)a=[-a[1],-a[0]];let b=add(g,a);let v=[b[0]*q[0],b[0]*q[1],b[1]*q[0],b[1]*q[1]].sort((a,b)=>a<b?-1:a>b?1:0);g=[floorSigned(v[0],S),ceilSigned(v[3],S)];}
 const tail=ceil(2n*500n*491n**BigInt(K+1)*S,9n*500n**BigInt(K+1));
 g=[g[0]-tail,g[1]+tail];
 if(q[1]>=expNeg(c)[0]||g[1]>=0n||l2lo<=0n&&l2hi>=0n)throw Error("inconclusive");
 const ps=[[-98n,2016n],[6498n,523488n]];
 for(let [x,y] of ps)if(y*y!==x*x*x-226n**2n*x)throw Error("point");
 if(jac(2,113)!==1||jac(-1,113)!==1)throw Error("Monsky");
 return {status:"PASS",D,cells,K,scale:String(S),GoverY:g.map(String),L2:[String(l2lo),String(l2hi)],points:ps.map(r=>r.map(String))};
}
console.log(JSON.stringify(verify(),null,2));

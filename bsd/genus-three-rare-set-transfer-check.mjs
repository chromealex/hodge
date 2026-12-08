// Exact finite likelihood-ratio identities; no numerical analytic-rank test.
function jac(x,p){x=((x%p)+p)%p;let s=1;while(x){while(x%2===0){x/=2;if(p%8===3||p%8===5)s=-s;}[x,p]=[p,x];if(x%4===3&&p%4===3)s=-s;x%=p;}return p===1?s:0;}
function trace(p,A){let s=0;for(let x=0;x<p;x++)s-=jac(x*(x*x+A),p);return s;}
function prime(n){for(let j=2;j*j<=n;j++)if(n%j===0)return false;return n>1;}
let rows=[];
for(let p=53;p<200;p++)if(prime(p)&&p%4===1){let a=trace(p,-1),b=trace(p,27),d=p-6-jac(-3,p),S=-2*a-b;
let P=BigInt(p),A=BigInt(a),D=BigInt(d),T=BigInt(S);
let den=D*(P+1n)+T*A;
let r=[D*(P+1n-A),D*(P+1n+A)],w=[D-T,D+T],wd=2n*D;
if(w[0]<=0n||w[1]<=0n||w[0]*r[0]+w[1]*r[1]!==wd*den)throw Error("local expectation");
rows.push({p,a,r,w,wd,den});
if(rows.length===12)break;}
let W=rows.reduce((s,z)=>s*z.wd,1n),R=rows.reduce((s,z)=>s*z.den,1n);
let count=0,ref=0n,tilt=0n,refEvt=0n,tiltEvt=0n,firstProj=Array(rows.length).fill(0n);
for(let mask=0;mask<2**rows.length;mask++){let w=1n,r=1n;for(let i=0;i<rows.length;i++){let b=(mask>>i)&1;w*=rows[i].w[b];r*=rows[i].r[b];}ref+=w;tilt+=w*r;
if(r>=R){refEvt+=w;tiltEvt+=w*r;}for(let i=0;i<rows.length;i++)firstProj[i]+=w*r*BigInt((mask>>i)&1?1:-1);count++;}
if(ref!==W||tilt!==W*R)throw Error("mass");
if(refEvt*R>tiltEvt)throw Error("likelihood event");
for(let i=0;i<rows.length;i++){let z=rows[i];if(firstProj[i]*z.wd*z.den!==W*R*(z.w[1]*z.r[1]-z.w[0]*z.r[0]))throw Error("projection");}
let tvNum=tiltEvt-refEvt*R,tvDen=W*R;
if(rows.length!==12||count!==4096)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes:rows.map(x=>x.p),patterns:count,exactLocalNormalization:rows.length,exactProjectedMeans:rows.length,referenceEvent:Number(refEvt)/Number(W),tiltedEvent:Number(tiltEvt)/Number(W*R),totalVariation:Number(tvNum)/Number(tvDen)},null,2));

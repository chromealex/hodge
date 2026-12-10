import {readFileSync} from 'node:fs';
function replay(data){
const q=data.q,p=data.p,assert=(x,s)=>{if(!x)throw Error(s)},m=x=>((x%q)+q)%q;
const B=65536,mul=(x,y)=>{x=m(x);y=m(y);let hi=Math.floor(x/B),lo=x%B;return m(m(m(Math.floor(hi/B)*y)*B+(hi%B)*y)*B+lo*y)};
function pow(a,n){let r=1;for(a=m(a);n;n=Math.floor(n/2),a=mul(a,a))if(n%2)r=mul(r,a);return r}
function inv(x){return pow(x,q-2)}
const neg=P=>P?[P[0],m(-P[1])]:null;
function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&m(y+v)===0)return null;let k=x===u?mul(m(3*mul(x,x)-1),inv(2*y)):mul(m(v-y),inv(u-x));let z=m(mul(k,k)-x-u);return[z,m(mul(k,x-z)-y)]}
function sm(P,n){if(n<0)return sm(neg(P),-n);let r=null;for(;n;n=Math.floor(n/2),P=add(P,P))if(n%2)r=add(r,P);return r}
const I=data.i,gm=(P,[a,b])=>add(sm(P,a),sm([m(-P[0]),mul(I,P[1])],b));
const pts=data.points,fac=[[4,0],[4,1],[4,-1],data.P,data.ell,data.a];
assert(mul(I,I)===q-1&&m(data.pi[0]+mul(I,data.pi[1]))===0,"embedding");
for(let j=0;j<6;j++){const [x,y]=pts[j];assert(mul(y,y)===m(mul(mul(x,x),x)-x)&&!gm(pts[j],fac[j]),"torsion")}
assert(!!gm(pts[0],[2,-2]),"exact lambda^4");
const roots=[pts[5][0],sm(pts[5],2)[0]];assert(roots.every((x,j)=>x===data.thetaXRoots[j]),"theta roots");
function table(P,n){let r=[null];for(let j=1;j<n;j++)r.push(add(r[j-1],P));assert(!add(r[n-1],P),"exact order");return r}
const [A,C,D,L]=[17,17,p,3329].map((n,j)=>table(pts[j+1],n));
const invp=Array.from({length:p},(_,x)=>x?Array.from({length:p},(_,i)=>i).find(i=>x*i%p===1):0);
const w=new Int32Array(3329);let l=1;const seen=new Set();for(let j=0;j<3328;j++){seen.add(l);w[l]=j%p;l=l*data.ellPrimitive%3329}assert(seen.size===3328,"primitive");
const pairs=[];for(let j=1;j<=1664;j++){assert(w[j]===w[3329-j],"equal weights");if(w[j])pairs.push([L[j][0],L[j][1],w[j]])}
const den=new Float64Array(pairs.length),pre=new Float64Array(pairs.length);
const leg=new Set(Array.from({length:8},(_,i)=>(i+1)**2%17));
const bins=Array(p).fill(1);let checked=0,bigintChecks=0,seed=100;
const Q=BigInt(q),bm=x=>(x%Q+Q)%Q;
function bigpow(a,n){let r=1n;for(a=bm(a);n;n>>=1n,a=bm(a*a))if(n&1n)r=bm(r*a);return r}
for(const u of [[1,0],[3,2]])for(let i=1;i<17;i++)for(let j=1;j<17;j++){
 const prefix=add(add(gm(pts[0],u),A[i]),C[j]),sgn=(u[0]===1?1:-1)*(leg.has(i*j%17)?1:-1);
 for(let k=1;k<p;k++){
 const [x,y]=add(prefix,D[k]),chi=((sgn*k)%p+p)%p,ic=invp[chi];
 let acc=1;for(let t=0;t<pairs.length;t++){let d=m(pairs[t][0]-x);assert(d!==0,"disjoint");den[t]=d;pre[t]=acc;acc=mul(acc,d)}
 let ia=inv(acc);
 for(let t=pairs.length-1;t>=0;t--){
 const [xx,yy,weight]=pairs[t],v=mul(ia,pre[t]);ia=mul(ia,den[t]);
 const slopePlus=mul(m(yy-y),v),slopeMinus=mul(m(-yy-y),v),xp=m(mul(slopePlus,slopePlus)-x-xx),xm=m(mul(slopeMinus,slopeMinus)-x-xx);
 const f=mul(mul(m(xp-roots[0]),m(xp-roots[1])),mul(m(xm-roots[0]),m(xm-roots[1])));assert(f!==0,"theta nonzero");
 const wt=ic*weight%p;bins[wt]=mul(bins[wt],f);checked+=2;
 if(bigintChecks<2048&&((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%4093===0)){
 const iv=bigpow(BigInt(den[t]),Q-2n);
 const xpB=bm(bm((BigInt(yy)-BigInt(y))*iv)**2n-BigInt(x)-BigInt(xx)),xmB=bm(bm((-BigInt(yy)-BigInt(y))*iv)**2n-BigInt(x)-BigInt(xx));
 const fB=bm((xpB-BigInt(roots[0]))*(xpB-BigInt(roots[1]))*(xmB-BigInt(roots[0]))*(xmB-BigInt(roots[1])));
 assert(BigInt(f)===fB&&BigInt(xp)===xpB&&BigInt(xm)===xmB,"BigInt crosscheck");bigintChecks++;
 }
 }assert(ia===1,"batch inverse");
 }}
 assert(bins.every((v,i)=>v===data.bins[i]),"bins");
 let product=1;for(let w=1;w<p;w++)product=mul(product,pow(bins[w],w));const residue=pow(product,(q-1)/p),log=Array.from({length:p},(_,i)=>pow(data.zeta,i)).indexOf(residue);
 assert(product===data.product&&residue===data.residue&&log===data.log&&checked===data.nonzeroWeights,"replay");
 return {status:"PASS_INDEPENDENT_DIRECT_SLOPE_REPLAY",nonzeroOrbitPoints:checked,pairedEvaluations:checked/2,bigintChecks,product,residue,log,matchingBins:bins.length};
}
console.log(JSON.stringify(replay(JSON.parse(readFileSync(new URL('./string-elliptic-unit-p13-check.json',import.meta.url),'utf8'))),null,2));

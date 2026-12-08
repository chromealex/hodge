// Stage 166: split rational polarization, local square classes and constructive density witnesses.
// These points lie in coefficient boxes, NOT on the analytic Hodge curve.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n,lt=(a,b)=>sub(a,b)[0]<0n;
const sum=a=>a.reduce(add,Q(0)),sq=a=>mul(a,a);
const bil=(a,b)=>sum(a.map((x,i)=>mul(Q([2,6,-54,-162,64][i]),mul(x,b[i]))));
const basis=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>Q(i===j?1:0)));
const T=[[1,0,0,9,0],[2,0,0,-18,0],[0,1,3,0,0],[0,6,-18,0,0],[0,0,0,0,8]].map(r=>r.map(v=>Q(v)));
const transform=v=>T.map(row=>sum(row.map((a,i)=>mul(a,v[i]))));
const hyper=(a,b)=>add(add(div(add(mul(a[0],b[1]),mul(a[1],b[0])),Q(2)),div(add(mul(a[2],b[3]),mul(a[3],b[2])),Q(2))),mul(a[4],b[4]));
let checks=0;for(let i=0;i<5;i++)for(let j=0;j<5;j++){ck(eq(bil(basis[i],basis[j]),hyper(transform(basis[i]),transform(basis[j]))),"split form");checks++}
const A=[1,0,1,0,1].map(v=>Q(v)),b=basis[1],c=basis[3],h1=[12,0,4,0,3].map(v=>Q(v)),h2=[-60,0,44,0,39].map(v=>Q(v));
for(const h of [h1,h2]){ck(eq(bil(h,h),Q(0)),"isotropic");checks++;for(const v of [A,b,c]){ck(eq(bil(h,v),Q(0)),"orthogonality");checks++}}
ck(eq(bil(h1,h2),Q(-3456)),"hyperbolic complement");checks++;
const q0=(a,b)=>mul(Q(3,16),sum([mul(Q(3),sq(a)),mul(Q(30),a),mul(Q(6),b),Q(59)]));
const floorSqrt=n=>{let lo=0n,hi=1n;while(hi*hi<=n)hi*=2n;while(hi-lo>1n){let m=(hi+lo)/2n;if(m*m<=n)lo=m;else hi=m}return lo};
const powmod=(a,k,p)=>{let r=1n;a%=p;while(k){if(k%2n)r=r*a%p;a=a*a%p;k/=2n}return r};
const classes=[166n,193n,282n];
const local=classes.map(t=>{let v=0,n=t;while(n%193n===0n){v++;n/=193n}let r=powmod(t,26n,53n);return{squareClass:String(t),legendre53:r===1n?1:r===52n?-1:0,valuation193:v}});
ck(local[0].legendre53===1&&local[1].legendre53===-1&&local[2].legendre53===1,"Legendre symbols");checks++;
ck(local[1].valuation193===1&&local[0].valuation193===0&&local[2].valuation193===0,"valuation parity");checks++;
const fixtures=[{x:"8/1331",loA:-7286626,hiA:-7286625,loB:31738810,hiB:31738811},{x:"27/125",loA:-5712892,hiA:-5712891,loB:11756594,hiB:11756595}];
const samples=[];
for(const f of fixtures)for(const d of [1n,...classes]){
 const alpha=Q(f.loA+f.hiA,2000000),betaMid=Q(f.loB+f.hiB,2000000);
 const target=div(q0(alpha,betaMid),Q(d)),S=10n**12n;
 const u=Q(floorSqrt(target[0]*S*S/target[1]),S);
 const beta=div(sub(mul(Q(16n*d,3n),sq(u)),sum([mul(Q(3),sq(alpha)),mul(Q(30),alpha),Q(59)])),Q(6));
 ck(eq(q0(alpha,beta),mul(Q(d),sq(u))),"norm class");checks++;
 ck(lt(Q(f.loA,1000000),alpha)&&lt(alpha,Q(f.hiA,1000000))&&lt(Q(f.loB,1000000),beta)&&lt(beta,Q(f.hiB,1000000)),"inside real box");checks++;
 samples.push({x:f.x,normClass:String(d),alpha:alpha.join("/"),beta:beta.join("/"),squareFactor:u.join("/")});
}
return {status:"PASS",checks,local,samples};
}
console.log(JSON.stringify(audit(),null,2));

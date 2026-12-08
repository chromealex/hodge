// Exact rational sanity checks for the local-conditioning model.
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return[a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0;};
function jac(x,p){x=((x%p)+p)%p;let s=1;while(x){while(x%2===0){x/=2;if(p%8===3||p%8===5)s=-s;}[x,p]=[p,x];if(x%4===3&&p%4===3)s=-s;x%=p;}return p===1?s:0;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function trace(p,A){let s=0;for(let x=0;x<p;x++)s-=jac(x*(x*x+A),p);return s;}
function form(t,p){let s=t;for(let x of [t*t-1,9*t*t-1,3*t*t+1])s=((s*x)%p+p)%p;return s;}
const one=R(1),zero=R(0);let rows=[],localIdentities=0,allowedChecks=0;
for(let p=53;p<=997;p++)if(prime(p)){let a=trace(p,-1),b=trace(p,27),d=p-6-jac(-3,p),mu=R(-2*a-b,d),x=R(a,p),v=R(p+1,p),pp=div(add(one,mu),R(2)),pm=sub(one,pp),lp=div(one,sub(v,x)),lm=div(one,add(v,x)),mean=add(mul(pp,lp),mul(pm,lm)),rp=div(lp,mean),rm=div(lm,mean),den=add(v,mul(mu,x));
let plus=0,minus=0;for(let t=0;t<p;t++){let j=jac(form(t,p),p);if(j===1)plus++;if(j===-1)minus++;}
if(plus<=0||minus<=0||plus+minus!==d||!eq(pp,R(plus,d))||!eq(pm,R(minus,d)))throw Error("allowed signs");allowedChecks++;
if(!eq(rp,div(add(v,x),den))||!eq(rm,div(sub(v,x),den)))throw Error("ratios");localIdentities+=2;
if(!eq(add(mul(pp,rp),mul(pm,rm)),one))throw Error("mean");localIdentities++;
let sec=add(mul(pp,mul(rp,rp)),mul(pm,mul(rm,rm))),varr=div(mul(sub(one,mul(mu,mu)),mul(x,x)),mul(den,den));
if(!eq(sec,add(one,varr)))throw Error("second moment");localIdentities++;
if(cmp(rp,one)*cmp(rm,one)>0||cmp(rp,zero)<=0||cmp(rm,zero)<=0)throw Error("extrema");localIdentities++;
if(a!==0){if(cmp(a>0?rp:rm,one)<=0||cmp(a>0?rm:rp,one)>=0)throw Error("strict extrema");localIdentities++;}
rows.push({p,a,pp,pm,rp,rm,sec});}
const selected=rows.filter(z=>z.a!==0).slice(0,8);let m0=zero,m1=zero,m2=zero,max=null,min=null,patterns=0;
for(let mask=0;mask<2**selected.length;mask++){let prob=one,k=one;for(let i=0;i<selected.length;i++){let z=selected[i];prob=mul(prob,(mask>>i)&1?z.pp:z.pm);k=mul(k,(mask>>i)&1?z.rp:z.rm);}m0=add(m0,prob);m1=add(m1,mul(prob,k));m2=add(m2,mul(prob,mul(k,k)));if(max===null||cmp(k,max)>0)max=k;if(min===null||cmp(k,min)<0)min=k;patterns++;}
let expected=selected.reduce((v,z)=>mul(v,z.sec),one),high=selected.reduce((v,z)=>mul(v,z.a>0?z.rp:z.rm),one),low=selected.reduce((v,z)=>mul(v,z.a>0?z.rm:z.rp),one);
if(!eq(m0,one)||!eq(m1,one)||!eq(m2,expected)||!eq(high,max)||!eq(low,min))throw Error("pattern moments");
if(rows.length!==153||allowedChecks!==153||localIdentities!==839||patterns!==256)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes:rows.length,allowedChecks,localIdentities,patterns,selected:selected.map(z=>z.p),exactMoments:true,maxRatio:Number(max[0])/Number(max[1]),minRatio:Number(min[0])/Number(min[1]),secondMoment:Number(m2[0])/Number(m2[1])},null,2));

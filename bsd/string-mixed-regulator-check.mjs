import {readFileSync} from 'node:fs';
function check(h,prior){
const ck=(b,s)=>{if(!b)throw Error(s)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},mod=(a,m)=>(a%m+m)%m;
const norm=([a,b])=>a*a+b*b,gm=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],gc=([a,b])=>[a,-b],gs=([a,b],[c,d])=>[a-c,b-d],near=(a,b)=>{let r=abs(a),n=(2n*r+b)/(2n*b);return a<0n?-n:n};
function gg(a,b){while(norm(b)){let n=norm(b),v=gm(a,gc(b)),q=v.map(t=>near(t,n)),r=gs(a,gm(q,b));ck(norm(r)<n,"gcd norm");[a,b]=[b,r]}return a}
const fr=(a,b=0n,c=1n)=>{ck(c!==0n,"denominator");if(c<0n){a=-a;b=-b;c=-c}let g=gcd(gcd(a,b),c);return[a/g,b/g,c/g]},eq=(a,b)=>a.every((x,i)=>x===b[i]),neg=a=>[-a[0],-a[1],a[2]],add=(a,b)=>fr(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>fr(...gm(a,b),a[2]*b[2]),inv=a=>fr(a[0]*a[2],-a[1]*a[2],norm(a)),div=(a,b)=>mul(a,inv(b)),sq=a=>mul(a,a),sc=(a,n)=>mul(a,fr(n));
const A=fr(-1156n),P=[fr(-16n),fr(120n)],Q=[fr(-2n),fr(48n)],JP=[neg(P[0]),mul(fr(0n,1n),P[1])];
function plus(P,Q){if(!P)return Q;if(!Q)return P;let[x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(y,neg(v)))return null;let m=eq(x,u)?div(add(sc(sq(x),3n),A),sc(y,2n)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(m),x),u);return[X,sub(mul(m,sub(x,X)),y)]}
function times(P,m){let R=null;while(m){if(m&1n)R=plus(R,P);m>>=1n;if(m)P=plus(P,P)}return R}
const [x,y]=times(plus(JP,Q),12n);
function den(r){return div(fr(r[2]),fr(...gg([r[0],r[1]],[r[2],0n])))}
let d=div(den(y),den(x)),a=mul(x,sq(d)),b=mul(y,mul(d,sq(d)));ck([d,a,b].every(t=>t[2]===1n),"weighted gaussian coordinates");ck(norm(gg(a,d))===1n&&norm(gg(b,d))===1n,"coprime");let aa=mul(A,sq(sq(d)));ck(eq(sq(b),add(mul(sq(a),a),mul(aa,a))),"curve");
function bad(l,r){let ev=t=>mod(t[0]+r*t[1],l);ck(ev(d)===0n||ev(sc(b,2n))!==0n||ev(add(sc(sq(a),3n),aa))!==0n,"bad smooth")}
bad(2n,1n);bad(17n,4n);bad(17n,13n);
function mi(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"inverse");return mod(u,m)}
function pow(a,n,m){let r=1n;for(a=mod(a,m);n;n>>=1n,a=mod(a*a,m))if(n&1n)r=mod(r*a,m);return r}
function coords(x,y,A,N,p){let m=p**4n,w=mod(2n*y,m),v=mod(w**4n,m),f=new Map([[0,0n],[1,1n],[2,1n],[3,mod(3n*x**4n+6n*A*x*x-A*A,m)],[4,mod(2n*(x**6n+5n*A*x**4n-5n*A*A*x*x-A**3n),m)]]);
function F(n){if(f.has(n))return f.get(n);let j=Math.floor(n/2),r;if(n%2){let L=F(j+2)*F(j)**3n,R=F(j-1)*F(j+1)**3n;r=j%2?L-v*R:v*L-R}else r=F(j)*(F(j+2)*F(j-1)**2n-F(j-2)*F(j+1)**2n);r=mod(r,m);f.set(n,r);return r}
const psi=n=>mod(F(n)*(n%2?1n:w),m);let phi=mod(x*psi(N)**2n-psi(N-1)*psi(N+1),m),om=mod((F(N+2)*F(N-1)**2n-F(N-2)*F(N+1)**2n)*(N%2?y:mi(2n,m)),m);ck(phi%p&&om%p,"unit numerators");return {u:mod(-phi*mi(om,m),m),psi:psi(N)}}
function height(N,p,r){let m=p**4n,M=p**3n,ev=t=>mod(t[0]+r*t[1],m),{u,psi}=coords(ev(a),ev(b),ev(aa),N,p);ck(mod(ev(d)*psi,p)===0n,"formal");let s=pow(u,p-1n,m)-1n;ck(s%p===0n,"fermat");return mod((s/p-s*s/p*mi(2n,M)+s**3n/p*mi(3n,M))*mi((p-1n)*BigInt(12*N)**2n,M),M)}
function log(x,y,N,p){let {u,psi}=coords(x,y,-1156n,N,p),m=p**4n,M=p**3n,t=mod(u*psi,m);ck(t%p===0n,"log formal");return mod(t/p*mi(BigInt(N),M),M)}
let out=[];for(let row of h.rows){let p=BigInt(row.p),M=p**3n,m=p**4n,r=1n;while(mod(r*r+1n,p)!==0n)r++;let k=p;while(k<m){r=mod(r-((r*r+1n)/k)*mi(2n*r,p)*k,k*p);k*=p}ck(mod(r*r+1n,m)===0n,"root");let hp=height(row.N,p,r),hm=height(row.N,p,-r);ck(hp===height(2*row.N,p,r)&&hm===height(2*row.N,p,-r),"height scaling");let j=mod((hm-hp)*mi(2n,M),M),D=mod(4n*BigInt(row.det),M),delta=mod(D-j*j,M);ck(delta%p!==0n&&j%p!==0n,"mixed unit");
let L=[log(-16n,120n,row.N,p),log(-2n,48n,row.N,p)];ck(L[0]===log(-16n,120n,2*row.N,p)&&L[1]===log(-2n,48n,2*row.N,p),"log scaling");let [l,s]=L,z=mod(-2n*(BigInt(row.hs[0])*s*s-2n*BigInt(row.cross)*l*s+BigInt(row.hs[1])*l*l),M);let prev=prior.rows.find(a=>a.p===row.p);ck(prev&&Number(z%p)===prev.strict&&L.every((a,k)=>Number(a%p)===prev.L[k]),"previous replay");let vz=0,t=z;while(t&&t%p===0n){t/=p;vz++}ck(t!==0n&&vz===(p===997n?1:0),"strict valuation");
out.push({p:row.p,r:Number(r%p),j:Number(j),delta:Number(delta),jmod:Number(j%p),L:L.map(Number),z:Number(z),strictValuation:vz});}
ck(out.length===146&&out.find(r=>r.p===997).z===550697935&&out.find(r=>r.p===997).delta===989501732,"regression");return {status:"PASS_EXACT_MIXED_REGULATOR",rows:out,counts:{primes:out.length,mixedUnits:out.length,antiUnits:out.length,scalingChecks:4*out.length,strictValuationZero:out.filter(r=>r.strictValuation===0).length,strictValuationOne:out.filter(r=>r.strictValuation===1).length}}
}
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
console.log(JSON.stringify(check(read('./string-fast-height-check.json'),read('./string-rubin-log-direction-check.json')),null,2));

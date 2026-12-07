// BSD stage 35: equal-pair norm-conic projection and exact witness replay.
function check(ok,msg){if(!ok){throw Error(msg)}}

function abs(x){return x<0n?-x:x}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}

function gcdN(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}

function sq(n){if(n<0n)return null;if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)>>1n;if(y>=x)return x*x===n?x:null;x=y}}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function mul(a,b){const g=gcdN(a,b);return a/g*(b/g)}

function product(a,b){return a.map((x,i)=>mul(x,b[i]))}

function pc(n,p){const [x,b,y]=p.map(BigInt),N=BigInt(n);check(b>0n&&x>N*b*b&&y*y===x*x*x-N*N*x*b**4n,"invalid positive point");let m=n,ps=[2];if(m%2===0)m/=2;for(let q=3;q*q<=m;q+=2)if(m%q===0){ps.push(q);m/=q}if(m>1)ps.push(m);return [x,x-N*b*b,x+N*b*b].map(v=>{let d=1;for(const p of ps){const z=BigInt(p);while(v%z===0n){v/=z;d=d%p===0?d/p:d*p}}check(sq(v)!==null,"squareclass support");return d})}

function space(n,points){const out=new Map([["1,1,1",[1,1,1]]]);for(const x of [[n,2,mul(n,2)],...points.map(p=>pc(n,p))])for(const y of [...out.values()]){const z=product(x,y);out.set(z.join(","),z)}return out}

function localCert(n,p){return {lower:Math.log2(space(n,p).size)-1,upper:2}}

function conv(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}

function qe(f,a,b){return f[0]*a*a+f[1]*a*b+f[2]*b*b}

function contact(d,k,B){for(let h=1;h<=B;h++)for(let b=0;b<=h;b++){const as=b===h?Array.from({length:2*h+1},(_,i)=>i-h):[-h,h];for(const a of as){if(gcdN(a,b)!==1)continue;const q=a*a+k*a*b+b*b;if(q<=0||q%d)continue;const z=Math.floor(Math.sqrt(q/d));if(z*z*d===q)return [a,b,z]}}return null}

function conic(P,d,k,p){P=P.map(BigInt);d=BigInt(d);k=BigInt(k);const Q=(a,b,c)=>a*a+k*a*b+b*b-d*c*c,bl=(a,b)=>2n*a[0]*b[0]+k*(a[0]*b[1]+a[1]*b[0])+2n*a[1]*b[1]-2n*d*a[2]*b[2];check(Q(...P)===0n&&P[p]!==0n,"contact");const I=[0,1,2].filter(i=>i!==p),v=[0n,0n,0n],w=v.slice();v[I[0]]=1n;w[I[1]]=1n;const q=[Q(...v),bl(v,w),Q(...w)],l=bl(P,v),m=bl(P,w),U=P.map(a=>q.map(b=>a*b));U[I[0]][0]-=l;U[I[0]][1]-=m;U[I[1]][1]-=l;U[I[1]][2]-=m;const g=U.flat().reduce(gcd,0n);check(g>0n,"zero map");for(const a of U)for(let i=0;i<3;i++)a[i]/=g;const [A,B,C]=U,aa=conv(A,A),ab=conv(A,B),bb=conv(B,B),cc=conv(C,C);check(aa.every((a,i)=>a+k*ab[i]+bb[i]===d*cc[i]),"conic polynomial identity");return U}

function transform(U,M){const [a,b,c,d]=M.map(BigInt);return U.map(([x,y,z])=>[x*a*a+y*a*c+z*c*c,2n*x*a*b+y*(a*d+b*c)+2n*z*c*d,x*b*b+y*b*d+z*d*d])}

function quartic(U,H){return conv(U[0],U[1]).map(x=>x*BigInt(H))}

function score(f){return f.reduce((s,x)=>s+abs(x),0n)}

function reduce(U,H){let best=U,M=[1n,0n,0n,1n],s=score(quartic(U,H));for(let pass=0;pass<6;pass++){let next=best,nm=M,ns=s;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){if(Math.abs(a*d-b*c)!==1)continue;const v=transform(best,[a,b,c,d]),sc=score(quartic(v,H));if(sc<ns){next=v;ns=sc;const [A,B,C,D]=M,[p,q,r,t]=[a,b,c,d].map(BigInt);nm=[A*p+B*r,A*q+B*t,C*p+D*r,C*q+D*t]}}if(ns===s)break;best=next;M=nm;s=ns}check(same(transform(U,M).map(a=>a.map(String)),best.map(a=>a.map(String))),"reduction map");return {U:best,M}}

function build(n,ds,B){const k=ds.indexOf(1),[i,j]=[0,1,2].filter(a=>a!==k),d=ds[i],off=[0,-n,n],h=off[i]-off[j],q=off[k]-off[i];check(d>1&&ds[j]===d&&h%d===0,"unsupported equal pair");const H=h/d,K=2+4*q/h;check(K===0||K===6,"norm identity");const P=contact(d,K,B);if(!P)return {ds,reason:"contact-bound"};let best=null;for(let p=0;p<3;p++)if(P[p]){const raw=conic(P,d,K,p),r=reduce(raw,H),f=quartic(r.U,H),s=score(f);if(!best||s<best.score)best={score:s,p,...r,f}}return {ds,i,j,k,d,H,K,contact:P,pivot:best.p,matrix:best.M.map(String),forms:best.U.map(a=>a.map(String)),quartic:best.f.map(String)}}

function recover(n,M,r,s){const [a,b,z]=M.forms.map(f=>qe(f.map(BigInt),r,s)),H=BigInt(M.H),d=BigInt(M.d),N=BigInt(n);check(a*a+BigInt(M.K)*a*b+b*b===d*z*z,"conic equation");if(!a||!b||H*a*b<0n)return null;const g=gcd(H*a,b),X=sq(abs(H*a/g)),Y=sq(abs(b/g));if(X===null||Y===null||!X||!Y)return null;const u=[];u[M.i]=X*X+H*Y*Y;u[M.j]=X*X-H*Y*Y;let T=2n*X*Y;const off=[0n,-N,N];u[M.k]=sq(d*u[M.i]*u[M.i]+(off[M.k]-off[M.i])*T*T);check(u[M.k]!==null,"norm projection");if(u.some(x=>!x))return null;const e=[T,...u].reduce(gcd,0n);T/=e;for(let i=0;i<3;i++)u[i]=abs(u[i]/e);const ds=M.ds.map(BigInt),xs=u.map((x,i)=>ds[i]*x*x);check(xs[0]-xs[1]===N*T*T&&xs[2]-xs[0]===N*T*T,"cover equations");const x=xs[0],y=d*u[0]*u[1]*u[2],den=sq(T*T/gcd(x,T*T));check(den!==null&&T%den===0n,"denominator");const v=T/den;check(y%v**3n===0n&&x%(v*v)===0n,"normalization");const point=[x/(v*v),den,y/v**3n].map(String);check(same(pc(n,point),M.ds),"wrong Kummer class");return {point,cover:[T,...u].map(String),parameters:[String(r),String(s)],squares:[String(X),String(Y)],norm:[a,b,z].map(String)}}

function mod(a,m){return ((a%m)+m)%m}

function sieve(f,H){const W=Math.ceil((2*H+1)/32),mods=[64,9,25,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];return mods.map(m=>{const c=f.map(x=>Number((x%BigInt(m)+BigInt(m))%BigInt(m))),squares=new Uint8Array(m),words=new Uint32Array(m*W);for(let i=0;i<m;i++)squares[i*i%m]=1;let count=0;for(let a=0;a<m;a++){const ok=new Uint8Array(m);for(let b=0;b<m;b++){let v=c[0];for(let j=1;j<=4;j++)v=mod(v*a+c[j]*b**j,m);ok[b]=squares[v];count+=ok[b]}for(let b=-H;b<=H;b++)if(ok[mod(b,m)])words[a*W+((b+H)>>5)]|=1<<((b+H)&31)}return {m,W,words,density:count/(m*m)}}).sort((a,b)=>a.density-b.density||a.m-b.m)}

function evaluate(f,a,b){return f.reduce((v,x,i)=>v+x*a**BigInt(4-i)*b**BigInt(i),0n)}

function search(n,M,H){const f=M.quartic.map(BigInt),ts=sieve(f,H),W=ts[0].W;let tested=0,roots=0;for(let a=0;a<=H;a++){const off=ts.map(t=>(a%t.m)*W);for(let w=0;w<W;w++){let v=ts[0].words[off[0]+w];for(let i=1;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];while(v){const bit=31-Math.clz32(v&-v),b=32*w+bit-H;v&=v-1;if(b>H||gcdN(a,b)!==1)continue;tested++;const r=BigInt(a),s=BigInt(b),z=sq(evaluate(f,r,s));if(z===null||z===0n)continue;roots++;const hit=recover(n,M,r,s);if(hit)return {tested,roots,hit}}}}return {tested,roots,hit:null}}

function modelsFor(r,s,B){const known=space(r.n,r.points);check(known.size===4,"expected rank one");const c=s.covers.find(x=>!known.has(x.ds.join(",")));check(Boolean(c),"missing independent class "+r.n);const classes=[...known.values()].map(x=>product(x,c.ds));check(classes.every(x=>!known.has(x.join(","))),"bad coset");const models=classes.filter(x=>x.filter(a=>a===1).length===1).map(x=>build(r.n,x,B));models.sort((a,b)=>{if(!a.quartic)return b.quartic?1:0;if(!b.quartic)return -1;const x=score(a.quartic.map(BigInt)),y=score(b.quartic.map(BigInt));return x<y?-1:x>y?1:0});return {representative:c.ds,models}}

function summary(rows,H,B){return {targets:rows.length,height:H,contactBound:B,classes:rows.reduce((s,r)=>s+r.models.length,0),modelsWithContact:rows.reduce((s,r)=>s+r.models.filter(m=>m.quartic).length,0),coveredCurves:rows.filter(r=>r.models.some(m=>m.quartic)).length,searchedModels:rows.reduce((s,r)=>s+r.trials.length,0),exactQuarticTests:rows.reduce((s,r)=>s+r.trials.reduce((v,t)=>v+t.tested,0),0),rationalQuarticRoots:rows.reduce((s,r)=>s+r.trials.reduce((v,t)=>v+t.roots,0),0),newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length}}

function bounds(H,B){check(Number.isInteger(H)&&H>=1&&H<=4096&&Number.isInteger(B)&&B>=1&&B<=512,"invalid bounds")}

function run(s29,s34,H=1024,B=128,cert=localCert){bounds(H,B);const old=s34.rows.filter(r=>r.rank<2),prior=new Map(s29.rows.map(r=>[r.n,r])),rows=[];for(const r of old){const c=cert(r.n,r.points);check(r.rank===1&&c.lower===1&&c.upper===2,"prior rank");const {representative,models}=modelsFor(r,prior.get(r.n),B),trials=[],points=r.points.slice();let rank=r.rank,hit=null;for(let i=0;i<models.length;i++){if(!models[i].quartic)continue;const h=search(r.n,models[i],H);trials.push({model:i,tested:h.tested,roots:h.roots});if(h.hit){hit={model:i,...h.hit};points.push(hit.point);const c=cert(r.n,points);check(c.lower===2&&c.upper===2,"independence");rank=2;break}}rows.push({n:r.n,previousRank:r.rank,rank,points,representative,models,trials,hit})}return {summary:summary(rows,H,B),rows}}

function verifyReport(s29,s34,report,cert=localCert){const old=s34.rows.filter(r=>r.rank<2),prior=new Map(s29.rows.map(r=>[r.n,r])),{height:H,contactBound:B}=report.summary;bounds(H,B);check(same(old.map(r=>r.n),report.rows.map(r=>r.n)),"coverage");for(let i=0;i<old.length;i++){const o=old[i],r=report.rows[i],m=modelsFor(o,prior.get(o.n),B);check(same(r.models,m.models)&&same(r.representative,m.representative)&&r.previousRank===o.rank&&same(r.points.slice(0,o.points.length),o.points),"model/prefix");const indices=r.models.flatMap((m,i)=>m.quartic?[i]:[]);check(r.trials.every((t,i)=>t.model===indices[i]&&Number.isSafeInteger(t.tested)&&Number.isSafeInteger(t.roots)&&t.roots>=0&&t.tested>=t.roots),"trial accounting");const c=cert(r.n,r.points);check(c.lower===r.rank&&c.upper===2,"rank certificate");if(r.hit){const h=r.hit,[a,b]=h.parameters.map(BigInt);check(a>=0n&&a<=BigInt(H)&&abs(b)<=BigInt(H)&&gcd(a,b)===1n&&r.trials.at(-1)?.model===h.model&&r.trials.at(-1).roots>=1&&sq(evaluate(r.models[h.model].quartic.map(BigInt),a,b))!==null,"hit bounds");const got=recover(r.n,r.models[h.model],a,b);check(got&&same({model:h.model,...got},h)&&same(r.points.at(-1),h.point)&&r.points.length===o.points.length+1&&r.rank===2,"hit replay")}else{check(r.rank===o.rank&&r.points.length===o.points.length&&r.trials.length===indices.length,"missing witness")}}check(same(summary(report.rows,H,B),report.summary),"summary");return true}

function selftest(){const M=build(41,[1,2,2],128),hit=search(41,M,128).hit;check(hit&&same(pc(41,hit.point),[1,2,2]),"E41 control");for(const [d,k] of [[2,0],[2,6],[41,0]]){const P=contact(d,k,128);check(Boolean(P),"contact control");for(let p=0;p<3;p++)if(P[p]){const U=conic(P,d,k,p);for(const [a,b] of [[1n,0n],[0n,1n],[2n,-3n]]){const [x,y,z]=U.map(u=>qe(u,a,b));check(x*x+BigInt(k)*x*y+y*y===BigInt(d)*z*z,"conic control")}}}return hit.point}

export {run,verifyReport,selftest,build,recover,search};

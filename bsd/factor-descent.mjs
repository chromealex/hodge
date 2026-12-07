import {sqrtInt} from "./triangle.mjs";
import {certificate} from "./bsd.mjs";
import {conv,masks,evaluate} from "./quartic-reduced.mjs";
import {improve,primesTo,checkTransform} from "./quartic-invariant.mjs";
import {build,recover} from "./equal-pair-search.mjs";

function ck(x,m){if(!x)throw Error(m)}

function abs(x){return x<0n?-x:x}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}

function gn(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function sq(x){if(x<0n)return null;const t=sqrtInt(x);return t*t===x?t:null}

function mod(a,m){return ((a%m)+m)%m}

function qe(f,a,b){return f[0]*a*a+f[1]*a*b+f[2]*b*b}

function tr([a,b,c],[p,q,r,s]){return [a*p*p+b*p*r+c*r*r,2n*a*p*q+b*(p*s+q*r)+2n*c*r*s,a*q*q+b*q*s+c*s*s]}

function res([a,b,c],[d,e,f]){return (a*f-c*d)**2n-(a*e-b*d)*(b*f-c*e)}

function factor(x){x=abs(x);ck(x>0n,"zero factor");const p=[];for(let i=2n;i*i<=x;i+=i===2n?1n:2n){if(x%i===0n){p.push(i);while(x%i===0n)x/=i}}if(x>1n)p.push(x);return p}

function sf(x,ps){let y=x<0n?-1n:1n;x=abs(x);for(const p of ps)while(x%p===0n){x/=p;y=y%p===0n?y/p:y*p}ck(x===1n,"squarefree support");return y}

function split(M){const R={M:M.reduction.matrix.map(BigInt),scale:BigInt(M.reduction.scale),f:M.reduction.quartic.map(BigInt)};checkTransform(M.base.quartic.map(BigInt),R);const F=M.base.forms.slice(0,2).map(f=>tr(f.map(BigInt),R.M)),c=F.map(f=>f.reduce(gcd,0n)),[a,b]=F.map((f,i)=>f.map(x=>x/c[i])),num=BigInt(M.base.H)*c[0]*c[1],den=R.scale**2n;ck(num%den===0n,"Gauss content");const C=num/den,delta=res(a,b);ck(delta!==0n&&C!==0n&&conv(a,b).every((x,i)=>x*C===R.f[i]),"factor identity");return {f:[a,b],C,delta,ps:factor(C*delta),matrix:R.M}}

function localSmall(f,g,d,e,m,p){const M=BigInt(m),a=f.map(x=>Number(mod(x,M))),b=g.map(x=>Number(mod(x,M))),D=Number(mod(d,M)),E=Number(mod(e,M)),r=new Uint8Array(m),s=new Uint8Array(m);for(let z=0;z<m;z++){r[D*z*z%m]=1;s[E*z*z%m]=1}for(let t=0;t<m;t++)if(r[((a[2]*t+a[1])*t+a[0])%m]&&s[((b[2]*t+b[1])*t+b[0])%m])return true;for(let t=0;t<m;t+=p)if(r[((a[0]*t+a[1])*t+a[2])%m]&&s[((b[0]*t+b[1])*t+b[2])%m])return true;return false}

function localPrime2(f,g,d,e,p){
 const P=BigInt(p),m=p*p,M=P*P,a=f.map(x=>Number(mod(x,M))),b=g.map(x=>Number(mod(x,M))),D=Number(mod(d,P)),E=Number(mod(e,P)),D1=Number(mod(d/P,P)),E1=Number(mod(e/P,P)),qr=new Uint8Array(p);for(let i=1;i<p;i++)qr[i*i%p]=1;
 const unit=(x,k)=>k!==0&&qr[x]===qr[k];
 const good=(x,k,k1)=>x===0||x%p===0?(x===0||k===0&&unit(x/p,k1)):unit(x%p,k);
 const ev=(c,t)=>((c[2]*t+c[1])*t+c[0])%m;
 // t^2 * coefficient may exceed safe Number when t is a lift modulo p².
 // Evaluate the lift by its exact first-order Taylor expansion modulo p².
 const lift=(c,t,k)=>mod(ev(c,t)+((2*c[2]*t+c[1])%p)*k*p,m);
 const chart=(c,h,t)=>{const u=ev(c,t),v=ev(h,t),x=u%p,y=v%p;if(x&&!unit(x,D)||y&&!unit(y,E))return false;if(x&&y)return true;for(let k=0;k<p;k++)if(good(lift(c,t,k),D,D1)&&good(lift(h,t,k),E,E1))return true;return false};
 for(let t=0;t<p;t++)if(chart(a,b,t))return true;return chart(a.slice().reverse(),b.slice().reverse(),0)
}

function classes(S){const ds=[1n];for(const p of S.ps)ds.push(...ds.map(x=>x*p));const out=[],mods=[[64,2],[9,3],[25,5],[49,7],...[11,13,17,19,23,29,31,37,41,43,47,53,59,61].map(p=>[p,p])];for(const x of ds)for(const d of [x,-x]){const e=sf(S.C*d,S.ps);if(!mods.every(([m,p])=>localSmall(...S.f,d,e,m,p)))continue;if(!S.ps.filter(p=>p!==2n).every(p=>localPrime2(...S.f,d,e,Number(p))))continue;out.push([d,e])}return {candidates:2*ds.length,out}}

function contact(f,d,B){
 const F=f.map(x=>x*d),mods=[64,9,25,7,11,13,17,19,23,29,31],tables=mods.map(m=>{const c=F.map(x=>Number(mod(x,BigInt(m)))),r=new Uint8Array(m*m),s=new Uint8Array(m);for(let i=0;i<m;i++)s[i*i%m]=1;let count=0;for(let a=0;a<m;a++)for(let b=0;b<m;b++){r[a*m+b]=s[(c[0]*a*a+c[1]*a*b+c[2]*b*b)%m];count+=r[a*m+b]}return {m,r,rate:count/(m*m)}}).sort((a,b)=>a.rate-b.rate||a.m-b.m);
 for(let h=1;h<=B;h++)for(let b=0;b<=h;b++){const as=b===h?Array.from({length:2*h+1},(_,i)=>i-h):[-h,h];for(const a of as){if(!tables.every(t=>t.r[mod(a,t.m)*t.m+b%t.m])||gn(a,b)!==1)continue;const z=qe(f,BigInt(a),BigInt(b));if(z%d)continue;const t=sq(z/d);if(t!==null)return [BigInt(a),BigInt(b),t]}}
 return null
}

function conic(f,d,P,p){const Q=v=>qe(f,v[0],v[1])-d*v[2]*v[2],bl=(v,w)=>2n*f[0]*v[0]*w[0]+f[1]*(v[0]*w[1]+v[1]*w[0])+2n*f[2]*v[1]*w[1]-2n*d*v[2]*w[2];ck(Q(P)===0n&&P[p]!==0n,"contact");const I=[0,1,2].filter(i=>i!==p),v=[0n,0n,0n],w=v.slice();v[I[0]]=1n;w[I[1]]=1n;const q=[Q(v),bl(v,w),Q(w)],l=bl(P,v),m=bl(P,w),U=P.map(a=>q.map(b=>a*b));U[I[0]][0]-=l;U[I[0]][1]-=m;U[I[1]][1]-=l;U[I[1]][2]-=m;const g=U.flat().reduce(gcd,0n);ck(g>0n,"zero conic map");for(const a of U)for(let i=0;i<3;i++)a[i]/=g;const [A,B,C]=U,aa=conv(A,A),ab=conv(A,B),bb=conv(B,B),cc=conv(C,C);ck(aa.every((x,i)=>f[0]*x+f[1]*ab[i]+f[2]*bb[i]===d*cc[i]),"conic identity");return U}

function substitute(f,U){const [A,B]=U,aa=conv(A,A),ab=conv(A,B),bb=conv(B,B);return aa.map((x,i)=>f[0]*x+f[1]*ab[i]+f[2]*bb[i])}

function score(f){return f.reduce((s,x)=>s+abs(x),0n)}

function model(n,S,ds,B,ps){let best=null;for(let side=0;side<2;side++){const f=S.f[side],g=S.f[1-side],d=ds[side],e=ds[1-side],P=contact(f,d,B);if(!P)continue;for(let p=0;p<3;p++)if(P[p]){const U=conic(f,d,P,p),F=substitute(g,U).map(x=>x*e);const val=score(F);if(!best||val<best.val)best={side,P,p,U,F,val}}}if(!best)return null;const {side,P,p,U,F}=best,R=improve(F,n,ps);checkTransform(F,R);return {ds:ds.map(String),side,contact:P.map(String),pivot:p,forms:U.map(a=>a.map(String)),quartic:F.map(String),reduction:{matrix:R.M.map(String),scale:String(R.scale),quartic:R.f.map(String)}}}

function hit(n,M,S,T,a,b){const R={M:T.reduction.matrix.map(BigInt),scale:BigInt(T.reduction.scale),f:T.reduction.quartic.map(BigInt)},F=T.quartic.map(BigInt);checkTransform(F,R);const z=sq(evaluate(R.f,a,b));if(z===null||z===0n)return null;const r=R.M[0]*a+R.M[1]*b,s=R.M[2]*a+R.M[3]*b;ck(evaluate(F,r,s)===(R.scale*z)**2n,"mapped root");const [u,v,w]=T.forms.map(f=>qe(f.map(BigInt),r,s)),ds=T.ds.map(BigInt);if(!u&&!v)return null;const h=qe(S.f[T.side],u,v),j=qe(S.f[1-T.side],u,v);ck(h===ds[T.side]*w*w,"first factor");ck(j*ds[1-T.side]===(R.scale*z)**2n,"second factor");if(!h||!j)return null;ck(sq(S.C*h*j)!==null,"product square");const x=S.matrix[0]*u+S.matrix[1]*v,y=S.matrix[2]*u+S.matrix[3]*v;const p=recover(n,M.base,x,y);if(!p)return null;return {parameters:[Number(a),Number(b)],root:String(z),splitCoordinates:[u,v,w].map(String),witness:p}}

function search(n,M,S,T,H){const f=T.reduction.quartic.map(BigInt),ts=masks(f,H),W=ts[0].W;let tested=0,roots=0;for(let a=0;a<=H;a++){const off=ts.map(t=>(a%t.m)*W);for(let w=0;w<W;w++){let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];while(v){const bit=31-Math.clz32(v&-v),b=32*w+bit-H;v&=v-1;if(b>H||gn(a,b)!==1)continue;tested++;const A=BigInt(a),B=BigInt(b),z=sq(evaluate(f,A,B));if(z===null||!z)continue;roots++;const h=hit(n,M,S,T,A,B);if(h)return {tested,roots,hit:h}}}}return {tested,roots,hit:null}}

function pack(S){return {forms:S.f.map(f=>f.map(String)),constant:String(S.C),resultant:String(S.delta),primes:S.ps.map(String)}}

function summary(rows,H,B){const reports=rows.flatMap(r=>r.reports);return {targets:rows.length,height:H,contactBound:B,modelsVisited:reports.length,squareclassesEnumerated:reports.reduce((v,r)=>v+r.candidates,0),locallyAdmissible:reports.reduce((v,r)=>v+r.classes.length,0),conicModels:reports.reduce((v,r)=>v+r.trials.filter(t=>t.model).length,0),searchedQuartics:reports.reduce((v,r)=>v+r.trials.filter(t=>t.model).length,0),exactQuarticTests:reports.reduce((v,r)=>v+r.trials.reduce((s,t)=>s+(t.tested??0),0),0),rationalQuarticRoots:reports.reduce((v,r)=>v+r.trials.reduce((s,t)=>s+(t.roots??0),0),0),newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length}}

function bounds(H,B){ck(Number.isInteger(H)&&H>=1&&H<=4096&&Number.isInteger(B)&&B>=1&&B<=512,"bounds")}

function run(s36,H=512,B=128){bounds(H,B);const ps=primesTo(10000),rows=[];for(const r of s36.rows.filter(r=>r.rank<2)){const c=certificate(r.n,r.points);ck(c.lower===1&&c.upper===2&&r.rank===1,"prior rank");const points=r.points.slice(),reports=[];let rank=1;for(const M of r.models){const S=split(M),C=classes(S),trials=[];const report={index:M.index,split:pack(S),candidates:C.candidates,classes:C.out.map(a=>a.map(String)),trials};reports.push(report);for(const ds of C.out){const T=model(r.n,S,ds,B,ps);if(!T){trials.push({ds:ds.map(String),model:null});continue}const h=search(r.n,M,S,T,H);trials.push({ds:ds.map(String),model:T,...h});if(h.hit){points.push(h.hit.witness.point);const cert=certificate(r.n,points);ck(cert.lower===2&&cert.upper===2,"rank jump");rank=2;break}}if(rank===2)break}rows.push({n:r.n,previousRank:r.rank,rank,points,reports})}return {summary:summary(rows,H,B),rows}}

function verifyReport(s36,report){const {height:H,contactBound:B}=report.summary;bounds(H,B);const old=s36.rows.filter(r=>r.rank<2),ps=primesTo(10000);ck(same(old.map(r=>r.n),report.rows.map(r=>r.n)),"coverage");for(let i=0;i<old.length;i++){const o=old[i],r=report.rows[i],pre=certificate(o.n,o.points);ck(pre.lower===1&&pre.upper===2&&r.previousRank===o.rank&&same(o.points,r.points.slice(0,o.points.length)),"prefix");let found=null;ck(r.reports.length<=o.models.length,"model count");for(let j=0;j<r.reports.length;j++){const v=r.reports[j],M=o.models[j],S=split(M),C=classes(S);ck(!found&&v.index===M.index&&same(v.split,pack(S))&&v.candidates===C.candidates&&same(v.classes,C.out.map(a=>a.map(String))),"split accounting");ck(v.trials.length<=C.out.length,"trial count");for(let k=0;k<v.trials.length;k++){const t=v.trials[k],ds=C.out[k];ck(!found&&same(t.ds,ds.map(String)),"class order");const T=model(r.n,S,ds,B,ps);ck(same(t.model,T),"model replay");if(!T)continue;ck(Number.isSafeInteger(t.tested)&&Number.isSafeInteger(t.roots)&&t.tested>=t.roots&&t.roots>=0,"counters");if(t.hit){const [a,b]=t.hit.parameters;ck(Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<=H&&Math.abs(b)<=H&&gn(a,b)===1&&t.roots>=1,"hit bounds");const h=hit(r.n,M,S,T,BigInt(a),BigInt(b));ck(h&&same(h,t.hit),"witness replay");found=h.witness.point}}if(!found)ck(v.trials.length===C.out.length,"truncated classes")}if(!found)ck(r.reports.length===o.models.length&&r.rank===1&&r.points.length===o.points.length,"truncated models");else ck(r.rank===2&&r.points.length===o.points.length+1&&same(r.points.at(-1),found),"point prefix");const cert=certificate(r.n,r.points);ck(cert.lower===r.rank&&cert.upper===2,"rank replay")}ck(same(summary(report.rows,H,B),report.summary),"summary");return true}

function selftest(){
 const base=build(41,[1,2,2],128),R=improve(base.quartic.map(BigInt),41,primesTo(10000)),M={base,reduction:{matrix:R.M.map(String),scale:String(R.scale),quartic:R.f.map(String)}},S=split(M),C=classes(S);
 // Validate local p² check against the brute-force chart for small primes.
 for(const p of [3,5,7,11,13])for(const d of [1n,-1n,BigInt(p),-BigInt(p)])for(const e of [1n,-1n,BigInt(p),-BigInt(p)])ck(localPrime2(...S.f,d,e,p)===localSmall(...S.f,d,e,p*p,p),"local p² oracle");
 for(const ds of C.out){const T=model(41,S,ds,64,primesTo(10000));if(!T)continue;const h=search(41,M,S,T,128);if(h.hit){ck(certificate(41,[h.hit.witness.point]).lower===1,"control rank");return h.hit.witness.point}}throw Error("E41 control not found")
}

export {run,verifyReport,selftest,split,classes,conic,substitute,hit,pack,localSmall};

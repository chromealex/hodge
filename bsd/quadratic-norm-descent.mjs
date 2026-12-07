import {sqrtInt} from "./triangle.mjs";
import {certificate} from "./bsd.mjs";
import {conv,masks,evaluate} from "./quartic-reduced.mjs";
import {improve,primesTo,checkTransform} from "./quartic-invariant.mjs";
import {hit as liftFactor} from "./factor-descent.mjs";
import {prepareMore} from "./factor-descent-contacts.mjs";

function ck(x,m){if(!x)throw Error(m)}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function sq(x){if(x<0n)return null;const t=sqrtInt(x);return t*t===x?t:null}
function norm([a,b]){return a*a-2n*b*b}
function mul([a,b],[c,d]){return [a*c+2n*b*d,a*d+b*c]}
function conj([a,b]){return [a,-b]}
function nearest(n,d){if(d<0n){n=-n;d=-d}return n<0n?-nearest(-n,d):(2n*n+d)/(2n*d)}
function divmod(a,b){const n=norm(b);ck(n!==0n,"zero divisor");const t=mul(a,conj(b)),q=t.map(x=>nearest(x,n)),r=mul(b,q).map((x,i)=>a[i]-x);ck(abs(norm(r))<abs(n),"Euclidean norm");return [q,r]}
function rgcd(a,b){while(norm(b))[a,b]=[b,divmod(a,b)[1]];return a}
function divide(a,b){const n=norm(b),t=mul(a,conj(b));ck(n!==0n&&t.every(x=>x%n===0n),"ring exact division");return t.map(x=>x/n)}
function invs(f){const [a,b,c,d,e]=f,I=12n*a*e-3n*b*d+c*c,J=72n*a*c*e+9n*b*c*d-27n*a*d*d-27n*b*b*e-2n*c*c*c;return {I,J,D:4n*I**3n-J*J}}
function roots(f){const {I,J}=invs(f),out=[];if(!J){out.push(0n);const s=sq(3n*I);if(s!==null&&s)out.push(s,-s)}else if(I%33n===0n){const s=sq(I/33n);if(s!==null){const z=6n*s*(J>0n?1n:-1n);if(z**3n-3n*I*z+J===0n)out.push(z)}}return out}
function resultant([a,b,c],[d,e,f]){return (a*f-c*d)**2n-(a*e-b*d)*(b*f-c*e)}
function rep(f){
 const [a,b,c,d,e]=f;let best=null;
 for(const z of roots(f)){
  const Q=[[6n*a,3n*b,c+z],[3n*b,4n*c-2n*z,3n*d],[c+z,3n*d,6n*e]];
  for(let i=0;i<3;i++){const p=Q[i][i];if(!p)continue;const L=Q[i],R=Q.map((row,j)=>row.map((v,k)=>p*v-L[j]*L[k]));
   for(let j=0;j<3;j++){const r=R[j][j];if(r>=0n||r%2n)continue;const s=sq(-r/2n);if(s===null)continue;ck(R.every((row,k)=>row.every((v,l)=>v*r===R[j][k]*R[j][l])),"rank-one minor");
    let A=R[j],B=L.map(x=>s*x);const G=A.map((a,i)=>[a,B[i]]).reduce(rgcd,[0n,0n]);
    const v=A.map((a,i)=>divide([a,B[i]],G));let unit=[1n,0n];for(let k=0;k<8;k++)unit=mul(unit,[-1n,1n]);
    for(let k=-8;k<=8;k++,unit=mul(unit,[1n,1n])){
     const V=v.map(x=>mul(x,unit)),AA=V.map(x=>x[0]),BB=V.map(x=>x[1]),F=conv(AA,AA).map((x,i)=>x-2n*conv(BB,BB)[i]),q=f.findIndex(x=>x!==0n),g=gcd(F[q],f[q]);
     let C=F[q]/g,D=f[q]/g;if(D<0n){C=-C;D=-D}ck(C!==0n&&F.every((x,i)=>x*D===f[i]*C),"norm identity");
     const res=resultant(AA,BB);if(!res)continue;
     const size=[...AA,...BB].reduce((s,x)=>s+abs(x),0n);
     if(!best||size<best.size)best={A:AA,B:BB,C,D,res,size}
    }
   }
  }
 }
 return best
}
function support(x,limit=1000000){x=abs(x);const ps=[];for(let p=2n;p*p<=x&&p<=BigInt(limit);p+=p===2n?1n:2n){if(x%p===0n){ps.push(p);while(x%p===0n)x/=p}}
 if(x>1n){if(x>BigInt(limit))return null;ps.push(x)}return ps}
function primeGenerators(p){
 if(p===2n)return [[0n,1n]];
 // For supported small rational primes, search the two roots of 2 mod p exactly.
 let t=0n;for(let a=1n;a<p;a++){if(a*a%p===2n){t=a;break}}
 if(!t)return [[p,0n]];
 const q=rgcd([p,0n],[t,1n]);ck(abs(norm(q))===p,"split prime norm");return [q,conj(q)]
}
function squareclasses(R){
 const ps=support(2n*R.C*R.D*R.res,100000);if(!ps)return null;
 const gens=ps.flatMap(primeGenerators);ck(gens.length<=12,"squareclass budget");const list=[[1n,0n]];
 for(const g of gens)list.push(...list.map(x=>mul(x,g)));
 const out=[];for(const x of list)for(const unit of [[1n,0n],[-1n,0n],[1n,1n],[-1n,-1n]]){const gamma=mul(x,unit);if(sq(norm(gamma)*R.C*R.D)!==null)out.push(gamma)}
 return {primes:ps,gens,out}
}
function pencil(R,gamma){
 const [a,b]=gamma,L=R.A.map((x,i)=>a*x-2n*b*R.B[i]),M=R.B.map((x,i)=>a*x-b*R.A[i]),g=[...L,...M].reduce(gcd,0n);ck(g>0n,"zero pencil");const A=L.map(x=>x/g),B=M.map(x=>x/g),p=A.map((x,i)=>[-B[i],2n*x,-2n*B[i]]),F=conv(p[1],p[1]).map((x,i)=>x-4n*conv(p[0],p[2])[i]);
 return {A,B,F}
}
function qe(f,a,b){return f[0]*a*a+f[1]*a*b+f[2]*b*b}
function pair(a,b){const g=gcd(a,b);if(!g)return null;a/=g;b/=g;return a<0n||!a&&b<0n?[-a,-b]:[a,b]}
function solve(P,u,v){
 const f=P.A.map((a,i)=>2n*u*v*a-(u*u+2n*v*v)*P.B[i]),[a,b,c]=f,d=sq(b*b-4n*a*c);if(d===null)return [];
 let rs=a?[pair(-b+d,2n*a),pair(-b-d,2n*a)]:b?[[1n,0n],pair(-c,b)]:c?[[1n,0n]]:[];
 rs=rs.filter(Boolean);ck(rs.every(x=>qe(f,...x)===0n),"pencil root");return rs.filter((x,i)=>rs.findIndex(y=>x[0]===y[0]&&x[1]===y[1])===i)
}
function pack(R){return {A:R.A.map(String),B:R.B.map(String),numerator:String(R.C),denominator:String(R.D),resultant:String(R.res)}}
function models(q,n,ps){
 const f=q.T.reduction.quartic.map(BigInt),R=rep(f);if(!R)return null;const C=squareclasses(R);if(!C)return {norm:pack(R),skipped:"factor-bound",models:[]};
 const out=[];
 for(const gamma of C.out){
  const P=pencil(R,gamma);if(!invs(P.F).D)continue;
  const T=improve(P.F,n,ps);checkTransform(P.F,T);
  out.push({gamma:gamma.map(String),quartic:P.F.map(String),reduction:{matrix:T.M.map(String),scale:String(T.scale),quartic:T.f.map(String)}})
 }
 out.sort((a,b)=>{const s=x=>x.reduction.quartic.map(BigInt).reduce((v,z)=>v+abs(z),0n),x=s(a),y=s(b);return x<y?-1:x>y?1:0});
 return {norm:pack(R),primes:C.primes.map(String),generators:C.gens.map(x=>x.map(String)),squareclasses:C.out.length,models:out}
}
function readNorm(N){return {A:N.A.map(BigInt),B:N.B.map(BigInt),C:BigInt(N.numerator),D:BigInt(N.denominator),res:BigInt(N.resultant)}}
function reconstruct(n,q,R,T,a,b){
 const gamma=T.gamma.map(BigInt),P=pencil(R,gamma),M=T.reduction.matrix.map(BigInt),scale=BigInt(T.reduction.scale),f=T.reduction.quartic.map(BigInt);
 checkTransform(P.F,{M,scale,f});const z=sq(evaluate(f,a,b));if(z===null)return null;
 const u=M[0]*a+M[1]*b,v=M[2]*a+M[3]*b;ck(evaluate(P.F,u,v)===(scale*z)**2n,"mapped discriminant");
 for(const [x,y] of solve(P,u,v)){
  const F=q.T.reduction.quartic.map(BigInt),w=sq(evaluate(F,x,y));if(w===null||!w)continue;
  const A=qe(R.A,x,y),B=qe(R.B,x,y);ck(norm([A,B])*R.D===R.C*w*w,"norm point");
  const [l,m]=mul([A,B],conj(gamma));ck(2n*u*v*l===(u*u+2n*v*v)*m,"pencil point");
  // The rational scalar of the square in K need not be a square: the norm condition suffices.
  const h=liftFactor(n,q.M,q.S,q.T,x,y);if(!h)continue;
  const {parameters,...proof}=h;
  return {parameters:[Number(a),Number(b)],normParameters:[u,v].map(String),quarticParameters:[x,y].map(String),quarticRoot:String(w),factorWitness:proof,point:proof.witness.point}
 }
 return null
}
function search(n,q,R,T,H){
 const f=T.reduction.quartic.map(BigInt),ts=masks(f,H),W=ts[0].W;let tested=0,roots=0;
 for(let a=0;a<=H;a++){const off=ts.map(t=>(a%t.m)*W);for(let w=0;w<W;w++){let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];while(v){const bit=31-Math.clz32(v&-v),b=32*w+bit-H;v&=v-1;if(b>H||gcd(BigInt(a),BigInt(b))!==1n)continue;tested++;const A=BigInt(a),B=BigInt(b);if(sq(evaluate(f,A,B))===null)continue;roots++;const h=reconstruct(n,q,R,T,A,B);if(h)return {tested,roots,hit:h}}}}
 return {tested,roots,hit:null}
}
function prepare(o,ps){
 const {queue}=prepareMore(o,512,ps,2,2),reports=[],tasks=[];
 for(let j=0;j<queue.length;j++){const q=queue[j],m=models(q,o.n,ps);if(!m)continue;const index=reports.length;reports.push({queueIndex:j,...m});for(let k=0;k<m.models.length;k++)tasks.push({j:index,k,q,R:readNorm(m.norm),T:m.models[k]})}
 tasks.sort((a,b)=>{const s=x=>x.T.reduction.quartic.map(BigInt).reduce((v,z)=>v+abs(z),0n),x=s(a),y=s(b);return x<y?-1:x>y?1:a.j-b.j||a.k-b.k});return {reports,tasks}
}
function summary(rows,H){const rs=rows.flatMap(r=>r.reports),ts=rows.flatMap(r=>r.trials);return {targets:rows.length,height:H,normModels:rs.length,unsupportedFactorizations:rs.filter(r=>r.skipped).length,squareclasses:rs.reduce((s,r)=>s+(r.squareclasses??0),0),pencilQuartics:rs.reduce((s,r)=>s+r.models.length,0),searchedQuartics:ts.length,exactQuarticTests:ts.reduce((s,t)=>s+t.tested,0),rationalPencilRoots:ts.reduce((s,t)=>s+t.roots,0),newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length}}
function targets(s39,ns){const a=s39.rows.filter(r=>r.rank<2);if(ns===null)return a;ck(Array.isArray(ns)&&ns.length===new Set(ns).size&&ns.every(n=>a.some(r=>r.n===n)),"target selection");return a.filter(r=>ns.includes(r.n))}
function bounds(H){ck(Number.isInteger(H)&&H>=1&&H<=4096,"bounds")}
function run(s36,s39,H=512,ns=null){
 bounds(H);const ps=primesTo(10000),prior=new Map(s36.rows.map(r=>[r.n,r])),rows=[];
 for(const r of targets(s39,ns)){const o=prior.get(r.n),pre=certificate(r.n,r.points);ck(o&&same(o.points,r.points)&&pre.lower===1&&pre.upper===2,"prior certificate");const {reports,tasks}=prepare(o,ps),trials=[],points=r.points.slice();let rank=1;
  for(const t of tasks){const h=search(r.n,t.q,t.R,t.T,H);trials.push({j:t.j,k:t.k,...h});if(h.hit){points.push(h.hit.point);const c=certificate(r.n,points);ck(c.lower===2&&c.upper===2,"rank jump");rank=2;break}}
  rows.push({n:r.n,previousRank:1,rank,points,reports,trials})
 }
 return {summary:summary(rows,H),rows}
}
function verifyReport(s36,s39,result,ns=null){
 const H=result.summary.height;bounds(H);const old=targets(s39,ns),prior=new Map(s36.rows.map(r=>[r.n,r])),ps=primesTo(10000);ck(same(old.map(r=>r.n),result.rows.map(r=>r.n)),"coverage");
 for(let i=0;i<old.length;i++){const o=old[i],r=result.rows[i],pre=certificate(o.n,o.points);ck(pre.lower===1&&pre.upper===2&&r.previousRank===1&&same(o.points,r.points.slice(0,o.points.length)),"prefix");const {reports,tasks}=prepare(prior.get(o.n),ps);ck(same(reports,r.reports),"model replay");let found=null;ck(r.trials.length<=tasks.length,"trial count");
  for(let j=0;j<r.trials.length;j++){const t=r.trials[j],q=tasks[j];ck(!found&&t.j===q.j&&t.k===q.k&&Number.isSafeInteger(t.tested)&&Number.isSafeInteger(t.roots)&&t.tested>=t.roots&&t.roots>=0,"trial accounting");if(t.hit){const [a,b]=t.hit.parameters;ck(Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<=H&&Math.abs(b)<=H&&gcd(BigInt(a),BigInt(b))===1n&&t.roots>=1,"hit bounds");const proof=reconstruct(r.n,q.q,q.R,q.T,BigInt(a),BigInt(b));ck(proof&&same(proof,t.hit),"witness replay");found=proof.point}}
  if(found)ck(r.rank===2&&r.points.length===o.points.length+1&&same(r.points.at(-1),found),"rank-two witness");else ck(r.trials.length===tasks.length&&r.rank===1&&same(o.points,r.points),"unwitnessed rank");const c=certificate(r.n,r.points);ck(c.lower===r.rank&&c.upper===2,"rank replay")
 }
 ck(same(summary(result.rows,H),result.summary),"summary");return true
}
function selftest(){
 for(const p of [2n,3n,7n,17n,41n])for(const q of primeGenerators(p))ck(abs(norm(q))===p||norm(q)===p*p,"prime generator control");
 for(const a of [[7n,5n],[-10n,3n],[100n,-71n]])for(const b of [[3n,1n],[1n,1n],[7n,4n]]){const [q,r]=divmod(a,b);ck(mul(b,q).every((x,i)=>x+r[i]===a[i]),"division identity")}
 const f=[5801n,15396n,-11382n,30572n,-17183n],R=rep(f);ck(R&&R.C!==0n,"norm control");const C=squareclasses(R);ck(C&&C.out.length>0,"squareclass control");
 return {norm:pack(R),squareclasses:C.out.length}
}
export {run,verifyReport,selftest,summary,rep,pencil,reconstruct};

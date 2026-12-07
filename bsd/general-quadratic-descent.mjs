import {field,norm,mul,conj,frac,fm,fd,gcd,isqrt,fromGenerators,imul,reduceIdeal,primeIdeals,unitsAndClasses} from "./real-quadratic.mjs";
import {conv,masks,evaluate} from "./quartic-reduced.mjs";
import {improve,primesTo,checkTransform} from "./quartic-invariant.mjs";
import {certificate} from "./bsd.mjs";
import {hit as liftFactor} from "./factor-descent.mjs";
import {prepareMore} from "./factor-descent-contacts.mjs";

function ck(x,m){if(!x)throw Error(m)}
function abs(x){return x<0n?-x:x}
function sq(x){if(x<0n)return null;const t=isqrt(x);return t*t===x?t:null}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function invs(f){const [a,b,c,d,e]=f,I=12n*a*e-3n*b*d+c*c,J=72n*a*c*e+9n*b*c*d-27n*a*d*d-27n*b*b*e-2n*c*c*c;return {I,J,D:4n*I**3n-J*J}}
function roots(f){const {I,J}=invs(f),out=[];if(!J){out.push(0n);const s=sq(3n*I);if(s!==null&&s)out.push(s,-s)}else if(I%33n===0n){const s=sq(I/33n);if(s!==null){const z=6n*s*(J>0n?1n:-1n);if(z**3n-3n*I*z+J===0n)out.push(z)}}return out}
function resultant([a,b,c],[d,e,f]){return (a*f-c*d)**2n-(a*e-b*d)*(b*f-c*e)}
function size(V){return V.flat().reduce((s,x)=>s+abs(x),0n)}
function balance(K,V,U){
 const units=[U,conj(K,U).map(x=>x*norm(K,U))];
 for(let i=0;i<16;i++){let best=V,s=size(V);for(const u of units){const v=V.map(x=>mul(K,x,u)),t=size(v);if(t<s){s=t;best=v}}if(best===V)break;V=best}return V
}
function normPoly(K,A,B){const aa=conv(A,A),ab=conv(A,B),bb=conv(B,B);return aa.map((x,i)=>x+K.s*ab[i]-K.t*bb[i])}
function normRep(f,K,C,U){
 const [a,b,c,d,e]=f;let best=null;
 for(const z of roots(f)){
  const Q=[[6n*a,3n*b,c+z],[3n*b,4n*c-2n*z,3n*d],[c+z,3n*d,6n*e]];
  for(let i=0;i<3;i++){const p=Q[i][i];if(!p)continue;const L=Q[i],R=Q.map((row,j)=>row.map((v,k)=>p*v-L[j]*L[k]));
   for(let j=0;j<3;j++){const r=R[j][j];if(r>=0n||r%K.d)continue;const s=sq(-r/K.d);if(s===null)continue;ck(R.every((row,k)=>row.every((v,l)=>v*r===R[j][k]*R[j][l])),"rank-one minor");
    const a=R[j],b=L.map(x=>s*x),raw=a.map((x,i)=>K.s?[x-b[i],2n*b[i]]:[x,b[i]]),I=fromGenerators(K,raw),g=reduceIdeal(K,C,I);
    const V=balance(K,raw.map(x=>{const t=fd(K,[...x,1n],g.generator);ck(t[2]===1n,"content reduction");return t.slice(0,2)}),U);
    const A=V.map(x=>x[0]),B=V.map(x=>x[1]),F=normPoly(K,A,B),q=f.findIndex(x=>x!==0n),h=gcd(F[q],f[q]);
    let N=F[q]/h,D=f[q]/h;if(D<0n){N=-N;D=-D}ck(N!==0n&&F.every((x,i)=>x*D===f[i]*N),"norm identity");
    const res=resultant(A,B);if(!res)continue;
    const score=size(V);if(!best||score<best.score)best={A,B,N,D,res,score,contentClass:g.id}
   }
  }
 }
 return best
}
function support(n,L=100000){n=abs(n);ck(n>0n,"zero support");const out=[];for(let p=2n;p*p<=n&&p<=BigInt(L);p+=p===2n?1n:2n){if(n%p===0n){out.push(p);while(n%p===0n)n/=p}}
 if(n>1n){if(n>BigInt(L))return null;out.push(n)}return out}
function idealsFor(K,C,ps,cache){
 const list=[];for(const p of ps){const key=K.d+":"+p;if(!cache.has(key)){const P=primeIdeals(K,p);cache.set(key,P.ideals.map(I=>({p,kind:P.kind,I,cl:reduceIdeal(K,C,I).id})))}list.push(...cache.get(key))}return list
}
function squareclasses(R,K,C,U,G,cache){
 const ps=support(K.D*R.N*R.D*R.res);if(!ps)return {skipped:"factor-bound"};
 const primes=idealsFor(K,C,ps,cache);if(primes.length>10)return {skipped:"parity-budget",primes:ps.map(String)};
 const identity=[1n,0n,1n],out=[];let patterns=0,principalProducts=0;
 const squares=G.reps.map(I=>imul(K,I,I));
 for(let bits=0;bits<2**primes.length;bits++){
  let cl=C.principal;const selected=[];for(let j=0;j<primes.length;j++)if(bits>>j&1){cl=G.table[cl][primes[j].cl];selected.push(primes[j].I)}
  patterns++;
  for(let k=0;k<G.reps.length;k++){
   if(G.table[cl][G.table[k][k]]!==C.principal)continue;
   let J=identity;for(const I of selected)J=imul(K,J,I);const H=imul(K,J,squares[k]),g=reduceIdeal(K,C,H);ck(g.id===C.principal&&g.generator[2]===1n,"principal square ideal");
   principalProducts++;
   const a=g.generator.slice(0,2),units=[ [1n,0n],[-1n,0n],U,U.map(x=>-x) ];
   for(let u=0;u<units.length;u++){
    const gamma=mul(K,a,units[u]);if(sq(norm(K,gamma)*R.N*R.D)===null)continue;
    // Square-unit balancing leaves the class unchanged.
    const V=balance(K,[gamma],mul(K,U,U))[0];
    out.push({gamma:V.map(String),bits,idealClass:k,unit:u})
   }
  }
 }
 return {primes:ps.map(String),primeIdeals:primes.map(p=>({p:String(p.p),kind:p.kind,ideal:p.I.map(String),class:p.cl})),patterns,principalProducts,classes:out}
}
function pencil(R,K,gamma){
 const G=conj(K,gamma),V=R.A.map((a,i)=>mul(K,[a,R.B[i]],G)),g=V.flat().reduce(gcd,0n);ck(g>0n,"zero pencil");const A=V.map(x=>x[0]/g),B=V.map(x=>x[1]/g),p=A.map((x,i)=>[-B[i],2n*x,K.s*x-K.t*B[i]]),F=conv(p[1],p[1]).map((x,i)=>x-4n*conv(p[0],p[2])[i]);return {A,B,F}
}
function qe(f,a,b){return f[0]*a*a+f[1]*a*b+f[2]*b*b}
function pair(a,b){const g=gcd(a,b);if(!g)return null;a/=g;b/=g;return a<0n||!a&&b<0n?[-a,-b]:[a,b]}
function solve(P,K,u,v){
 const f=P.A.map((a,i)=>(2n*u*v+K.s*v*v)*a-(u*u+K.t*v*v)*P.B[i]),[a,b,c]=f,d=sq(b*b-4n*a*c);if(d===null)return [];
 let rs=a?[pair(-b+d,2n*a),pair(-b-d,2n*a)]:b?[[1n,0n],pair(-c,b)]:c?[[1n,0n]]:[];
 rs=rs.filter(Boolean);ck(rs.every(x=>qe(f,...x)===0n),"pencil root");return rs.filter((x,i)=>rs.findIndex(y=>x[0]===y[0]&&x[1]===y[1])===i)
}
function rationalSqrt(a,b){if(b<0n){a=-a;b=-b}if(a<0n||!b)return null;const g=gcd(a,b),x=sq(a/g),y=sq(b/g);return x===null||y===null?null:[x,y]}
function fieldSquareRoot(K,beta){
 const [a,b,c]=beta,r=sq(norm(K,beta));if(r===null)return null;
 for(const N of [r,-r]){const tr=rationalSqrt(2n*a+K.s*b+2n*N,c);if(!tr||!tr[0])continue;const z=frac((a+N)*tr[1],b*tr[1],c*tr[0]);if(fm(K,z,z).every((x,i)=>x===beta[i]))return z}
 if(b===0n){const q=rationalSqrt(a,c*K.d);if(q){const z=K.s?frac(-q[0],2n*q[0],q[1]):frac(0n,q[0],q[1]);if(fm(K,z,z).every((x,i)=>x===beta[i]))return z}}
 return null
}
function pack(R){return {A:R.A.map(String),B:R.B.map(String),numerator:String(R.N),denominator:String(R.D),resultant:String(R.res),contentClass:R.contentClass}}
function readNorm(N){return {A:N.A.map(BigInt),B:N.B.map(BigInt),N:BigInt(N.numerator),D:BigInt(N.denominator),res:BigInt(N.resultant),contentClass:N.contentClass}}
function transformModel(R,K,c,n,ps){const P=pencil(R,K,c.gamma.map(BigInt));if(!invs(P.F).D)return null;const T=improve(P.F,n,ps);checkTransform(P.F,T);return {...c,quartic:P.F.map(String),reduction:{matrix:T.M.map(String),scale:String(T.scale),quartic:T.f.map(String)}}}
function prepare(o,ps,limit){
 const {queue}=prepareMore(o,512,ps,2,2),reports=[],tasks=[],fields=new Map(),cache=new Map();
 const ds=[...new Set([2,o.n,o.n%2===0?o.n/2:2*o.n])];
 for(const d of ds){
  const F=unitsAndClasses(d),{K,C,U,G}=F,candidates=[];
  fields.set(d,F);
  for(let j=0;j<queue.length;j++){const q=queue[j],R=normRep(q.T.reduction.quartic.map(BigInt),K,C,U);if(R)candidates.push({j,q,R})}
  candidates.sort((a,b)=>a.R.score<b.R.score?-1:a.R.score>b.R.score?1:a.j-b.j);
  let usable=0;
  for(const x of candidates){if(usable>=limit)break;const {j,q,R}=x,S=squareclasses(R,K,C,U,G,cache),index=reports.length,entry={field:d,queueIndex:j,norm:pack(R),...S,models:[]};reports.push(entry);if(S.skipped)continue;
   usable++;
   for(const c of S.classes){const T=transformModel(R,K,c,o.n,ps);if(T){const k=entry.models.length;entry.models.push(T);tasks.push({j:index,k,q,R,K,T})}}
  }
 }
 tasks.sort((a,b)=>{const x=size([a.T.reduction.quartic.map(BigInt)]),y=size([b.T.reduction.quartic.map(BigInt)]);return x<y?-1:x>y?1:a.j-b.j||a.k-b.k});return {reports,tasks}
}
function lift(n,q,R,K,T,u,v){
 const P=pencil(R,K,T.gamma.map(BigInt));
 for(const [x,y] of solve(P,K,u,v)){
  const F=q.T.reduction.quartic.map(BigInt),w=sq(evaluate(F,x,y));if(w===null||!w)continue;
  const A=qe(R.A,x,y),B=qe(R.B,x,y);ck(norm(K,[A,B])*R.D===R.N*w*w,"norm point");
  const beta=fd(K,[A,B,1n],[...T.gamma.map(BigInt),1n]),root=fieldSquareRoot(K,beta);if(!root)continue;
  // The actual square root must project to the direction under consideration.
  // Its conjugate sign ambiguity is accounted for by exact pencil reconstruction.
  const h=liftFactor(n,q.M,q.S,q.T,x,y);if(!h)continue;
  const {parameters,...proof}=h;return {normParameters:[u,v].map(String),quarticParameters:[x,y].map(String),quarticRoot:String(w),squareRoot:root.map(String),factorWitness:proof,point:proof.witness.point}
 }
 return null
}
function reconstruct(n,q,R,K,T,a,b){
 const P=pencil(R,K,T.gamma.map(BigInt)),M=T.reduction.matrix.map(BigInt),scale=BigInt(T.reduction.scale),f=T.reduction.quartic.map(BigInt);checkTransform(P.F,{M,scale,f});const z=sq(evaluate(f,a,b));if(z===null)return null;
 const u=M[0]*a+M[1]*b,v=M[2]*a+M[3]*b;ck(evaluate(P.F,u,v)===(scale*z)**2n,"mapped discriminant");const h=lift(n,q,R,K,T,u,v);return h?{parameters:[String(a),String(b)],...h}:null
}
function search(n,t,H){const f=t.T.reduction.quartic.map(BigInt),ts=masks(f,H),W=ts[0].W;let tested=0,roots=0;
 for(let a=0;a<=H;a++){const off=ts.map(t=>(a%t.m)*W);for(let w=0;w<W;w++){let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];while(v){const bit=31-Math.clz32(v&-v),b=32*w+bit-H;v&=v-1;if(b>H||gcd(BigInt(a),BigInt(b))!==1n)continue;tested++;const A=BigInt(a),B=BigInt(b);if(sq(evaluate(f,A,B))===null)continue;roots++;const h=reconstruct(n,t.q,t.R,t.K,t.T,A,B);if(h)return {tested,roots,hit:h}}}}
 return {tested,roots,hit:null}
}
function summary(rows,H,L){const rs=rows.flatMap(r=>r.reports),ts=rows.flatMap(r=>r.trials);return {targets:rows.length,height:H,modelsPerField:L,normModels:rs.length,skippedModels:rs.filter(r=>r.skipped).length,parityPatterns:rs.reduce((s,r)=>s+(r.patterns??0),0),principalProducts:rs.reduce((s,r)=>s+(r.principalProducts??0),0),squareclasses:rs.reduce((s,r)=>s+(r.classes?.length??0),0),pencilQuartics:rs.reduce((s,r)=>s+r.models.length,0),searchedQuartics:ts.length,exactQuarticTests:ts.reduce((s,t)=>s+t.tested,0),rationalPencilRoots:ts.reduce((s,t)=>s+t.roots,0),newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length}}
function targets(s40,ns){const a=s40.rows.filter(r=>r.rank<2);if(ns===null)return a;ck(Array.isArray(ns)&&ns.length===new Set(ns).size&&ns.every(n=>a.some(r=>r.n===n)),"target selection");return a.filter(r=>ns.includes(r.n))}
function bounds(H,L){ck(Number.isInteger(H)&&H>=1&&H<=4096&&Number.isInteger(L)&&L>=1&&L<=8,"bounds")}
function run(s36,s40,H=512,L=2,ns=null){
 bounds(H,L);const ps=primesTo(10000),prior=new Map(s36.rows.map(r=>[r.n,r])),rows=[];
 for(const r of targets(s40,ns)){const o=prior.get(r.n),pre=certificate(r.n,r.points);ck(o&&same(o.points,r.points)&&pre.lower===1&&pre.upper===2,"prior certificate");const {reports,tasks}=prepare(o,ps,L),trials=[],points=r.points.slice();let rank=1;
  for(const t of tasks){const h=search(r.n,t,H);trials.push({j:t.j,k:t.k,...h});if(h.hit){points.push(h.hit.point);const c=certificate(r.n,points);ck(c.lower===2&&c.upper===2,"rank jump");rank=2;break}}
  rows.push({n:r.n,previousRank:1,rank,points,reports,trials})
 }
 return {summary:summary(rows,H,L),rows}
}
function verifyReport(s36,s40,result,ns=null){
 const {height:H,modelsPerField:L}=result.summary;bounds(H,L);const old=targets(s40,ns),prior=new Map(s36.rows.map(r=>[r.n,r])),ps=primesTo(10000);ck(same(old.map(r=>r.n),result.rows.map(r=>r.n)),"coverage");
 for(let i=0;i<old.length;i++){const o=old[i],r=result.rows[i],pre=certificate(o.n,o.points);ck(pre.lower===1&&pre.upper===2&&r.previousRank===1&&same(o.points,r.points.slice(0,o.points.length)),"prefix");const {reports,tasks}=prepare(prior.get(o.n),ps,L);ck(same(reports,r.reports),"model replay");let found=null;ck(r.trials.length<=tasks.length,"trial count");
  for(let j=0;j<r.trials.length;j++){const t=r.trials[j],q=tasks[j];ck(!found&&t.j===q.j&&t.k===q.k&&Number.isSafeInteger(t.tested)&&Number.isSafeInteger(t.roots)&&t.tested>=t.roots&&t.roots>=0,"trial accounting");if(t.hit){const [a,b]=t.hit.parameters.map(BigInt);ck(a>=0n&&a<=BigInt(H)&&abs(b)<=BigInt(H)&&gcd(a,b)===1n&&t.roots>=1,"hit bounds");const proof=reconstruct(r.n,q.q,q.R,q.K,q.T,a,b);ck(proof&&same(proof,t.hit),"witness replay");found=proof.point}}
  if(found)ck(r.rank===2&&r.points.length===o.points.length+1&&same(r.points.at(-1),found),"rank-two witness");else ck(r.trials.length===tasks.length&&r.rank===1&&same(o.points,r.points),"unwitnessed rank");const c=certificate(r.n,r.points);ck(c.lower===r.rank&&c.upper===2,"rank replay")
 }
 ck(same(summary(result.rows,H,L),result.summary),"summary");return true
}
function selftest(){
 for(const d of [2,5,4481,5602,18562]){const K=field(d);for(const a of [[3n,2n,5n],[1n,1n,2n],K.s?[-1n,2n,3n]:[0n,1n,3n]]){const b=fm(K,a,a),r=fieldSquareRoot(K,b);ck(r&&fm(K,r,r).every((x,i)=>x===b[i]),"field-square control")}}
 const K=field(2);ck(fieldSquareRoot(K,[3n,0n,1n])===null,"nonsquare control");
 const F=unitsAndClasses(3593),f=[-2072n,-4835n,-3606n,-4144n,4336n],R=normRep(f,F.K,F.C,F.U);ck(R,"norm control");
 const C=squareclasses(R,F.K,F.C,F.U,F.G,new Map());ck(C.classes?.length>0,"ideal squareclass control");
 return {squareRootFields:5,norm:pack(R),classes:C.classes.length}
}

function positiveControl(s36,s39){
 const n=7747,o=s36.rows.find(r=>r.n===n),r=s39.rows.find(r=>r.n===n),old=r.trials.find(t=>t.hit),ps=primesTo(10000),q=prepareMore(o,512,ps,2,2).queue[old.j];
 ck(same(q.T,r.hitModel),"control chart");
 const F=unitsAndClasses(61),R=normRep(q.T.reduction.quartic.map(BigInt),F.K,F.C,F.U);
 ck(R,"control norm representation");
 const C=squareclasses(R,F.K,F.C,F.U,F.G,new Map());
 ck(!C.skipped,"control squareclasses");
 const [a,b]=old.hit.parameters.map(BigInt);
 for(const c of C.classes){
  const beta=fd(F.K,[qe(R.A,a,b),qe(R.B,a,b),1n],[...c.gamma.map(BigInt),1n]),z=fieldSquareRoot(F.K,beta);
  if(!z)continue;
  const T=transformModel(R,F.K,c,n,ps);if(!T)continue;
  const M=T.reduction.matrix.map(BigInt);let x=M[3]*z[0]-M[1]*z[1],y=-M[2]*z[0]+M[0]*z[1];
  [x,y]=pair(x,y);
  const h=reconstruct(n,q,R,F.K,T,x,y);
  if(!h||!same(h.point,r.points.at(-1)))continue;
  const cert=certificate(n,[r.points[0],h.point]);ck(cert.lower===2&&cert.upper===2,"control rank");
  return {n,radicand:61,gamma:c.gamma,parameters:h.parameters,squareRoot:h.squareRoot,point:h.point,rank:cert.lower}
 }
 throw Error("positive norm reconstruction control")
}

export {run,verifyReport,selftest,positiveControl,summary,normRep,squareclasses,fieldSquareRoot,pencil,transformModel,reconstruct,lift};

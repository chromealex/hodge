import {gcd,sqrtInt} from "./triangle.mjs";
import {setup,reconstruct} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";
import {minimize,masks,evaluate,conv} from "./quartic-reduced.mjs";
import {verifyWitness} from "./four-global.mjs";

function abs(a){return a<0n?-a:a}

function gcdB(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}

function norm(a,b){const g=gcdB(a,b);if(!g)throw Error("zero projective pair");a/=g;b/=g;return a<0n||(!a&&b<0n)?[-a,-b]:[a,b]}

function mod(a,m){return ((a%m)+m)%m}

function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}

function qeval(a,x,y){return a[0]*x*x+a[1]*x*y+a[2]*y*y}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function sq(a){if(a<0n)return null;const t=sqrtInt(a);return t*t===a?t:null}

function tangentSquare(f){
 let h;
 if(f[0])h=norm(2n*f[0],f[1]);else{if(f[1]||!f[2])throw Error("invalid tangent square");h=[0n,1n]}
 const z=[h[0]*h[0],2n*h[0]*h[1],h[1]*h[1]],i=z.findIndex(x=>x!==0n);
 if(f[i]%z[i])throw Error("nonintegral tangent scale");
 const c=f[i]/z[i];
 if(!c||f.some((x,j)=>x!==c*z[j]))throw Error("tangent polynomial is not a square times scalar");
 return {h,c}
}

function lambda(C,t){const a=[BigInt(t.a),BigInt(t.b),1n];return a[C.i]*a[C.k]*C.c*C.g}

function makeChart(n,cover,k,i){
 if(k===i)throw Error("same tangent");
 const j=[0,1,2].find(x=>x!==i&&x!==k),order=[(k+1)%3,(k+2)%3,k],P=[cover.tangents[k].base[1],cover.tangents[k].base[2],cover.tangents[k].base[0]];
 const {u}=setup(n,cover.ds,order,P),U=[];
 U[order[0]]=u[0];U[order[1]]=u[1];const T=u[2],v=U[j];
 const L=cover.tangents[k].line.map(BigInt);
 if(L[k+1])throw Error("denominator tangent uses omitted coordinate");
 const f=T.map((x,r)=>L[0]*x+L[order[0]+1]*u[0][r]+L[order[1]+1]*u[1][r]);
 const {h:linear,c}=tangentSquare(f);
 const t=cover.tangents[i],b=t.base.map(BigInt),first=(i+1)%3,second=(i+2)%3;
 if(![first,second].includes(j)||![first,second].includes(k))throw Error("contact indexing");
 const S=b[0],A=b[j===first?1:2],B=b[k===first?1:2];
 const D=BigInt(cover.ds[j]),E=BigInt(cover.ds[k]),off=[0n,-BigInt(n),BigInt(n)],h=off[j]-off[k],K=D*h,beta=-E*B;
 if(D*A*A-E*B*B!==h*S*S||!K)throw Error("bad tangent contact");
 if(!beta)return null;
 const raw=[-h*S,0n,0n,0n];raw[j+1]=D*A;raw[k+1]=beta;
 const li=t.line.map(BigInt),pivot=li.findIndex(x=>x!==0n);
 if(pivot<0||raw[pivot]%li[pivot])throw Error("bad raw tangent scale");
 const g=raw[pivot]/li[pivot];if(!g||raw.some((x,r)=>x!==g*li[r]))throw Error("tangent scaling");
 const V=v.map((x,r)=>D*A*x-h*S*T[r]),Q=v.map((x,r)=>S*x-A*T[r]);
 const vv=conv(V,V),qq=conv(Q,Q),uu=conv(v,v),tt=conv(T,T);
 if(vv.some((x,r)=>x-(beta*beta/E)*(D*uu[r]-h*tt[r])!==K*qq[r]))throw Error("tangent norm identity");
 if(V.every((x,a)=>Q.every((y,b)=>x*y===V[b]*Q[a])))throw Error("dependent pencil");
 const p=V.map((x,r)=>[-K*Q[r],2n*x,-Q[r]]),F=conv(p[1],p[1]).map((x,r)=>x-4n*conv(p[0],p[2])[r]);
 if(F.every(x=>x===0n))throw Error("zero discriminant");
 const R=minimize(F,n);
 const C={k,i,j,order,P,U,T,v,D,E,h,K,beta,g,c,linear,V,Q,F,R};
 C.twists=cover.twists.map(t=>({a:t.a,b:t.b,lambda:String(lambda(C,t))}));
 if(C.twists.some(t=>t.lambda==="0"))throw Error("zero twist");
 return C
}

function charts(n,c){
 const out=[];
 for(let k=0;k<3;k++)for(let i=0;i<3;i++)if(i!==k){const C=makeChart(n,c,k,i);if(C)out.push(C)}
 if(!out.length)throw Error("no intermediate charts "+n);
 return out.sort((a,b)=>a.R.reducedScore<b.R.reducedScore?-1:a.R.reducedScore>b.R.reducedScore?1:a.k-b.k||a.i-b.i)
}

function packedChart(C){
 return {k:C.k,i:C.i,order:C.order,contact:C.P,linear:C.linear.map(String),tangentSquareScale:String(C.c),rawTangentScale:String(C.g),K:String(C.K),beta:String(C.beta),V:C.V.map(String),Q:C.Q.map(String),discriminant:C.F.map(String),matrix:C.R.M.map(String),scale:String(C.R.scale),reduced:C.R.f.map(String),twists:C.twists}
}

function roots(C,z,w){
 const f=C.V.map((x,r)=>2n*z*w*x-(C.K*z*z+w*w)*C.Q[r]),[a,b,c]=f,d=b*b-4n*a*c;
 if(f.every(x=>x===0n))throw Error("zero pencil");
 const s=sq(d);if(s===null)return [];
 let r=[];
 if(a){r=[norm(-b+s,2n*a),norm(-b-s,2n*a)]}
 else{r=[[1n,0n]];if(b)r.push(norm(-c,b))}
 r=r.filter((x,i)=>r.findIndex(y=>y[0]===x[0]&&y[1]===x[1])===i);
 if(r.some(x=>qeval(f,...x)!==0n))throw Error("bad pencil root");
 return r
}

function findLift(n,cover,C,z,w,m,l){
 const T=qeval(C.T,m,l),U=[];
 for(const a of C.order.slice(0,2))U[a]=qeval(C.U[a],m,l);
 if(!T||U.some(x=>x===0n))return null;
 const numerator=C.D*U[C.j]**2n-C.h*T*T;
 if(numerator%C.E)return null;
 const b=sq(numerator/C.E);if(b===null||!b)return null;
 const V=qeval(C.V,m,l),Q=qeval(C.Q,m,l);
 for(const sign of [1n,-1n]){
  U[C.k]=sign*b;
  const X=[T,...U],L=cover.tangents.map(t=>dot(t.line.map(BigInt),X));
  if(L.some(x=>!x))continue;
  if(V+C.beta*U[C.k]!==C.g*L[C.i]||L[C.k]!==C.c*dot(C.linear,[m,l])**2n)throw Error("tangent evaluation mismatch");
  for(const twist of cover.twists){
   const zN=sq(BigInt(twist.a)*L[0]*L[2]);if(zN===null)continue;
   const wN=sq(BigInt(twist.b)*L[1]*L[2]);if(wN===null)continue;
   const lam=lambda(C,twist),Z=sq(lam*(V+C.beta*U[C.k]));
   if(Z===null||!Z||lam*C.K*Q%Z)throw Error("intermediate square mismatch");
   const W=lam*C.K*Q/Z;
   if(C.K*Z*Z+W*W!==2n*lam*C.K*V||Z*W!==lam*C.K*Q)throw Error("intermediate quadric equation");
   if(Z*w!==W*z)continue;
   const point=reconstruct(n,cover.ds,C.order,C.P,m,l);if(!point)continue;
   const proof={coordinates:X.map(String),zNumerator:String(zN),wNumerator:String(wN)};
   verifyWitness(n,cover,twist,proof);
   return {point,twist:[twist.a,twist.b],conicParameters:[String(m),String(l)],intermediateCoordinates:[String(m),String(l),String(Z),String(W)],fourCover:proof}
  }
 }
 return null
}

function search(n,cover,C,H){
 const R=C.R,ts=masks(R.f,H),W=ts[0].W;let tested=0,pencilRoots=0;
 for(let a=0;a<=H;a++){
  const off=ts.map(t=>(a%t.m)*W);
  for(let w=0;w<W;w++){
   let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];
   for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];
   while(v){
    const bit=31-Math.clz32(v&-v),b=32*w+bit-H;v&=v-1;
    if(b>H||(!a&&Math.abs(b)!==1)||gcd(a,Math.abs(b))!==1)continue;
    tested++;
    const A=BigInt(a),B=BigInt(b),y=evaluate(R.f,A,B);if(sq(y)===null)continue;
    const [z,w0]=norm(R.M[0]*A+R.M[1]*B,R.M[2]*A+R.M[3]*B);
    for(const [m,l] of roots(C,z,w0)){
     pencilRoots++;
     const h=findLift(n,cover,C,z,w0,m,l);
     if(h)return {tested,pencilRoots,parameters:[a,b],projectedParameters:[String(z),String(w0)],...h}
    }
   }
  }
 }
 return {tested,pencilRoots}
}

function run(s28,s29,H=1024){
 if(!Number.isInteger(H)||H<1||H>4096)throw Error("search bounds");
 const targets=s28.rows.filter(r=>r.rank<2),rows=[];
 if(!same(targets.map(r=>r.n),s29.rows.map(r=>r.n))||s29.summary.completeCurves!==targets.length)throw Error("target coverage");
 let models=0,projections=0,attempts=0,tested=0,pencilRoots=0,covered=0;
 for(let index=0;index<targets.length;index++){
  const r=targets[index],s=s29.rows[index],n=r.n,points=r.points.slice(),reports=[];
  let rank=r.rank;
  const pre=certificate(n,points);if(pre.lower!==rank||pre.upper!==2||s.rankLower!==rank||!s.complete||s.covers.length!==2-rank)throw Error("rank/source mismatch "+n);
  for(const cover of s.covers){
   const cs=charts(n,cover);covered++;models+=cs.length;projections+=cs.reduce((a,x)=>a+x.twists.length,0);
   let hit=null;const trials=[];
   for(let j=0;j<cs.length;j++){
    const C=cs[j],h=search(n,cover,C,H);attempts++;tested+=h.tested;pencilRoots+=h.pencilRoots;
    trials.push({chart:j,tested:h.tested,pencilRoots:h.pencilRoots});
    if(h.point){hit={chart:j,...h};points.push(h.point);rank++;
     const c=certificate(n,points);if(c.lower!==rank||c.upper!==2)throw Error("no independent rank increase "+n);break}
   }
   reports.push({ds:cover.ds,models:cs.map(packedChart),trials,hit})
  }
  rows.push({n,previousRank:r.rank,rank,points,covers:reports});
 }
 return {summary:{targets:rows.length,parameterHeight:H,coveredMissingClasses:covered,intermediateQuadricCharts:models,twistProjections:projections,searchedCharts:attempts,exactDiscriminantTests:tested,rationalPencilRoots:pencilRoots,newRankTwo:rows.filter(r=>r.rank===2).length,additionalPoints:rows.reduce((s,r)=>s+r.rank-r.previousRank,0),rankOneOnly:rows.filter(r=>r.rank===1).length,noPointYet:rows.filter(r=>r.rank===0).length},rows}
}

function verifyReport(s28,s29,report){
 const old=s28.rows.filter(r=>r.rank<2),rows=report.rows;
 if(!same(old.map(r=>r.n),rows.map(r=>r.n))||!same(s29.rows.map(r=>r.n),rows.map(r=>r.n)))throw Error("coverage");
 let classes=0,models=0,projections=0,attempts=0,tested=0,pencilRoots=0,r2=0,r1=0,r0=0,additional=0;
 for(let i=0;i<rows.length;i++){
  const r=rows[i],o=old[i],s=s29.rows[i],c=certificate(r.n,r.points);
  if(r.previousRank!==o.rank||c.lower!==r.rank||c.upper!==2||!same(r.points.slice(0,o.points.length),o.points)||r.covers.length!==s.covers.length)throw Error("rank/prefix");
  let j=o.points.length;
  for(let k=0;k<s.covers.length;k++){
   const cover=s.covers[k],rep=r.covers[k],cs=charts(r.n,cover);
   if(!same(rep.ds,cover.ds)||!same(rep.models,cs.map(packedChart)))throw Error("chart identity");
   classes++;models+=cs.length;projections+=cs.reduce((a,x)=>a+x.twists.length,0);
   if(!rep.trials.length||rep.trials.some((t,k)=>t.chart!==k||!Number.isSafeInteger(t.tested)||!Number.isSafeInteger(t.pencilRoots)||t.tested<0||t.pencilRoots<0))throw Error("trial accounting");
   attempts+=rep.trials.length;tested+=rep.trials.reduce((a,x)=>a+x.tested,0);pencilRoots+=rep.trials.reduce((a,x)=>a+x.pencilRoots,0);
   if(!rep.hit){if(rep.trials.length!==cs.length)throw Error("incomplete search report");continue}
   const h=rep.hit,C=cs[h.chart];if(!C||h.chart!==rep.trials.length-1||h.tested!==rep.trials.at(-1).tested||h.pencilRoots!==rep.trials.at(-1).pencilRoots)throw Error("hit chart mismatch");
   const [a,b]=h.parameters.map(BigInt);
   if(a<0n||a>BigInt(report.summary.parameterHeight)||abs(b)>BigInt(report.summary.parameterHeight)||gcdB(a,b)!==1n)throw Error("out of bounds");
   const [z,w]=norm(C.R.M[0]*a+C.R.M[1]*b,C.R.M[2]*a+C.R.M[3]*b);
   if(!same([z,w].map(String),h.projectedParameters)||sq(evaluate(C.R.f,a,b))===null)throw Error("bad projected root");
   const [m,l]=h.conicParameters.map(BigInt);
   if(!roots(C,z,w).some(x=>same(x.map(String),h.conicParameters)))throw Error("bad pencil root");
   const recovered=findLift(r.n,cover,C,z,w,m,l);
   const fields=["point","twist","conicParameters","intermediateCoordinates","fourCover"];
   if(!recovered||fields.some(key=>!same(recovered[key],h[key]))||!same(h.point,r.points[j++]))throw Error("bad lift witness");
   additional++;
  }
  if(j!==r.points.length||r.rank-r.previousRank!==r.points.length-o.points.length)throw Error("witness count");
  if(r.rank===2)r2++;else if(r.rank===1)r1++;else if(r.rank===0)r0++;else throw Error("rank");
 }
 const want={targets:rows.length,parameterHeight:report.summary.parameterHeight,coveredMissingClasses:classes,intermediateQuadricCharts:models,twistProjections:projections,searchedCharts:attempts,exactDiscriminantTests:tested,rationalPencilRoots:pencilRoots,newRankTwo:r2,additionalPoints:additional,rankOneOnly:r1,noPointYet:r0};
 if(!same(want,report.summary))throw Error("summary mismatch");
 return true
}

function selftest(s10){
 const r=s10.rows.find(x=>x.n===41),old=r.covers.find(c=>same(c.ds,[1,2,2]));
 const cover={ds:old.ds,tangents:old.tangents,twists:old.lifts.map(({a,b})=>({a,b}))};
 const cs=charts(41,cover);
 let hit;
 for(const C of cs){hit=search(41,cover,C,128);if(hit.point)break}
 if(!hit?.point||certificate(41,[hit.point]).lower!==1)throw Error("E41 intermediate control");
 verifyWitness(41,cover,{a:hit.twist[0],b:hit.twist[1]},hit.fourCover);
 return {charts:cs.length,point:hit.point}
}

export {run,verifyReport,selftest,charts,lambda,search,norm,roots,findLift};

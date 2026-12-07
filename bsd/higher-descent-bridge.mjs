function ck(ok,msg){if(!ok)throw Error(msg)}

function abs(a){return a<0n?-a:a}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}

function sqrt(a){if(a<0n)return null;if(a<2n)return a;let x=1n<<BigInt(Math.ceil(a.toString(2).length/2));while(true){const y=(x+a/x)/2n;if(y>=x)return x*x===a?x:null;x=y}}

function rat(a,b=1n){ck(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}

function plus(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

function minus(a,b){return rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}

function times(a,b){return rat(a[0]*b[0],a[1]*b[1])}

function over(a,b){return rat(a[0]*b[1],a[1]*b[0])}

function neg(a){return [-a[0],a[1]]}

function integer(a){return [BigInt(a),1n]}

function eq(a,b){return a[0]===b[0]&&a[1]===b[1]}

function equalPoint(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function rsqrt(a){const x=sqrt(a[0]),y=sqrt(a[1]);return x===null||y===null?null:rat(x,y)}

function normalized(n,p){
 if(p===null)return null;
 ck(Array.isArray(p)&&p.length===3&&p.every(x=>typeof x==="string"&&/^-?(0|[1-9]\d*)$/.test(x)),"invalid point syntax");
 const [a,b,c]=p.map(BigInt),N=BigInt(n);
 ck(b>0n&&c*c===a*a*a-N*N*a*b**4n,"point off curve");
 const x=rat(a,b*b),y=rat(c,b**3n),B=sqrt(x[1]);
 ck(B!==null,"non-square x denominator");
 const Y=times(y,integer(B**3n));ck(Y[1]===1n,"nonintegral y numerator");
 return [x[0],B,Y[0]].map(String)
}

function affine(n,p){const q=normalized(n,p);if(q===null)return null;const [a,b,c]=q.map(BigInt);return [rat(a,b*b),rat(c,b**3n)]}

function fromAffine(n,x,y){const b=sqrt(x[1]);ck(b!==null,"non-square denominator");const c=times(y,integer(b**3n));ck(c[1]===1n,"bad affine y");return normalized(n,[x[0],b,c[0]].map(String))}

function opposite(p){return p===null?null:[p[0],p[1],String(-BigInt(p[2]))]}

function add(n,p,q){
 const P=affine(n,p),Q=affine(n,q);if(P===null)return normalized(n,q);if(Q===null)return normalized(n,p);
 const [x,y]=P,[u,v]=Q;let m;
 if(eq(x,u)){
  if(eq(y,neg(v)))return null;
  ck(eq(y,v)&&y[0]!==0n,"invalid tangent");
  m=over(minus(times(integer(3),times(x,x)),integer(BigInt(n)**2n)),times(integer(2),y))
 }else m=over(minus(v,y),minus(u,x));
 const X=minus(minus(times(m,m),x),u),Y=minus(times(m,minus(x,X)),y);
 return fromAffine(n,X,Y)
}

function half(n,p){
 const P=affine(n,p);if(P===null)return null;
 const [x,y]=P,roots=[0,n,-n].map(e=>rsqrt(minus(x,integer(e))));
 if(roots.some(r=>r===null))return null;
 let [r,s,t]=roots;
 if(!eq(times(times(r,s),t),neg(y)))r=neg(r);
 ck(eq(times(times(r,s),t),neg(y)),"inconsistent square roots");
 const w=plus(plus(times(r,s),times(r,t)),times(s,t));
 const X=plus(x,w),Y=minus(neg(y),times(plus(plus(r,s),t),w));
 const q=fromAffine(n,X,Y);
 ck(equalPoint(add(n,q,q),normalized(n,p)),"halving identity");
 return q
}

function support(n){
 ck(Number.isSafeInteger(n)&&n>=1&&n<=1000000,"unsupported n");
 let v=n,ps=[2n];for(let p=2;p*p<=v;p++){if(v%p!==0)continue;v/=p;ck(v%p!==0,"n is not squarefree");if(p!==2)ps.push(BigInt(p))}
 if(v>2)ps.push(BigInt(v));return ps
}

function mask(a,ps){
 ck(a!==0n,"zero class");let m=a<0n?1n:0n;a=abs(a);
 for(let i=0;i<ps.length;i++)while(a%ps[i]===0n){a/=ps[i];m^=1n<<BigInt(i+1)}
 ck(sqrt(a)!==null,"unexpected squareclass support");return m
}

function kummer(n,p){
 const q=normalized(n,p);if(q===null)return 0n;
 const [a,b]=q.map(BigInt),N=BigInt(n),ps=support(n),B=b*b;
 return mask(a===0n?-N*N:a,ps)|(mask(a===N*B?2n*N*N:a-N*B,ps)<<BigInt(ps.length+1))
}

function gf2(rows){
 const basis=new Map();
 for(let v of rows)while(v){const k=v.toString(2).length;if(basis.has(k))v^=basis.get(k);else{basis.set(k,v);break}}
 return basis.size
}

function torsion(n){return [null,["0","1","0"],[String(n),"1","0"],[String(-n),"1","0"]]}

function rankProof(n,points){
 const rows=[kummer(n,torsion(n)[1]),kummer(n,torsion(n)[2]),...points.map(p=>kummer(n,p))];
 return {lower:gf2(rows)-2,kummerRows:rows.map(String)}
}

function discover(n,known,input,maxHalves=8){
 ck(known.length===1&&rankProof(n,known).lower===1,"expected one certified mod-2 generator");
 ck(Number.isInteger(maxHalves)&&maxHalves>=0&&maxHalves<=16,"invalid halving bound");
 const source=normalized(n,input),steps=[],seen=new Set();let p=source;
 const P=normalized(n,known[0]),T=torsion(n);
 for(let k=0;k<=maxHalves;k++){
  const proof=rankProof(n,[P,p]);
  if(proof.lower===2)return {input:source,point:p,steps,proof};
  ck(proof.lower===1,"unexpected lower bound");
  if(k===maxHalves||p===null||seen.has(JSON.stringify(p)))break;
  seen.add(JSON.stringify(p));let next=null;
  for(let e=0;e<=1;e++)for(let j=0;j<T.length;j++){
   const K=kummer(n,p)^(e?kummer(n,P):0n)^kummer(n,T[j]);
   if(K!==0n)continue;
   const d=add(n,add(n,p,e?opposite(P):null),T[j]);
   if(d===null)return {input:source,point:null,steps,reason:"known combination"};
   const q=half(n,d);ck(q!==null,"zero Kummer class did not halve");
   ck(equalPoint(add(n,q,q),d),"invalid recovery");
   ck(next===null,"nonunique coset");
   next={subtractKnown:e,torsionIndex:j,difference:d,half:q}
  }
  ck(next!==null,"no known Kummer representative");
  steps.push(next);p=next.half
 }
 return {input:source,point:null,steps,reason:"no new class within bound"}
}

function modeValid(mode){return mode==="auto"||mode==="targeted"}

function emit(n,mode,quartic,opts={}){
 ck(Number.isSafeInteger(n)&&n>0&&modeValid(mode),"invalid job");
 const {effort=2,two=10000,four=100000,eight=100000000}=opts;
 for(const [k,v] of Object.entries({effort,two,four,eight}))ck(Number.isSafeInteger(v)&&v>0&&v<=(k==="effort"?20:1000000000000),"invalid "+k);
 const lines=[
 "// BSD stage 45: exact points are independently verified outside Magma.",
 "SetSeed(1);",
 "Q := Rationals(); Z := Integers();",
 `n := ${n};`,
 "E := EllipticCurve([Q|0,0,0,-n^2,0]);",
 `mode := "${mode}";`,
 "procedure RecordPoint(n,mode,P,source,i,j,k)",
 "    if P[3] eq 0 or P[2] eq 0 then return; end if;",
 "    x := P[1]/P[3]; y := P[2]/P[3];",
 "    assert y^2 eq x^3-n^2*x;",
 "    ok,b := IsSquare(Denominator(x)); assert ok and b gt 0;",
 "    assert Denominator(y*b^3) eq 1;",
 '    printf "BSD45 POINT %o %o %o %o %o %o %o %o %o\\n", n,mode,source,i,j,k,Numerator(x),b,Integers()!(y*b^3);',
 "end procedure;",
 'printf "BSD45 START %o %o\\n", n,mode;'
 ];
 if(mode==="auto"){
  lines.push(`bounds,gens,sha := MordellWeilShaInformation(E : Effort:=${effort}, RankOnly:=false);`,
  "for i in [1..#gens] do",
  '    RecordPoint(n,mode,E!gens[i],"generators",i,0,0);',
  "end for;",
  'printf "BSD45 BOUNDS %o %o %o\\n",n,bounds[1],bounds[2];')
 }else{
  ck(Array.isArray(quartic)&&quartic.length===5&&quartic.every(x=>typeof x==="string"&&/^-?(0|[1-9]\d*)$/.test(x))&&BigInt(quartic[0])!==0n,"invalid quartic");
  lines.push("R<t> := PolynomialRing(Q);",
  `cf := [Q|${quartic.join(",")}];`,
  "f := &+[cf[i]*t^(5-i) : i in [1..5]];",
  "assert Degree(f) eq 4 and Degree(GCD(f,Derivative(f))) eq 0;",
  "C := HyperellipticCurve(f);",
  "_,m2 := AssociatedEllipticCurve(C : E:=E);",
  `for X in Points(C : Bound:=${two}) do`,
  '    RecordPoint(n,mode,m2(X),"two",1,0,0);',
  "end for;",
  "pure := TwoDescent(E : RemoveTorsion:=true);",
  "F := FourDescent(C : RemoveTorsion:=false, IgnoreRealSolubility:=false);",
  'printf "BSD45 FOUR %o %o\\n",n,#F;',
  "for j in [1..#F] do",
  "    assert IsQuadricIntersection(F[j]);",
  "    _,m4 := AssociatedEllipticCurve(F[j] : E:=E);",
  `    for X in PointsQI(F[j],${four} : OnlyOne:=false) do`,
  '        RecordPoint(n,mode,m4(X),"four",1,j,0);',
  "    end for;",
  "    pairings := [CasselsTatePairing(F[j],D) : D in pure];",
  "    if exists{v : v in pairings | v ne 0} then",
  '        printf "BSD45 SKIP %o %o\\n",n,j;',
  "        continue;",
  "    end if;",
  "    G,ms := EightDescent(F[j] : BadPrimesHypothesis:=false, DontTestLocalSolvabilityAt:={}, StopWhenFoundPoint:=false);",
  '    printf "BSD45 EIGHT %o %o %o\\n",n,j,#G;',
  "    assert #G eq #ms;",
  "    for k in [1..#G] do",
  `        for X in PointSearch(G[k],${eight} : Dimension:=1, OnlyOne:=false) do`,
  '            RecordPoint(n,mode,m4(ms[k](X)),"eight",1,j,k);',
  "        end for;",
  "    end for;",
  "end for;")
 }
 lines.push('printf "BSD45 END %o %o\\n",n,mode;',"quit;");
 return lines.join("\n")+"\n"
}

function parse(log,targets){
 let job=null,end=false;const points=[],events=[];
 const num=s=>{ck(/^(0|[1-9]\d*)$/.test(s),"invalid integer");const v=Number(s);ck(Number.isSafeInteger(v),"unsafe integer");return v};
 for(const raw of log.split(/\r?\n/)){
  const line=raw.trim();if(!line.startsWith("BSD45"))continue;
  const [prefix,kind,...a]=line.split(/\s+/);ck(prefix==="BSD45","malformed marker");
  if(kind==="START"){
   ck(!job&&a.length===2&&targets.includes(num(a[0]))&&modeValid(a[1]),"bad START");
   job={n:num(a[0]),mode:a[1]};continue
  }
  ck(job&&!end&&num(a[0])===job.n,"out-of-order or foreign marker");
  if(kind==="END"){ck(a.length===2&&a[1]===job.mode,"bad END");end=true;continue}
  if(kind==="POINT"){
   ck(a.length===9&&a[1]===job.mode,"bad point marker");
   const [n,mode,source,i,j,k,x,b,y]=a,idx=[i,j,k].map(num);
   ck(mode==="auto"?source==="generators"&&idx[0]>0&&idx[1]===0&&idx[2]===0:source==="two"?idx[0]===1&&idx[1]===0&&idx[2]===0:source==="four"?idx[0]===1&&idx[1]>0&&idx[2]===0:source==="eight"&&idx[0]===1&&idx[1]>0&&idx[2]>0,"bad point source");
   const point=normalized(job.n,[x,b,y]);points.push({source,indices:idx,point});continue
  }
  const lens={BOUNDS:3,FOUR:2,SKIP:2,EIGHT:3};
  ck(lens[kind]===a.length&&(job.mode==="auto"?kind==="BOUNDS":kind!=="BOUNDS"),"bad event");
  const values=a.slice(1).map(num);
  if(kind==="BOUNDS")ck(values[0]<=values[1],"bad bounds");
  if(kind==="SKIP"||kind==="EIGHT")ck(values[0]>0,"bad cover index");
  events.push({kind,values})
 }
 ck(job!==null,"missing START");
 return {...job,completeMarker:end,points,reportedEvents:events}
}

function importJobs(rows,logs,maxHalves=8){
 const results=rows.map(r=>{
  ck(r.rank===1&&r.points.length===1&&rankProof(r.n,r.points).lower===1,"invalid prior");
  return {n:r.n,rankLower:1,rankUpper:r.certificate.upper,points:r.points.slice(),jobs:[],attempts:[],hits:[]}
 });
 for(const log of logs){
  const job=parse(log,results.map(r=>r.n)),r=results.find(r=>r.n===job.n);
  r.jobs.push({mode:job.mode,completeMarker:job.completeMarker,reportedEvents:job.reportedEvents,pointCount:job.points.length});
  for(const entry of job.points){
   if(r.rankLower===2)break;
   const h=discover(r.n,r.points,entry.point,maxHalves);
   r.attempts.push({...entry,...h});
   if(h.point!==null){r.points.push(h.point);r.rankLower=2;r.hits.push({...entry,...h})}
  }
 }
 return {summary:{targets:results.length,logs:logs.length,completedMarkers:results.reduce((s,r)=>s+r.jobs.filter(j=>j.completeMarker).length,0),pointRecords:results.reduce((s,r)=>s+r.jobs.reduce((t,j)=>t+j.pointCount,0),0),newRankTwo:results.filter(r=>r.rankLower===2).length,rankOneOnly:results.filter(r=>r.rankLower===1).length},rows:results}
}

function selftest(control,rows){
 const [P,Q]=control.points,n=control.n;
 ck(rankProof(n,[P,Q]).lower===2,"control rank");
 const checks=[];
 for(const r of rows){
  ck(equalPoint(rankProof(r.n,r.points).kummerRows,r.certificate.kummerRows),"prior Kummer mismatch");
  ck(rankProof(r.n,r.points).lower===1,"prior rank");
  const d=add(r.n,r.points[0],r.points[0]);
  ck(equalPoint(add(r.n,half(r.n,d),half(r.n,d)),d),"prior doubling/halving");
 }
 let R=Q;
 for(let k=1;k<=3;k++){
  R=add(n,R,R);ck(rankProof(n,[P,R]).lower===1,"masked control");
  const h=discover(n,[P],R,8);ck(h.point!==null&&h.steps.length===k&&h.proof.lower===2,"recover hidden class");
  checks.push({doublings:k,halvings:h.steps.length,rank:h.proof.lower})
 }
 const mix=add(n,add(n,P,R),torsion(n)[2]),hm=discover(n,[P],mix);
 ck(hm.point!==null&&hm.proof.lower===2&&hm.steps.length===3,"mixed point recovery");
 const no=discover(n,[P],add(n,P,P));ck(no.point===null,"spurious independence");
 const bounded=discover(n,[P],R,2);ck(bounded.point===null,"halving bound");
 const log=`BSD45 START ${n} auto\nBSD45 POINT ${n} auto generators 1 0 0 ${R.join(" ")}\n`;
 const fake=[{n,rank:1,points:[P],certificate:{upper:2}}],partial=importJobs(fake,[log]);
 ck(partial.summary.completedMarkers===0&&partial.summary.newRankTwo===1,"partial witness");
 const full=importJobs(fake,[log+`BSD45 BOUNDS ${n} 2 2\nBSD45 END ${n} auto\n`]);
 ck(full.summary.completedMarkers===1&&full.summary.newRankTwo===1,"full witness");
 const duplicate=importJobs(fake,[log,log]);ck(duplicate.summary.newRankTwo===1&&duplicate.summary.pointRecords===2,"duplicate log");
 const reject=[log.replace(R.join(" "),"3 1 1"),log.replace(`POINT ${n}`,`POINT 41`),log+`BSD45 END ${n} targeted\n`,log+`BSD45 END ${n} auto\nBSD45 BOUNDS ${n} 2 2\n`,"BSD45 BOUNDS "+n+" 2 2\n"];
 for(const l of reject){let bad=false;try{importJobs(fake,[l])}catch{bad=true}ck(bad,"invalid log accepted")}
 const a=emit(n,"auto",null),b=emit(n,"targeted",["1","0","0","0","1"]);
 ck(a.includes("Effort:=2")&&b.includes("EightDescent")&&b.includes("BadPrimesHypothesis:=false")&&b.includes("DontTestLocalSolvabilityAt:={}"),"emitter regression");
 return {control:n,priorCertificates:rows.length,maskedControls:checks,mixedPointHalvings:hm.steps.length,knownCombinationRejected:true,boundedSearchRejected:true,partialLogRecovered:true,duplicateLogDeduplicated:true,invalidLogsRejected:reject.length,emitterModes:2}
}

export {normalized,add,half,rankProof,discover,emit,parse,importJobs,selftest};

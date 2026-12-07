import {sqrtInt} from "./triangle.mjs";
import {span,setup,reconstruct,positiveClasses} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";
import {quartic,evaluate} from "./quartic-reduced.mjs";
import {improve,primesTo,checkTransform} from "./quartic-invariant.mjs";
import {verifyTangent,checkLocal} from "./four-global.mjs";
import {hilbert} from "./cassels.mjs";

function ck(ok,msg){if(!ok)throw Error(msg)}
function abs(a){return a<0n?-a:a}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function sq(a){if(a<0n)return null;const t=sqrtInt(a);return t*t===a?t:null}
function fourth(a){const b=sq(a);return b===null?null:sq(b)}
function invs(f){const [a,b,c,d,e]=f,I=12n*a*e-3n*b*d+c*c,J=72n*a*c*e+9n*b*c*d-27n*a*d*d-27n*b*b*e-2n*c*c*c;return {I,J,D:4n*I**3n-J*J}}
function scaleJacobian(n,f){const {I,J,D}=invs(f),num=27n*I,den=BigInt(n)**2n,g=gcd(num,den),a=fourth(num/g),b=fourth(den/g);ck(D!==0n&&J===0n&&a!==null&&b!==null&&a>0n&&b>0n,"wrong Jacobian");return {I:String(I),J:String(J),discriminantInvariant:String(D),jacobianScale:[String(a),String(b)]}}
function charts(n,c,ps){
 const out=[];
 for(let k=0;k<3;k++){
  const order=[(k+1)%3,(k+2)%3,k],P=[c.tangents[k].base[1],c.tangents[k].base[2],c.tangents[k].base[0]],f=quartic(n,c.ds,order,P),R=improve(f,n,ps);
  checkTransform(f,R);const invariants=scaleJacobian(n,R.f);
  out.push({k,order,contact:P,original:f.map(String),quartic:R.f.map(String),matrix:R.M.map(String),scale:String(R.scale),...invariants})
 }
 const height=q=>q.quartic.map(BigInt).reduce((a,b)=>a>abs(b)?a:abs(b),0n);
 return out.sort((a,b)=>height(a)<height(b)?-1:height(a)>height(b)?1:a.k-b.k)
}
function localAudit(n,c,classes){
 verifyTangent(n,c);ck(c.twists.length===16&&new Set(c.twists.map(t=>t.a+","+t.b)).size===16,"twist fiber");
 const rows=[];
 for(const t of c.twists){
  const finite=t.finite.map(i=>c.finite[i]);checkLocal(n,c,{a:t.a,b:t.b,real:c.real[t.real],finite});
  const values=classes.map(ds=>{
   const places=finite.map(v=>({p:v.p,bit:v.values.reduce((b,x,i)=>b^hilbert(BigInt(x),BigInt(ds[i]),BigInt(v.p)),0)}));
   // At infinity every target squareclass is positive.
   const bit=places.reduce((b,v)=>b^v.bit,0);
   ck(bit===0,"nonzero Cassels pairing on purported liftable class");
   return {ds,places,bit}
  });
  rows.push({a:t.a,b:t.b,real:t.real,finite:t.finite,values})
 }
 return rows
}
function run(s29,s41,s26){
 const prior=new Map(s29.rows.map(r=>[r.n,r])),analytic=new Map(s26.rows.map(r=>[r.n,r])),ps=primesTo(10000),rows=[];
 for(const r of s41.rows.filter(r=>r.rank<2)){
  const pre=certificate(r.n,r.points),sp=span(r.n,r.points),p=prior.get(r.n),an=analytic.get(r.n);
  ck(pre.lower===1&&pre.upper===2&&r.rank===1&&sp.size===4&&p&&an?.analyticRank===2,"prior certificate");
  const classes=positiveClasses(r.n);
  ck(classes.length===8,"positive Selmer size");
  const missing=classes.filter(ds=>!sp.has(ds.slice(0,2).join(",")));
  ck(missing.length===4,"missing coset size");
  const cs=p.covers.filter(c=>missing.some(ds=>same(ds,c.ds)));ck(cs.length===1,"missing class representative");
  const c=cs[0],local=localAudit(r.n,c,classes),models=charts(r.n,c,ps);
  rows.push({n:r.n,rankLower:pre.lower,rankUpper:pre.upper,analyticRank:an.analyticRank,points:r.points,knownClasses:[...sp.values()],missingClasses:missing,ds:c.ds,local,models,selected:models[0].k,backend:"not-run"})
 }
 return {summary:{targets:rows.length,missingCosetRepresentatives:rows.length,verifiedLocalFourCoverTwists:rows.reduce((s,r)=>s+r.local.length,0),casselsPairingEvaluations:rows.reduce((s,r)=>s+r.local.reduce((v,t)=>v+t.values.length,0),0),nonzeroCasselsPairings:0,verifiedTwoCoverQuartics:rows.reduce((s,r)=>s+r.models.length,0),magmaJobsPrepared:rows.length,eightCoveringsComputed:0,newRankTwo:0,rankOneOnly:rows.length},rows}
}
function verifyReport(s29,s41,s26,report){ck(same(run(s29,s41,s26),report),"audit replay mismatch");return true}
function pointFromChart(n,ds,T,a,b){
 const R={M:T.matrix.map(BigInt),scale:BigInt(T.scale),f:T.quartic.map(BigInt)};checkTransform(T.original.map(BigInt),R);
 const z=sq(evaluate(R.f,a,b));if(z===null||!z)return null;
 const x=R.M[0]*a+R.M[1]*b,y=R.M[2]*a+R.M[3]*b;
 ck(evaluate(T.original.map(BigInt),x,y)===(R.scale*z)**2n,"mapped root");
 return reconstruct(n,ds,T.order,T.contact,x,y)
}
function controlChart(){
 const n=41,ds=[1,2,2],c={ds,tangents:[{base:["0","1","1"]},{base:["1","5","3"]},{base:["1","7","2"]}]},models=charts(n,c,primesTo(10000)),Q=[29n,20n,21n];
 const expected=["841","1","24360"];
 for(const T of models){
  const P=T.contact.map(BigInt),X=[Q[T.order[0]],Q[T.order[1]],1n],p=P.findIndex(v=>v!==0n),ind=[0,1,2].filter(i=>i!==p),u=ind.map(i=>P[p]*X[i]-X[p]*P[i]);
  ck(u.some(Boolean),"exceptional test contact");
  const M=T.matrix.map(BigInt);let a=M[3]*u[0]-M[1]*u[1],b=-M[2]*u[0]+M[0]*u[1],g=gcd(a,b);a/=g;b/=g;
  ck(same(pointFromChart(n,ds,T,a,b),expected),"positive quartic map control")
 }
 return {n,charts:models.length,point:expected,rank:certificate(n,[expected]).lower}
}
function normalizePoint(n,p){
 ck(Array.isArray(p)&&p.length===3&&p.every(x=>typeof x==="string"&&/^-?(0|[1-9][0-9]*)$/.test(x)),"invalid exact coordinate syntax");
 let [a,b,c]=p.map(BigInt);ck(b>0n,"invalid denominator");const N=BigInt(n);
 ck(c*c===a*a*a-N*N*a*b**4n,"off-curve imported point");
 if(c<0n)c=-c;
 const d=gcd(a,b*b),den=b*b/d,B=sq(den);ck(B!==null&&b%B===0n,"denominator not square");
 const k=b/B;ck(c%k**3n===0n&&a%k**2n===0n,"bad denominator normalization");
 return [a/k**2n,B,c/k**3n].map(String)
}
function importLog(report,log){
 const rows=report.rows.map(r=>({n:r.n,rank:r.rankLower,points:r.points.slice(),hits:[]}));
 const map=new Map(rows.map(r=>[r.n,r]));let candidates=0,dependent=0;
 for(const line of log.split(/\r?\n/)){
  if(!line.startsWith("BSD42 POINT "))continue;
  const m=/^BSD42 POINT ([1-9][0-9]*) (two|four|eight|generators) ([0-9]+) ([0-9]+) (-?(?:0|[1-9][0-9]*)) ([1-9][0-9]*) (-?(?:0|[1-9][0-9]*))$/.exec(line.trim());ck(m,"malformed point record");
  const n=Number(m[1]),r=map.get(n);ck(Number.isSafeInteger(n)&&r,"point for unexpected target");const p=normalizePoint(n,m.slice(5,8));candidates++;
  const pre=certificate(n,r.points),c=certificate(n,[...r.points,p]);ck(pre.lower===r.rank&&c.upper===2&&c.lower>=r.rank&&c.lower<=r.rank+1,"invalid rank change");
  if(c.lower===r.rank){dependent++;continue}
  r.points.push(p);r.rank=c.lower;r.hits.push({source:m[2],fourIndex:Number(m[3]),eightIndex:Number(m[4]),point:p,certificate:c})
 }
 return {summary:{targets:rows.length,candidates,dependent,newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length},rows}
}
function selftest(s39){
 const chart=controlChart(),r=s39.rows.find(r=>r.n===7747);ck(r?.rank===2,"missing import control");
 const fake={rows:[{n:r.n,rankLower:1,points:[r.points[0]]}]},prefix="BSD42 POINT 7747 eight 1 1 ",log=prefix+r.points[1].join(" "),res=importLog(fake,log+"\n"+log);
 ck(res.summary.newRankTwo===1&&res.summary.dependent===1&&same(res.rows[0].points,r.points),"positive import control");
 let rejected=false;try{importLog(fake,prefix+"3 1 1")}catch{rejected=true}ck(rejected,"off-curve input accepted");
 rejected=false;try{importLog(fake,log.replace("7747","41"))}catch{rejected=true}ck(rejected,"unexpected curve accepted");
 return {chart,import:{n:7747,rank:2,duplicateRejectedAsDependent:true,invalidRejected:true}}
}
function emitMagma(row,bounds={two:10000,four:100000,eight:100000000},grh=false){
 ck(row&&row.models.length&&row.rankLower===1,"missing target");
 for(const k of ["two","four","eight"])ck(Number.isSafeInteger(bounds[k])&&bounds[k]>=1&&bounds[k]<=1000000000000,"invalid search bound");
 const f=row.models[0].quartic.map(BigInt),p=row.points[0].map(BigInt),n=BigInt(row.n);
 // Input is a genuine degree-4 2-cover, not a projected norm-pencil curve.
 return [
 "// BSD stage 42: generated target; Magma v2.30-1 documented intrinsics.",
 "// Positive point coordinates are independently verified by the Node importer.",
 "SetSeed(1);",
 ...(grh?['SetClassGroupBounds("GRH");','print "BSD42 CONDITIONAL_CLASS_GROUP_BOUNDS GRH";']:[]),
 "Q := Rationals(); Z := Integers();",
 "n := "+n+";",
 "E := EllipticCurve([Q|0,0,0,-n^2,0]);",
 "P := E![Q|"+p[0]+"/"+p[1]+"^2,"+p[2]+"/"+p[1]+"^3,1];",
 "known := ["+row.knownClasses.map(x=>"["+x.join(",")+"]").join(",")+"];",
 "R<t> := PolynomialRing(Q);",
 ].concat([
 "cf := [Q|"+f.join(",")+"];",
 "f := &+[ cf[i]*t^(5-i) : i in [1..5] ];",
 "assert Degree(f) eq 4 and Degree(GCD(f,Derivative(f))) eq 0;",
 "C := HyperellipticCurve(f);",
 "function RecordPoint(n,E,known,P,source,i,j)",
 "    if P[3] eq 0 or P[2] eq 0 then return false; end if;",
 "    x := P[1]/P[3];",
 "    if x lt 0 then P := P+E![0,0,1]; end if;",
 "    x := P[1]/P[3]; y := P[2]/P[3];",
 "    assert x gt n and y^2 eq x^3-n^2*x;",
 "    for d in known do",
 "        if IsSquare(x/d[1]) and IsSquare((x-n)/d[2]) then return false; end if;",
 "    end for;",
 "    ok,b := IsSquare(Denominator(x)); assert ok and b gt 0;",
 "    assert Denominator(y*b^3) eq 1;",
 "    printf \"BSD42 POINT %o %o %o %o %o %o %o\\n\", n,source,i,j,Numerator(x),b,Integers()!(y*b^3);",
 "    return true;",
 "end function;",
 "printf \"BSD42 START %o\\n\",n;",
 "_,m2 := AssociatedEllipticCurve(C : E:=E);",
 "for X in Points(C : Bound:="+bounds.two+") do",
 "    if RecordPoint(n,E,known,m2(X),\"two\",0,0) then quit; end if;",
 "end for;",
 "pure := TwoDescent(E : RemoveTorsion:=true);",
 "for D in pure do",
 "    cp := CasselsTatePairing(C,D); printf \"BSD42 PAIR2 %o %o\\n\",n,cp;",
 "    assert cp eq 0;",
 "end for;",
 "F := FourDescent(C : RemoveTorsion:=false);",
 "printf \"BSD42 FOUR %o %o\\n\",n,#F;",
 "for i in [1..#F] do",
 "    assert IsQuadricIntersection(F[i]);",
 "    _,m4 := AssociatedEllipticCurve(F[i] : E:=E);",
 "    for X in PointsQI(F[i],"+bounds.four+" : OnlyOne:=false) do",
 "        if RecordPoint(n,E,known,m4(X),\"four\",i,0) then quit; end if;",
 "    end for;",
 "    for D in pure do",
 "        cp := CasselsTatePairing(F[i],D); printf \"BSD42 PAIR4 %o %o %o\\n\",n,i,cp;",
 "        assert cp eq 0;",
 "    end for;",
 "    G,ms := EightDescent(F[i] : BadPrimesHypothesis:=false, StopWhenFoundPoint:=false);",
 "    printf \"BSD42 EIGHT %o %o %o\\n\",n,i,#G;",
 "    for j in [1..#G] do",
 "        for X in PointSearch(G[j],"+bounds.eight+" : Dimension:=1, OnlyOne:=false) do",
 "            if RecordPoint(n,E,known,m4(ms[j](X)),\"eight\",i,j) then quit; end if;",
 "        end for;",
 "    end for;",
 "end for;",
 "printf \"BSD42 EXHAUSTED %o\\n\",n;",
 "quit;"
 ]).join("\n")+"\n"
}
export {run,verifyReport,selftest,emitMagma,importLog};

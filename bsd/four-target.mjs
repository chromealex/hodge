import {positiveClasses,span,contact} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";
import {lift} from "./four-cover.mjs";
import {checkLocal,verifyTangent} from "./four-global.mjs";

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function product(a,b){const g=Number(gcd(BigInt(a),BigInt(b)));return (a/g)*(b/g)}

function key(a){return a.slice(0,2).join(",")}

function extend(space,ds){
 const next=new Set(space);for(const x of space){const a=x.split(",").map(Number);next.add(key([product(a[0],ds[0]),product(a[1],ds[1])]))}return next
}

function exactContact(h,d,e){
 // A² - p B² = p T²: if p=u²+v², use A=p,B=u,T=v.
 if(d===1&&e===h&&h>0){
  for(let t=1;t*t<h;t++){const z=h-t*t,b=Math.floor(Math.sqrt(z));if(b*b===z)return [h,b,t]}
 }
 return null
}

function tangents(n,ds){
 const off=[0,-n,n],out=[];
 for(let i=0;i<3;i++){
   const j=(i+1)%3,k=(i+2)%3,h=off[j]-off[k];
   let P=null;
   for(const B of [64,256,1024,2048]){P=contact(h,ds[j],ds[k],B);if(P)break}
   if(!P)P=exactContact(h,ds[j],ds[k]);
   if(!P)return null;
   let [A,B,T]=P.map(BigInt),g=gcd(gcd(A,B),T);
   if(!g||BigInt(ds[j])*A*A-BigInt(ds[k])*B*B!==BigInt(h)*T*T)throw Error("invalid contact");
   A/=g;B/=g;T/=g;
   const L=[-BigInt(h)*T,0n,0n,0n];L[j+1]=BigInt(ds[j])*A;L[k+1]=-BigInt(ds[k])*B;
   g=L.reduce(gcd,0n);if(!g)throw Error("zero tangent");
   out.push({base:[T,A,B].map(String),line:L.map(x=>String(x/g))})
 }
 return out
}

function pack(n,cover){
 verifyTangent(n,cover);
 const real=[],finite=[],rmap=new Map(),fmap=new Map(),twists=[];
 const index=(obj,arr,map)=>{const s=JSON.stringify(obj);if(!map.has(s)){map.set(s,arr.length);arr.push(obj)}return map.get(s)};
 for(const l of cover.lifts){
  checkLocal(n,cover,l);
  twists.push({a:l.a,b:l.b,real:index(l.real,real,rmap),finite:l.finite.map(e=>index(e,finite,fmap))});
 }
 return {ds:cover.ds,tangents:cover.tangents,real,finite,twists}
}

function verifyPacked(n,c){
 verifyTangent(n,c);
 const ids=new Set();
 for(const t of c.twists){
  const k=`${t.a},${t.b}`;
  if(ids.has(k)||!Number.isInteger(t.real)||!c.real[t.real]||t.finite.some(i=>!Number.isInteger(i)||!c.finite[i]))throw Error("invalid packed lift");
  ids.add(k);checkLocal(n,c,{a:t.a,b:t.b,real:c.real[t.real],finite:t.finite.map(i=>c.finite[i])})
 }
 return true
}

function run(s28,s27){
 const targets=s28.rows.filter(r=>r.rank<2),prior=new Map(s27.rows.map(r=>[r.n,r]));
 const rows=[];let attempted=0,missing=0,localFailures=0,empty=0,total=0;
 for(const r of targets){
  const c=certificate(r.n,r.points),p=prior.get(r.n);
  if(c.lower!==r.rank||c.upper!==2||!p?.selected)throw Error("target mismatch "+r.n);
  let space=new Set(span(r.n,r.points).keys());
  if(space.size!==2**(r.rank+1))throw Error("span mismatch");
  const covers=[],unresolved=[];
  const cs=positiveClasses(r.n).sort((a,b)=>Math.max(...a)-Math.max(...b)||a[0]-b[0]||a[1]-b[1]);
  for(const ds of cs){
   if(space.size===8)break;
   if(space.has(key(ds)))continue;
   attempted++;
   const ts=tangents(r.n,ds);
   if(!ts){missing++;unresolved.push({ds,reason:"bounded conic contact search"});continue}
   let C;
   try{C=lift(r.n,{ds,tangents:ts,entries:[]})}catch(e){localFailures++;unresolved.push({ds,reason:e.message});continue}
   if(!C.lifts.length){empty++;unresolved.push({ds,reason:"no supported local twist found; requires audit"});continue}
   const packed=pack(r.n,C);
   if(packed.twists.length!==16)throw Error("unexpected fiber size "+r.n+" "+packed.twists.length);
   verifyPacked(r.n,packed);
   const next=extend(space,ds);if(next.size!==2*space.size)throw Error("basis extension");
   space=next;total+=packed.twists.length;covers.push(packed)
  }
  rows.push({n:r.n,rankLower:r.rank,missingDimension:2-r.rank,coveredDimension:covers.length,complete:space.size===8,covers,unresolved})
 }
 return {summary:{targets:rows.length,missingPureClasses:rows.reduce((s,r)=>s+r.missingDimension,0),attemptedClasses:attempted,missingContacts:missing,localSearchFailures:localFailures,emptySupportedFibers:empty,coveredClasses:rows.reduce((s,r)=>s+r.coveredDimension,0),completeCurves:rows.filter(r=>r.complete).length,unresolvedCurves:rows.filter(r=>!r.complete).map(r=>r.n),locallySolubleTwistModels:total},rows}
}

function selftest(){
 const a=tangents(41,[1,2,2]),b=tangents(17,[1,2,2]);
 if(!a||!b)throw Error("control contacts");
 const A=pack(41,lift(41,{ds:[1,2,2],tangents:a,entries:[]})),B=lift(17,{ds:[1,2,2],tangents:b,entries:[]});
 if(A.twists.length!==16||B.lifts.length!==0)throw Error("control lift");
 verifyPacked(41,A);return true
}

export {run,verifyPacked,selftest};

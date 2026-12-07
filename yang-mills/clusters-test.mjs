import { Q, add, sub, mul, div, cmp, pow, expUpper, besselSeries, fact, serialize } from "./two-plaquettes.mjs";
import { step, face, fk, ek, vertices, edges, incident, incidence, enumerate, surface, boxSurface, surfaceActivity, clusterCertificate, tailPerFace, verify } from "./clusters.mjs";

function runTests(){let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000000n/a[1])/1e12;
t("each edge has six distinct incident faces",()=>{const es=edges(face([0,0,0,0],0,1));return es.every(e=>incident(e).length===6&&new Set(incident(e).map(fk)).size===6&&incident(e).every(f=>edges(f).includes(e)))});
t("root plaquette has twenty neighbors",()=>{const f=face([0,0,0,0],0,1),s=new Set(edges(f).flatMap(e=>incident(e).map(fk)));s.delete(fk(f));return s.size===20});
t("exhaustive first closed supports up to six",()=>{const e=enumerate();return e.visited===3878&&[1,2,3,4,5].every(n=>e.counts[n]===0)&&e.counts[6]===4});
t("all minimal supports are elementary cube boundaries",()=>{const e=enumerate(),target=[];for(const a of [2,3])for(const h of [-1,0])target.push(boxSurface(step([0,0,0,0],a,h),[0,1,a],[1,1,1]).map(fk).sort().join("|"));return e.closed.map(F=>F.map(fk).sort().join("|")).sort().join(";")===target.sort().join(";")});
t("all six root orientations have same count",()=>{for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){const e=enumerate(face([2,-1,3,0],a,b));if(e.closed.length!==4||e.closed.some(F=>F.length!==6))return false}return true});
t("sphere topology cube and rectangular box",()=>[[1,1,1],[2,1,1],[2,3,1]].every(n=>{const s=surface(boxSurface([0,0,0,0],[0,2,3],n));return s.valid&&s.euler===2&&2*s.edges===4*s.faces}));
t("open surface rejected",()=>!surface([face([0,0,0,0],0,1)]).valid);
t("disconnected surface rejected",()=>!surface([...boxSurface([0,0,0,0],[0,1,2],[1,1,1]),...boxSurface([5,0,0,0],[0,1,2],[1,1,1])]).valid);
t("two cubes touching only at vertex rejected",()=>!surface([...boxSurface([0,0,0,0],[0,1,2],[1,1,1]),...boxSurface([1,1,1,0],[0,1,2],[1,1,1])]).valid);
t("cube activity exact intervals tighten",()=>{const F=boxSurface([0,0,0,0],[0,1,2],[1,1,1]),a=surfaceActivity(Q(1n),F,2,12),b=surfaceActivity(Q(1n),F,5,24);return cmp(a.activityLower,b.activityLower)<=0&&cmp(b.activityUpper,a.activityUpper)<=0&&cmp(b.activityLower,Q(0n))>0});
t("cube leading coefficient beta^6/1024",()=>{const beta=Q(1n,100n),c=surfaceActivity(beta,boxSurface([0,0,0,0],[0,1,2],[1,1,1]),4,16),v=div(c.activityLower,pow(beta,6));return Math.abs(num(v)-1/1024)<1e-7});
t("normalized pressure leading coefficient",()=>eq(mul(Q(2n,3n),Q(1n,1024n)),Q(1n,1536n)));
t("complex KP disk certified with weight",()=>{const c=clusterCertificate(1n,200n);return c.certified&&verify(1n,200n,c)&&cmp(c.kpUpperPerFace,c.a)<0&&cmp(tailPerFace(c,10),tailPerFace(c,9))<0});
t("coarser upper disk fails honestly",()=>!clusterCertificate(1n,50n).certified);
t("forged physical gap rejected",()=>{const c=clusterCertificate(1n,200n);c.physicalGapCertified=true;return !verify(1n,200n,c)});
t("invalid inputs rejected",()=>[()=>enumerate(undefined,7),()=>face([0,0,0,0],1,1),()=>clusterCertificate(0n,1n),()=>clusterCertificate(1n,200n,24,1n,2n)].every(f=>{try{f();return false}catch{return true}}));
return {status:"PASS",passed}}
console.log(JSON.stringify(runTests(),null,2));

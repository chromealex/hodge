import { Q, add, sub, mul, div, cmp, pow, max, serialize } from "./two-plaquettes.mjs";
import { rat, positiveCount, expBound, certificate, verify, tileRate, jointTail, connectedTail, mod, numericShape, canonical, tileOf, plan, plannedTail, tileFaces, reflectInTile, frustratedExterior, frustrationAudit, frustrationBound } from "./large-fields.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000n/a[1])/1e9;
 const shape=[64n,64n,64n,64n],beta=Q(10000n),c=certificate(beta,shape,Q(1n,2n));
 t("volume tiling and exact entropy factor",()=>c.tiles*96n===c.faces&&c.eligibleFacesPerTile===24&&eq(c.entropyPerTileUpper,mul(Q(96n),c.weak.logRatioPerFaceUpper))&&eq(c.costPerFace,Q(4375n,4n)));
 t("strict joint and connected suppression in example",()=>c.nontrivialJoint&&c.exponentialClusterSuppression&&cmp(c.clusterRateLower,Q(100n))>0&&verify(beta,shape,Q(1n,2n),c));
 t("small beta honest vacuous bound",()=>{const a=certificate(Q(8n),shape,Q(1n,2n)),b=jointTail(a,10n);return !a.nontrivialJoint&&!a.exponentialClusterSuppression&&eq(b.probabilityUpper,Q(1n))});
 t("joint tail ceil eligible count",()=>[1n,4n,5n,8n,9n].every(k=>{const a=jointTail(c,k);return a.guaranteedEligibleFaces===(k+3n)/4n&&eq(a.exponentialRateLower,mul(Q((k+3n)/4n),c.jointRatePerFour))}));
 t("tile count rate and positivity",()=>eq(tileRate(c,1),c.jointRatePerFour)&&eq(tileRate(c,2),add(tileRate(c,1),c.costPerFace))&&eq(tileRate(c,0),Q(0n)));
 t("rooted animal and anywhere union",()=>{const a=connectedTail(c,5n),b=connectedTail(c,5n,true);return eq(a.rawRateLower,sub(jointTail(c,5n).exponentialRateLower,mul(Q(4n),c.animalLogUpper)))&&eq(b.exponentialRateLower,max(Q(0n),sub(a.rawRateLower,b.volumeLogUpper)))});
 t("large symbolic exponent and volume",()=>{const a=certificate(Q(1000000n),Array(4).fill(10n**20n),Q(1n,10n));return a.exponentialClusterSuppression&&connectedTail(a,1000n,true).probabilityUpper===null});
 const small=[4,8,4,8],origin=[1,0,1,0],tile=[1,3,1,3],F=tileFaces(small,origin,tile);
 t("24 distinct eligible faces across periodic seams",()=>F.length===24&&new Set(F.map(f=>f.join(","))).size===24&&F.every(f=>tileOf(small,f,origin)===tile.join(",")));
 t("reflection preserves eligible template",()=>[0,1,2,3].every(axis=>{const ref=F.map(f=>reflectInTile(small,f,origin,tile,axis));return ref.map(f=>f.join(",")).sort().join("|")===F.map(f=>f.join(",")).sort().join("|")&&ref.every((f,i)=>reflectInTile(small,f,origin,tile,axis).join(",")===F[i].join(","))}));
 t("each face eligible in exactly four origins",()=>F.every(f=>{const p=plan(small,[f]);return p.allOrigins.filter(x=>x.count===1).length===4}));
 t("full tile cover distinct faces and exact count",()=>{const S=[4,4,4,4],o=[0,0,0,0],all=[];for(let mask=0;mask<16;mask++)all.push(...tileFaces(S,o,Array.from({length:4},(_,i)=>(mask>>i)&1)));return all.length===16*24&&new Set(all.map(f=>f.join(","))).size===all.length});
 t("arbitrary set plan guarantees ceil k/4",()=>{const S=[4,4,4,4],all=[];for(let x=0;x<4;x++)for(let mu=0;mu<4;mu++)for(let nu=mu+1;nu<4;nu++)all.push([x,1,2,3,mu,nu]);const p=plan(S,all);return p.best.count>=6&&p.allOrigins.reduce((a,b)=>a+b.count,0)===96});
 t("planned tile rate improves universal set rate",()=>{const a=certificate(beta,small.map(BigInt),Q(1n,2n)),b=plannedTail(a,F),d=jointTail(a,24n);return b.plan.best.count===24&&b.plan.best.tiles.length===1&&eq(b.exponentialRateLower,tileRate(a,24))&&cmp(b.exponentialRateLower,d.exponentialRateLower)>=0});
 t("periodic canonical duplicates rejected",()=>{try{plan(small,[F[0],[F[0][0]+small[0],...F[0].slice(1)]]);return false}catch{return true}});
 t("all six exterior orientations produce frustrated staple field",()=>[1,2,3].every(n=>[1,-1].every(d=>{const a=frustrationAudit([4,4,4,4],n,d);return a.stapleCount===6&&a.distinctOppositeLinks===6&&a.maxError<1e-10})));
 t("frustrated conditional probability tends to one",()=>{const a=frustrationBound(Q(10n)),b=frustrationBound(Q(20n));return eq(a.goodProbabilityUpper,Q(1n,1n<<18n))&&cmp(b.badProbabilityLower,a.badProbabilityLower)>0&&num(b.badProbabilityLower)>.999999});
 t("frustration small beta bound capped",()=>eq(frustrationBound(Q(1n,10n)).badProbabilityLower,Q(0n)));
 t("flags cannot promote to physical or conditional theorem",()=>{for(const key of ["physicalGapCertified","continuumCertified","conditionalSuppressionCertified"]){const a=certificate(beta,shape,Q(1n,2n));a[key]=true;if(verify(beta,shape,Q(1n,2n),a))return false}return true});
 t("invalid inputs rejected",()=>[()=>certificate(Q(7n),shape,Q(1n)),()=>certificate(beta,[6n,4n,4n,4n],Q(1n)),()=>certificate(beta,shape,Q(0n)),()=>certificate(beta,shape,Q(3n)),()=>jointTail(c,0n),()=>connectedTail(c,c.faces+1n),()=>tileRate(c,25),()=>frustrationBound(Q(0n)),()=>plan(small,[[0,0,0,0,2,1]])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

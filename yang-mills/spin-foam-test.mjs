import { Q, add, sub, mul, div, cmp, pow, expUpper, besselSeries, fact, serialize } from "./two-plaquettes.mjs";
import { face, fk, edges, incidence, surface, boxSurface, surfaceActivity, step } from "./clusters.mjs";
import { partition, inspect, fusionAllowed, allowedAssignment, representationBounds, groupWeights, boundActivity, forest, factorPlan, factorizedActivity, twoCubes, verifyBound } from "./spin-foam.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000000n/a[1])/1e12;
 const cube=boxSurface([0,0,0,0],[0,1,2],[1,1,1]),D=twoCubes();
 t("singleton link exact cancellation",()=>{const c=boundActivity(Q(1n),[cube[0]]);return c.exactZero&&eq(c.activityAbsUpper,Q(0n))});
 t("sphere one degree-two component",()=>{const g=inspect(cube);return g.components.length===1&&g.componentSizes[0]===6&&g.treeEdges.length===5&&g.branch.length===0});
 t("branched two cubes sharing one edge",()=>{const g=inspect(D.faces);return g.componentSizes.join(",")==="6,6"&&g.treeEdges.length===10&&g.branch.length===1&&g.branch[0].degree===4&&g.branch[0].components.join(",")==="0,0,1,1"});
 t("fusion parity and polygon inequalities",()=>!fusionAllowed([1,1,1])&&!fusionAllowed([1,1,4])&&fusionAllowed([1,1,2])&&fusionAllowed([1,1,2,2]));
 t("fusion condition agrees with independent CG enumeration",()=>{const labels=[1,2,3,4];function cg(ns){let m=new Set([0]);for(const n of ns){const s=new Set();for(const a of m)for(let k=Math.abs(a-n);k<=a+n;k+=2)s.add(k);m=s}return m.has(0)}for(const a of labels)for(const b of labels)for(const c of labels)for(const d of labels)if(fusionAllowed([a,b,c,d])!==cg([a,b,c,d]))return false;return true});
 t("cube activity enclosure by general bound",()=>{const b=Q(2n),a=surfaceActivity(b,cube,8,24),c=boundActivity(b,cube,8,24);return cmp(a.activityLower,c.activityAbsUpper)<=0&&eq(a.activityUpper,c.componentProductUpper)&&verifyBound(b,cube,c)});
 t("group tail shrinks with cutoff",()=>{const b=Q(2n),a=boundActivity(b,D.faces,4,24),c=boundActivity(b,D.faces,8,24);return cmp(c.tailUpper,a.tailUpper)<0&&cmp(c.activityAbsUpper,a.activityAbsUpper)<=0});
 t("shared-edge forest gluing exact factorization",()=>{const a=factorizedActivity(Q(2n),D.faces,D.groups,6,24),b=surfaceActivity(Q(2n),cube,6,24);return a.certified&&a.plan.steps[0].sharedEdges.length===1&&eq(a.activityLower,pow(b.activityLower,2))&&eq(a.activityUpper,pow(b.activityUpper,2))});
 t("general majorant contains exact glued activity",()=>{const b=Q(2n),a=factorizedActivity(b,D.faces,D.groups,8,24),c=boundActivity(b,D.faces,8,24);return a.certified&&cmp(a.activityLower,c.activityAbsUpper)<=0&&eq(a.activityUpper,c.componentProductUpper)});
 t("forest detects a closed loop",()=>!forest(edges(face([0,0,0,0],0,1)))&&forest(edges(face([0,0,0,0],0,1)).slice(0,3)));
 t("closed loop separator does not factor by forest theorem",()=>{const p=factorPlan(cube,[[0],[1,2,3,4,5]]);return !p.certified});
 t("non-surface factor explicitly refused",()=>!factorizedActivity(Q(1n),[cube[0]],[[0]],4,16).certified);
 t("enumeration budget fallback retains entire upper sum",()=>{const a=boundActivity(Q(1n),D.faces,6,24,1),b=boundActivity(Q(1n),D.faces,6,24,100);return !a.enumerated&&a.admissibleAssignments===null&&b.enumerated&&cmp(a.activityAbsUpper,b.activityAbsUpper)>=0});
 t("synthetic branch labels reject odd and large spin",()=>{const g={components:[[0],[1],[2]],singletonEdges:[],branch:[{components:[0,1,2]}]};return !allowedAssignment(g,[1,1,1])&&!allowedAssignment(g,[1,1,4])&&allowedAssignment(g,[1,1,2])});
 t("degree-two contraction yields strict improvement",()=>{const c=boundActivity(Q(1n),D.faces,8,24);return cmp(c.activityAbsUpper,c.independentFaceUpper)<0&&num(div(c.activityAbsUpper,c.independentFaceUpper))<.01});
 t("tampered witness refused",()=>{const c=boundActivity(Q(1n),cube,6,24);c.physicalGapCertified=true;return !verifyBound(Q(1n),cube,c)});
 t("bad geometry and parameters refused",()=>[()=>inspect([]),()=>inspect([cube[0],cube[0]]),()=>factorPlan(cube,[[0],[0,1,2,3,4,5]]),()=>boundActivity(Q(0n),cube),()=>boundActivity(Q(1n),cube,0),()=>fusionAllowed([-1,1])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));

// Finite character-support checks for the stage 114 tangent-cone proof.
// This does not evaluate periods or decide the invariant Hodge rank.
function audit(){
const check=(x,m)=>{if(!x)throw Error(m)};
const K=[];
for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(j!==i)for(let k=0;k<6;k++)if(k!==i&&k!==j){const a=Array(6).fill(0);a[i]=1;a[j]=2;a[k]=3;K.push(a)}
K.sort((a,b)=>a.join("").localeCompare(b.join("")));
const key=a=>a.slice(0,5).map(x=>(x-a[5]+60)%6).join("");
const doubled=K.map(a=>key(a.map(x=>2*x))),cubed=K.map(a=>key(a.map(x=>3*x)));
const groups=new Map();
for(let i=0;i<K.length;i++){const c=doubled[i];if(!groups.has(c))groups.set(c,[]);groups.get(c).push(i)}
check(K.length===120&&new Set(K.map(key)).size===120,"tangent characters");
check(groups.size===30&&[...groups.values()].every(g=>g.length===4),"square groups");
let crossPairs=0;
for(let i=0;i<120;i++)for(let j=i+1;j<120;j++)if(groups.has(key(K[i].map((x,l)=>x+K[j][l]))))crossPairs++;
check(crossPairs===0,"mixed pair hits square character");
const triA=[],triB=[],counts=Array(120).fill(0);
for(let i=0;i<120;i++)for(let j=i;j<120;j++)for(let k=j;k<120;k++){
 const a=K[i].map((x,l)=>x+K[j][l]+K[k][l]);
 if(!a.every(x=>(x-a[0]+60)%6===0))continue;
 const s=a.slice().sort((x,y)=>x-y).join("");
 check(s==="333333"||s==="000666","unexpected invariant triple");
 check(i<j&&j<k,"repeated invariant triple");
 if(s==="333333")triA.push([i,j,k]);else{triB.push([i,j,k]);for(const l of [i,j,k])counts[l]++}
}
check(triA.length===240&&triB.length===40&&counts.every(x=>x===1),"cubic partition");
const labels=["031200","102003","020301","200013","103200","230001","003210","002130","010302","100320","210030","003021","021300","302010","312000"];
const W=labels.map(s=>K.findIndex(a=>a.join("")===s));
check(W.every(i=>i>=0)&&new Set(W).size===15,"witness variables");
const target=new Set(W.map(i=>cubed[i]));
check(new Set(cubed).size===15&&target.size===15,"cube characters");
let tested=0;
for(let i=0;i<W.length;i++)for(let j=i;j<W.length;j++)for(let k=j;k<W.length;k++){
 if(i===k)continue;tested++;
 const a=K[W[i]].map((x,l)=>x+K[W[j]][l]+K[W[k]][l]);
 check(!target.has(key(a)),"mixed triple hits selected cube");
}
return {status:"PASS",tangentVariables:120,squareGroups:30,variablesPerSquareGroup:4,mixedPairHits:crossPairs,typeATriples:triA.length,typeBTriples:triB.length,typeBIncidences:counts.every(x=>x===1),cubeGroups:15,cubeAvoidanceSubspace:labels,mixedTriplesTested:tested};
}
console.log(JSON.stringify(audit(),null,2));

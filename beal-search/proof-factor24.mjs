import {writeFileSync} from 'node:fs';
function audit(){
const check=(x,m)=>{if(!x)throw Error(m)};
const p=13,mod=a=>(a%p+p)%p,inv=a=>{for(let x=1;x<p;x++)if(mod(a*x)===1)return x;throw Error("inv")};
const canon=a=>{a=a.map(mod);return a.find(x=>x)>6?a.map(x=>mod(-x)):a};
const key=a=>canon(a).join(",");
const matrices=new Map();
for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++)if(mod(a*d-b*c)===1){const m=canon([a,b,c,d]);matrices.set(key(m),m)}
const G=[...matrices.values()],idx=new Map(G.map((m,i)=>[key(m),i])),n=G.length;
check(n===1092,"group order");
const ei=idx.get("1,0,0,1");
const product=(a,b)=>idx.get(key([a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]]));
const mul=G.map(a=>Uint16Array.from(G.map(b=>product(a,b))));
const inverses=G.map(m=>idx.get(key([m[3],-m[1],-m[2],m[0]])));
const lines=Array.from({length:14},(_,i)=>i===13?[1,0]:[i,1]);
const action=(m,[a,b])=>{const x=mod(m[0]*a+m[1]*b),y=mod(m[2]*a+m[3]*b);return y===0?13:mod(x*inv(y))};
const perms=G.map(m=>lines.map(v=>action(m,v)));
function cyclic(i){const h=[ei];let j=i;while(j!==ei){h.push(j);j=mul[j][i];check(h.length<=n,"cyclic order")}return h}
const hs=[[0,-1,1,0],[0,-1,1,1],[1,1,0,1]].map(m=>cyclic(idx.get(key(m))));
check(String(hs.map(h=>h.length))==="2,3,13","branch inertia");
const conjugates=G.map((_,g)=>G.map((_,x)=>mul[mul[g][x]][inverses[g]]));
const sets=hs.map(h=>new Set(h));
const chi=G.map((_,g)=>{const fixed=sets.reduce((s,H,i)=>{const a=conjugates.reduce((c,row)=>c+Number(H.has(row[g])),0);check(a%hs[i].length===0,"coset trace");return s+a/hs[i].length},0);return 2+(g===ei?n:0)-fixed});
check(chi[ei]===100&&chi.reduce((a,b)=>a+b,0)===0,"H1 character");
const U=[];for(let i=0;i<14;i++){const h=G.map((_,j)=>j).filter(j=>perms[j][i]===i&&(mod(G[j][0]+G[j][3])===2||mod(G[j][0]+G[j][3])===11));check(h.length===13,"unipotent group");for(const a of h)for(const b of h)check(h.includes(mul[a][b]),"subgroup");U.push(h)}
const weights=Array(n).fill(0);for(const h of U)for(const g of h)weights[g]++;
check(weights[ei]===14&&weights.reduce((a,b)=>a+b,0)===182&&weights.filter(x=>x===1).length===168,"weights");
const trace=a=>a.reduce((s,x,i)=>s+x*BigInt(chi[i]),0n);
const support=weights.map((w,i)=>[i,BigInt(w)]).filter(x=>x[1]);
const convolve=(a,b)=>{const r=Array(n).fill(0n);for(let i=0;i<n;i++)if(a[i])for(const [j,w] of b)r[mul[i][j]]+=a[i]*w;return r};
let z=Array(n).fill(0n);z[ei]=1n;const moments=[];
for(let k=1;k<=4;k++){z=convolve(z,support);moments.push(trace(z));}
check(moments[3]-52n*moments[2]+676n*moments[1]===0n,"projector square norm");
check(moments[0]===728n,"rank");
function invariants(H){const t=H.reduce((s,g)=>s+chi[g],0);check(t%H.length===0,"invariant rank");return t/H.length}
function productTrace(H){let t=0n;for(const [a,w] of support)for(const b of H)t+=w*BigInt(chi[mul[a][b]]);check(t%BigInt(26*H.length)===0n,"projector invariant rank");return Number(t/BigInt(26*H.length))}
const torus=G.map((_,i)=>i).filter(i=>perms[i][0]===0&&perms[i][13]===13);
const splitNormal=G.map((_,i)=>i).filter(i=>[perms[i][0],perms[i][13]].sort((a,b)=>a-b).join()==="0,13");
const nonsplitGen=G.findIndex((m,i)=>cyclic(i).length===7),ns=cyclic(nonsplitGen),nsSet=new Set(ns);
const nsNormal=G.map((_,i)=>i).filter(i=>nsSet.has(conjugates[i][nonsplitGen]));
const groups=[["unipotent",U[0]],["splitCartan",torus],["splitNormalizer",splitNormal],["nonsplitCartan",ns],["nonsplitNormalizer",nsNormal]];
const quotients=groups.map(([name,H])=>({name,order:H.length,genus:invariants(H)/2,B14Dimension:productTrace(H)/2,C36Dimension:(invariants(H)-productTrace(H))/2}));

const normProjectors=[];
for(const [name,H] of groups.filter(([name])=>name.endsWith("Normalizer"))){
 const subgroups=new Map();
 for(let g=0;g<n;g++){const h=H.map(x=>conjugates[g][x]).sort((a,b)=>a-b);subgroups.set(h.join(","),h)}
 const count=subgroups.size;
 const w=Array(n).fill(0);for(const h of subgroups.values())for(const g of h)w[g]++;
 check(w.reduce((s,x)=>s+x,0)===count*H.length,"normalizer weight sum");
 const supp=w.map((v,i)=>[i,BigInt(v)]).filter(x=>x[1]);
 let a=Array(n).fill(0n);a[ei]=1n;const ts=[];
 for(let i=0;i<4;i++){a=convolve(a,supp);ts.push(trace(a))}
 check(ts[0]%72n===0n,"normalizer scaling");const scale=ts[0]/72n;
 check(ts[3]-2n*scale*ts[2]+scale*scale*ts[1]===0n,"normalizer projector");
 check(trace(convolve(w.map(BigInt),support))===0n,"orthogonality");
 check(count=== (name==="splitNormalizer"?91:78),"normalizer count");
 normProjectors.push({name,conjugateSubgroups:count,integerScale:String(scale),integerTraceMoments:ts.map(String),projectorTrace:Number(ts[0]/scale),squareNorm:String(ts[3]-2n*scale*ts[2]+scale*scale*ts[1]),crossTrace:"0"});
}
return {normProjectors,status:"PASS",groupOrder:n,homologyDimension:chi[ei],unipotentSubgroups:U.length,unipotentInvariantDimensions:U.map(invariants),integerTraceMoments:moments.map(String),projectorTrace:Number(moments[0]/26n),projectorSquareNorm:String(moments[3]-52n*moments[2]+676n*moments[1]),abelianDimensions:[14,36],quotients};
}
const out=JSON.stringify(audit(),null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);

// Stages 281–282: actual phase-group character coverage.
function audit(){
const I=[0,1,2,3,4,5],mod=x=>(x%6+6)%6;
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const pairings=xs=>xs.length===0?[[]]:xs.slice(1).flatMap(b=>pairings(xs.filter(x=>x!==xs[0]&&x!==b)).map(p=>[[xs[0],b],...p]));
const ps=pairings(I),ts=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){let a=[i,j,k];ts.push([a,I.filter(x=>!a.includes(x))])}
function subgroup(gens){
const key=a=>a.map(x=>mod(x-a[5])).join(',');
const zero=I.map(()=>0),seen=new Map([[key(zero),zero]]),queue=[zero];
for(let i=0;i<queue.length;i++)for(const g of gens){const x=queue[i].map((v,j)=>mod(v+g[j]));const h=key(x);if(!seen.has(h)){seen.set(h,x);queue.push(x)}}
return [...seen.values()]
}
const H=subgroup([[3,3,0,0,0,0],[0,0,3,3,0,0]]),K=subgroup([[3,3,0,0,0,0],[0,0,3,3,0,0],[1,1,-1,-1,0,0]]);
const H3=subgroup([[1,-1,0,0,0,0],[1,0,-1,0,0,0]]),K3=subgroup([[1,-1,0,0,0,0],[1,0,-1,0,0,0],[0,0,0,3,-3,0]]);
ck(H.length===4&&K.length===12&&H3.length===36&&K3.length===72,'subgroup orders');
const dot=(a,b)=>mod(a.reduce((s,v,j)=>s+v*b[j],0));
const trivial=(a,g)=>g.every(v=>dot(a,v)===0);
const perms=xs=>xs.length===0?[[]]:xs.flatMap(x=>perms(xs.filter(y=>y!==x)).map(p=>[x,...p]));
const P=perms(I);let h=0,k=0,both=0,missing=0;
for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++)for(let d=0;d<6;d++){
 const v=[a,b,c,d,mod(-a-b-c-d),0];
 const x=ps.some(p=>{const s=p.map(([i,j])=>mod(v[i]+v[j]));return s.every(t=>t%2===0)&&new Set(s).size>1});
 const y=ts.some(([a,b])=>a.every(i=>v[i]===v[a[0]])&&b.some(i=>b.some(j=>(v[i]-v[j])%2!==0)));
 const x2=P.some(p=>{let w=p.map(i=>v[i]);return trivial(w,H)&&!trivial(w,K)});
 const y2=P.some(p=>{let w=p.map(i=>v[i]);return trivial(w,H3)&&!trivial(w,K3)});
 ck(x===x2&&y===y2,'character criteria from actual groups');
 h+=+x;k+=+y;both+=+(x&&y);if(!x&&!y){missing++;ck(v.every(t=>t===0),'uncovered trivial only')}
}
ck(h===1250&&k===405&&both===360&&missing===1,'coverage');
return {status:'PASS',checks,characters:1296,hesse:h,k3:k,overlap:both,missing};
}
console.log(JSON.stringify(audit(),null,2));

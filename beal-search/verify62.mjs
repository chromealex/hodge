function audit62(){
const mod=x=>(x%3+3)%3;
function rank(a,n){a=a.map(r=>r.map(mod));let h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=a[h][j];a[h]=a[h].map(x=>mod(x*u));for(let k=h+1;k<a.length;k++){let v=a[k][j];a[k]=a[k].map((x,t)=>mod(x-v*a[h][t]));}h++;}return h;}
const pair=(x,y,n)=>mod(x.slice(0,n).reduce((s,a,i)=>s+a*y[n+i]-x[n+i]*y[i],0));
const n=2, all=Array.from({length:81},(_,k)=>Array.from({length:4},(_,i)=>Math.floor(k/3**i)%3));
const B=[[1,0,0,0],[0,1,0,0]];
let planes=new Map();
for(const x of all)for(const y of all){
 if(rank([x,y],4)!==2||pair(x,y,n))continue;
 const span=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)span.push(x.map((v,i)=>mod(a*v+b*y[i])).join(""));
 planes.set(span.sort().join(","),[x,y]);
}
let checks=0,exactBounds=0;
for(const G of planes.values())for(const x of all){
 if(!G.some(g=>g.some(v=>v))||rank([...G,x],4)!==2)continue;
 const K=x.some(v=>v)?[x]:[];
 const k=rank(K,4),r=rank([...B,...K],4)-2;
 const intersection=4-rank([...G,...B],4);
 // G intersect B is contained in B intersect K^perp.
 const bound=n-r;
 if(intersection>bound||intersection<k-r)throw Error("bad intersection bounds");
 if(intersection===bound)exactBounds++;
 checks++;
}
// Enumerate Lagrangian extensions of each one-dimensional isotropic K.
let sharp=0;
for(const x of all.filter(x=>x.some(Boolean))){
 const r=rank([...B,x],4)-2;
 const ds=[...planes.values()].filter(G=>rank([...G,x],4)===2).map(G=>4-rank([...G,...B],4));
 if(Math.min(...ds)!==1-r||Math.max(...ds)!==2-r)throw Error("sharpness");
 sharp++;
}
return {status:"PASS",lagrangians:planes.size,intersectionChecks:checks,upperBoundAttained:exactBounds,sharpnessChecks:sharp};
}
process.stdout.write(JSON.stringify(audit62(),null,2)+'\n');

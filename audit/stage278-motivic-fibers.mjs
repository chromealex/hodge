// Stages 277–278: finite norm-quadric fiber and skew-bracket checks.
function audit(){
let checks=0,points=0,brackets=0;
const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const mod=(a,p)=>(a%p+p)%p;
for(const p of [3,7,11]){
 const m=x=>mod(x,p);
 const q=x=>m(x.reduce((s,a)=>s+a*a,0));
 const neg=x=>x.map(a=>m(-a));
 const key=x=>x.join(',');
 const pts=[];
 for(let n=0;n<p**5;n++){
   let k=n,v=[];for(let i=0;i<5;i++){v.push(k%p);k=Math.floor(k/p)}
   if(q(v)===1)pts.push(v);
 }
 points+=pts.length;
 const odd=new Map(),even=new Map(),tracefree=new Map();
 for(const v of pts){
   const o=key(v.map(x=>m(q(v)*x)));
   const e=v.flatMap(a=>v.map(b=>m(a*b))), ek=key(e);
   const tf=key(e.map((a,i)=>m(5*a-(i%6===0?1:0))));
   ck(!odd.has(o),'odd map injective');odd.set(o,v);
   for(const [map,k] of [[even,ek],[tracefree,tf]]){
    if(map.has(k)){const u=map.get(k);ck(key(u)===key(neg(v)),'only antipodal collision')}
    else map.set(k,v);
   }
   ck(m(e.filter((_,i)=>i%6===0).reduce((a,b)=>a+b,0))===1,'contraction is norm');
   ck(q(neg(v))===1,'antipodal norm');
 }
 ck(odd.size===pts.length,'odd fibers');
 ck(2*even.size===pts.length&&2*tracefree.size===pts.length,'even fibers');
 ck(new Set(pts.map(q)).size===1,'radial map constant');
 // skew matrices: S=so4 on last 4 coordinates, T=mixed span
 const Z=()=>Array.from({length:5},()=>Array(5).fill(0));
 const E=(i,j)=>{const a=Z();a[i][j]=1;a[j][i]=-1;return a};
 const mm=(a,b)=>a.map(r=>b[0].map((_,j)=>m(r.reduce((s,x,i)=>s+x*b[i][j],0))));
 const sub=(a,b)=>a.map((r,i)=>r.map((v,j)=>m(v-b[i][j])));
 const eq=(a,b)=>a.every((r,i)=>r.every((v,j)=>m(v-b[i][j])===0));
 const comm=(a,b)=>sub(mm(a,b),mm(b,a));
 for(let i=1;i<5;i++)for(let j=i+1;j<5;j++){
   // [E(i,j),E(0,i)]=-E(0,j), [E(0,i),E(0,j)]=-E(i,j)
   ck(eq(comm(E(i,j),E(0,i)),E(j,0)),'stabilizer moves mixed directions');
   ck(eq(comm(E(0,i),E(0,j)),E(j,i)),'mixed brackets generate stabilizer');
   brackets+=2;
 }
}
return {status:'PASS',checks,points,brackets,fields:[3,7,11]}
}
console.log(JSON.stringify(audit(),null,2));

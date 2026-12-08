// Independent exact modular Lie-rank and character-census replay.
// Run: node audit/stage100-monodromy.mjs
function audit(){
const check=(x,m)=>{if(!x)throw Error(m)};
const p=101,mod=x=>((x%p)+p)%p,inv=x=>{x=mod(x);check(x!==0,"inverse");let y=1;for(let i=0;i<p-2;i++)y=y*x%p;return y};
const Z=()=>Array.from({length:5},()=>Array(5).fill(0)),I=Z();for(let i=0;i<5;i++)I[i][i]=1;
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>mod(v+b[i][j]))),scale=(a,c)=>a.map(r=>r.map(v=>mod(v*c))),sub=(a,b)=>add(a,scale(b,-1)),mul=(a,b)=>a.map(r=>b[0].map((_,j)=>mod(r.reduce((s,v,k)=>s+v*b[k][j],0)))),tr=a=>a[0].map((_,j)=>a.map(r=>r[j])),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),power=(a,n)=>{let b=I;for(let i=0;i<n;i++)b=mul(b,a);return b};
const rank=rows=>{const a=rows.map(r=>r.map(mod));let k=0;for(let j=0;j<a[0].length&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];a[k]=a[k].map(v=>mod(v*inv(a[k][j])));for(i=k+1;i<a.length;i++){let f=a[i][j];a[i]=a[i].map((v,l)=>mod(v-f*a[k][l]))}k++}return k};
const companion=c=>{const a=Z();for(let i=0;i<4;i++)a[i+1][i]=1;for(let i=0;i<5;i++)a[i][4]=mod(-c[i]);return a};
const A=companion([1,1,1,1,1]),B=companion([-1,5,-10,10,-5]);
const Q=[[265,151,-119,-329,-119],[151,265,151,-119,-329],[-119,151,265,151,-119],[-329,-119,151,265,151],[-119,-329,-119,151,265]].map(r=>r.map(mod));
check(eq(power(A,6),I)&&eq(power(sub(B,I),5),Z()),"local orders");check(rank(Q)===5&&eq(mul(mul(tr(A),Q),A),Q)&&eq(mul(mul(tr(B),Q),B),Q),"orthogonal form");
let L=Z();for(let j=1;j<=4;j++)L=add(L,scale(power(sub(B,I),j),(j%2?1:-1)*12/j));
const logs=Array.from({length:6},(_,i)=>mul(mul(power(A,i),L),power(A,6-i)));const bracket=(a,b)=>sub(mul(a,b),mul(b,a));const closure=logs.concat(logs.flatMap((a,i)=>logs.slice(i+1).map(b=>bracket(a,b))));
check(closure.every(m=>eq(add(mul(tr(m),Q),mul(Q,m)),Z())),"Lie form");const logRank=rank(logs.map(m=>m.flat())),lieRank=rank(closure.map(m=>m.flat()));check(logRank===6&&lieRank===10,"geometric Lie rank");
const unit=(i,j)=>{let a=Z();a[i][j]=1;return a};const roots=[[0,3],[1,4],[3,0],[4,1]].map(([i,j])=>sub(unit(i,2),unit(2,j)));
const rootRank=rank(roots.concat(roots.flatMap((a,i)=>roots.slice(i+1).map(b=>bracket(a,b)))).map(m=>m.flat()));check(rootRank===10,"short roots");
const q=53,m=x=>((x%q)+q)%q;const n=961n,a=-126n,b=-258695n;const f=[n**4n,a*n*n,b,a,1n].map(v=>m(Number(v%53n)));
function rem(f,g){let r=f.slice();for(let i=r.length-1;i>=g.length-1;i--){let c=r[i];for(let j=0;j<g.length;j++)r[i-g.length+1+j]=m(r[i-g.length+1+j]-c*g[j]);}return r.slice(0,g.length-1)}
let linear=0,quadratic=0;for(let i=0;i<q;i++){if(rem(f,[i,1]).every(x=>!x))linear++;for(let j=0;j<q;j++)if(rem(f,[i,j,1]).every(x=>!x))quadratic++}
check(linear===0&&quadratic===0,"quartic factors");
const sf=x=>{let y=1n;for(let d=2n;d*d<=x;d+=d===2n?1n:2n){let e=0;while(x%d===0n){x/=d;e^=1}if(e)y*=d}return y*x};
const D=a*a-4n*(b-2n*n*n),N=(2n*n*n+2n*a*n+b)*(2n*n*n-2n*a*n+b);check(sf(D)===2109706n&&sf(N)===193n,"square classes");
const h=[0,0,0,0,0],blocks=new Map(),pure=new Map(),mixed=new Map();let total=0;
const canonical=c=>Array.from({length:6},(_,s)=>c.map(x=>(x+s)%6).join("")).sort()[0];
const orbit=c=>[c,c.map(x=>(6-x)%6)].flatMap(v=>Array.from({length:6},(_,s)=>v.map(x=>(x+s)%6))).filter(v=>v.every(Boolean)).map(v=>v.slice().sort((a,b)=>a-b).join("")).sort()[0];
for(let i=0;i<6**4;i++){let k=i,c=[];for(let j=0;j<4;j++){c.push(k%6);k=Math.floor(k/6)}c.push((24-c.reduce((s,v)=>s+v,0))%6,0);let v=[0,0,0,0,0];for(let s=0;s<6;s++){const d=c.map(x=>(x+s)%6);if(d.some(x=>x===0))continue;const j=d.reduce((s,v)=>s+v,0)/6-1;v[j]++;h[j]++;total++}check(v.reduce((s,v)=>s+v,0)>0,"empty block");const key=orbit(c);const map=v[2]===v.reduce((s,v)=>s+v,0)?pure:mixed;const z=map.get(key)||{blocks:0,middle:0,dim:0};z.blocks++;z.middle+=v[2];z.dim+=v.reduce((s,v)=>s+v,0);map.set(key,z);blocks.set(canonical(c),v)}
const sum=(map,key)=>Array.from(map.values()).reduce((s,v)=>s+v[key],0);
check(total===2605&&blocks.size===1296&&h.join()==="1,426,1751,426,1","Hodge census");check(pure.size===4&&mixed.size===8&&sum(pure,"blocks")===750&&sum(pure,"middle")===1170&&sum(mixed,"middle")===581,"pure mixed census");
const expected={"111111":[1,1],"111135":[30,30],"111144":[15,30],"111225":[120,120],"111234":[240,240],"111333":[20,40],"112233":[90,90],"122223":[30,30]};
for(const [k,[nb,nm]] of Object.entries(expected))check(mixed.get(k)?.blocks===nb&&mixed.get(k)?.middle===nm,"mixed orbit "+k);
return {status:"PASS",geometric:{modulus:p,logRank,lieRank,rootRank},arithmetic:{modulus:q,quartic:f,linearFactors:linear,monicQuadraticFactors:quadratic,discriminantSquareclasses:[String(sf(D)),String(sf(N))]},census:{total,blocks:blocks.size,hodge:h,pureBlocks:sum(pure,"blocks"),pureDimension:sum(pure,"dim"),mixedBlocks:sum(mixed,"blocks"),mixedMiddle:sum(mixed,"middle"),pureOrbits:Object.fromEntries(pure),mixedOrbits:Object.fromEntries(mixed)}}
}
console.log(JSON.stringify(audit(), null, 2));

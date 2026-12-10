import assert from 'node:assert/strict';
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0));
const mul=(a,b)=>{let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r};
let P=Array(11).fill(0),v=[1];const f=[1,3,-3,-4,1,1];
for(let k=0;k<=5;k++){for(let j=0;j<v.length;j++)P[5-k+j]+=f[k]*v[j];v=mul(v,[1,0,1]);}
assert.deepEqual(P,Array(11).fill(1));
assert.equal(-(675n**5n)*11n**12n,-439775555700494081513671875n);
assert.equal(-(675n**10n)*11n**27n,-257418779930323913710282945506127370324590587615966796875n);
let count=0;const R=(n,e)=>Math.min(7+2*n,11+n,9+n+e);
function visit(k,left,c){if(k===10){const n=c.reduce((a,b)=>a+b,0),e=c[2]+c[4]+c[6]+c[8],H=c[6]+c[7]+c[8]+c[9];
 const b=7+H+Math.min(c[9],1+c[2])+Math.min(c[8],2+c[3])+Math.min(c[7],1+c[4])+Math.min(c[6],2+c[5]);
 assert(Math.min(b,11+n-c[1])<=Math.min(7+2*H,11+n-c[1],9+H+e));assert(Math.min(b,11+n-c[1])<=R(n,e));count++;return;}
 for(let i=0;i<=left;i++)visit(k+1,left-i,[...c,i]);}
visit(1,8,[0]);assert.equal(R(5,0),14);assert.equal(R(4,1),14);assert.equal(R(4,0),13);assert.equal(R(3,0),12);console.log({status:'PASS',count});

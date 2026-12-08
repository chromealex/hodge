// Exact Witt stabilizer sanity checks, stages 253–254.
import assert from 'node:assert/strict';
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const mm=(A,B)=>A.map(r=>tr(B).map(c=>r.reduce((s,x,i)=>s+x*c[i],0n)));
const Q=[[0n,0n,0n,1n,0n],[0n,0n,0n,0n,1n],[0n,0n,1n,0n,0n],[1n,0n,0n,0n,0n],[0n,1n,0n,0n,0n]];
function M(x,y,s){return [[1n,0n,x,-x*x/2n,s-x*y/2n],[0n,1n,y,-s-x*y/2n,-y*y/2n],[0n,0n,1n,-x,-y],[0n,0n,0n,1n,0n],[0n,0n,0n,0n,1n]]}
let checks=0;
for(let x=-4n;x<=4n;x+=2n)for(let y=-4n;y<=4n;y+=2n)for(let s=-2n;s<=2n;s++){
 const A=M(x,y,s);assert.deepEqual(mm(tr(A),mm(Q,A)),Q);checks++;
 for(let u=-2n;u<=2n;u+=2n)for(let v=-2n;v<=2n;v+=2n){
 assert.deepEqual(mm(A,M(u,v,1n)),M(x+u,y+v,s+1n+(u*y-x*v)/2n));checks++;
 }
}
console.log(JSON.stringify({status:'PASS',checks}));

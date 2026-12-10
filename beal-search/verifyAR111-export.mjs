import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const d=JSON.parse(readFileSync('/tmp/ar110-sieve-data.json','utf8'));
let bufs=[];
assert.equal(d.byBeta.length,11);
for(let b=0;b<11;b++){
 const rows=d.byBeta[b],buf=Buffer.alloc(4+7*rows.length);buf.writeUInt32LE(rows.length,0);
 const ids=new Set();
 rows.forEach((r,i)=>{const a=[r.s,r.k,r.u[0],r.u[1],r.n,r.y[0],r.y[1]];assert(a.every(v=>Number.isInteger(v)&&v>=0&&v<11));assert.equal(r.s,((r.S-2)%11+11)%11);let id=[r.t,...r.ex].join(',');assert(!ids.has(id));ids.add(id);for(let j=0;j<7;j++)buf[4+7*i+j]=a[j]});
 bufs.push(buf);
}
writeFileSync('/tmp/ar111-allrows.bin',Buffer.concat(bufs));
console.log(JSON.stringify({status:'PASS',rows:d.byBeta.map(r=>r.length),zeroSecond:d.byBeta.map(r=>r.filter(x=>x.s===0).length)}));

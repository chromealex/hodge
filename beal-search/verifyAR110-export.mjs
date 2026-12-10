import {readFileSync,writeFileSync} from 'node:fs';
const d=JSON.parse(readFileSync('/tmp/ar110-sieve-data.json','utf8'));
let bufs=[];
for(let b=0;b<11;b++){
 const rows=d.byBeta[b].filter(r=>r.s!==0), buf=Buffer.alloc(4+7*rows.length);buf.writeUInt32LE(rows.length,0);
 rows.forEach((r,i)=>{const a=[r.s,r.k,r.u[0],r.u[1],r.n,r.y[0],r.y[1]];for(let j=0;j<7;j++)buf[4+7*i+j]=a[j]});bufs.push(buf);
}
writeFileSync('/tmp/ar110-rows.bin',Buffer.concat(bufs));
console.log(JSON.stringify({status:'PASS',zeroSecondByD:Array.from({length:11},(_,dd)=>d.counts[0][dd][0][2]),nonzeroRows:d.byBeta.map(r=>r.filter(x=>x.s!==0).length)}));

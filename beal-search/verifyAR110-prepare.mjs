import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
const b=JSON.parse(readFileSync('/tmp/ar108-base.json','utf8'));
assert.equal(b.p,980893);assert.equal(b.all.length,8180);
assert.deepEqual(b.sing,[171339,872330,918117]);
if(process.argv[2]==='parameters'){
 for(const r of b.all)console.log(r.t);
}else{
 const traces=new Map();
 for(const line of readFileSync('/tmp/ar110-traces.txt','utf8').trim().split('\n')){
  const [t,tr,ok]=line.split(/\s+/).map(Number);
  assert(!traces.has(t)&&Number.isInteger(tr)&&tr>=0&&tr*tr<=4*b.p);
  assert.equal(ok,Number([5,6].includes(tr%11)));traces.set(t,ok);
 }
 assert.equal(traces.size,8180);assert(b.all.every(r=>traces.has(r.t)));
 b.all=b.all.filter(r=>traces.get(r.t));
 const counts=Array(11).fill(0);for(const r of b.all)counts[r.cs[0][1]]++;
 assert.equal(b.all.length,1308);
 assert.deepEqual(counts,[114,117,123,135,102,120,120,102,135,123,117]);
 writeFileSync('/tmp/ar110-base-filtered.json',JSON.stringify(b));
 console.log(JSON.stringify({status:'PASS',regular:b.all.length,counts,singularExcluded:33}));
}

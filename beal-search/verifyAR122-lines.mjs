import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const raw=readFileSync('/tmp/ar110-base-filtered.json');assert.equal(createHash('sha256').update(raw).digest('hex'),'b1e0a4beabfb67b1845b63b609626471394980811eeb3beeca971285aec660c6');
const d=JSON.parse(raw),m=x=>((x%11)+11)%11,iv=[0,1,6,4,3,9,2,8,7,5,10];
assert.equal(d.p,980893);assert.equal(d.all.length,1308);assert.deepEqual(d.P,[[0,2,6,9,4],[0,2,3,1,3],[0,2,6,8,8]]);
function shift(c,a){let r=c.slice(),b=1;for(let j=1;j<=4;j++){b=m(b*(a-j+1)*iv[j]);for(let i=j;i<5;i++)r[i]=m(r[i]+(j%2?-1:1)*b*c[i-j]);}return r}
let hist=new Map(),zero=[],byS=Array(11).fill(0),rejected=0;
for(let r of d.all){let ss=r.cs.map((c,i)=>Array.from({length:11},(_,a)=>shift(c,a).map((v,j)=>m(v-d.P[i][j]))));for(let a=0;a<11;a++)for(let b=0;b<11;b++){let c=m(-a-b),ds=[ss[0][a],ss[1][b],ss[2][c]];let s=ds[0][1];if(ds.some(v=>v[0]!==0||v[1]!==s))throw Error('first/second');let v=ds.map(v=>v[2]),u=ds.map(v=>v[3]),w=ds.map(v=>v[4]);let n=m(2*u[0]+4*u[1]+5*u[2]);if(!s&&(v[2]||m(v[0]+v[1]))) {rejected++;continue;}if(!s&&v.every(x=>!x)&&n){rejected++;continue;}if(!s&&v.every(x=>!x)&&u.every(x=>!x)&&(w[1]||m(w[0]+w[2]))){rejected++;continue;}let full=[s,...v,...u,...w],first=full.find(x=>x);let row={t:r.t,ex:[a,b,c],full};if(!first){zero.push(row);continue;}let key=full.map(x=>m(x*iv[first])).join(',');let arr=hist.get(key)||[];arr.push(row);hist.set(key,arr);byS[r.cs[0][1]]++;}}
let sizes={};for(let a of hist.values())sizes[a.length]=(sizes[a.length]||0)+1;let max=Math.max(...Object.keys(sizes).map(Number));const pairs=[...hist.values()].filter(a=>a.length>1);if(zero.length!==1||zero[0].t!==980891||zero[0].ex.some(Boolean)||max!==2||pairs.length!==41)throw Error('counts');const result={status:'PASS',zero,rejected,byS,distinct:hist.size,sizes,max,pairs};assert.equal(rejected+zero.length+byS.reduce((a,b)=>a+b,0),158268);assert.equal(rejected,13637);assert.equal(hist.size,144589);
writeFileSync('/tmp/ar122-lines.json',JSON.stringify(result,null,2));console.log(JSON.stringify({...result,pairs:undefined},null,2));

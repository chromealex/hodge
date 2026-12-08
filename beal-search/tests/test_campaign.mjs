import assert from 'node:assert/strict';
import {root,axes,cost,remaining,split,build} from '../campaign-core.mjs';
let checks=0;
for(const sig of [[3,4,5],[4,5,3],[3,5,4],[3,3,4],[3,4,3]])for(let N=1n;N<=150n;N+=7n)for(let B=0n;B<N;B+=11n){const [k,i,j]=axes(sig),u=root(N,sig[i]),v=root(N,sig[j]),rs=remaining(sig,N,B);for(let a=1n;a<=u;a++)for(let b=1n;b<=v;b++){const count=rs.filter(r=>r[0]<=a&&a<=r[1]&&r[2]<=b&&b<=r[3]).length;assert(count<=1);const p=a**BigInt(sig[i]),q=b**BigInt(sig[j]);const rhs=k===2?p+q:i===2?p:q;const missing=k===2?p+q:i===2?p-q:q-p;if(rhs>B&&rhs<=N&&missing>0n)assert.equal(count,1);checks++;}}
let tileChecks=0;
for(let w=1n;w<=9n;w++)for(let h=1n;h<=8n;h++)for(let m=1n;m<=12n;m++){const r=[9n,8n+w,17n,16n+h],ss=split(r,m);assert.equal(ss.reduce((a,x)=>a+cost(x),0n),cost(r));assert(ss.every(s=>cost(s)<=m));for(let i=r[0];i<=r[1];i++)for(let j=r[2];j<=r[3];j++){assert.equal(ss.filter(s=>s[0]<=i&&i<=s[1]&&s[2]<=j&&j<=s[3]).length,1);tileChecks++;}}
const n=10n**72n;const r=root(n,23);assert(r**23n<=n&&(r+1n)**23n>n);
const a=build([[3,5,7],[7,5,3],[3,3,3]],100000n,100000n,1000n,[],false);assert.equal(a.excluded.length,1);assert.equal(a.selected.length,3);
const b=build([[3,5,7]],100000n,100000n,1000n,[{kind:"external_report",signature:[3,5,7],limit:"100000"}],true);assert.equal(b.pairs,a.pairs);
console.log(JSON.stringify({status:"PASS",coverage_cells:checks,tile_cells:tileChecks,other_checks:4}));

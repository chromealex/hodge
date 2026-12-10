import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(process.argv[2]||'/tmp/ar110-base-filtered.json','utf8'));
const p=980893,xs=[62776,108563,809554],m=x=>((x%p)+p)%p,N=15;
function pow(a,n){a=m(a);let r=1;for(;n;n=Math.floor(n/2),a=m(a*a))if(n%2)r=m(r*a);return r}
const inv=new Int32Array(p);inv[1]=1;for(let i=2;i<p;i++)inv[i]=m(-Math.floor(p/i)*inv[p%i]);
for(let i=2;i*i<=p;i++)assert(p%i!==0);assert(xs.every(x=>pow(x,3)===5)&&new Set(xs).size===3);
assert.equal(d.p,p);assert.deepEqual(d.sing,[171339,872330,918117]);assert.equal(d.all.length,1308);
// Check exact input coverage against the complete AR108 census and the
// two identical AR110 trace replays; point counts themselves are AR110's dependency.
const raw=JSON.parse(readFileSync(process.argv[3]||'/tmp/ar108-base.json','utf8'));
const fast=readFileSync(process.argv[4]||'/tmp/ar110-traces.txt','utf8');
const direct=readFileSync(process.argv[5]||'/tmp/ar110-direct-traces.txt','utf8');
assert.equal(fast,direct);const traceRows=fast.trim().split('\n').map(l=>l.trim().split(/\s+/).map(Number));
assert.equal(raw.all.length,8180);assert.equal(traceRows.length,8180);
const ts=new Map();for(const [t,tr,ok] of traceRows){assert(!ts.has(t)&&Number.isInteger(tr)&&tr>=0&&tr*tr<=4*p);assert.equal(ok,Number([5,6].includes(tr%11)));ts.set(t,ok);}
assert(raw.all.every(r=>ts.has(r.t)));assert.deepEqual(d.all,raw.all.filter(r=>ts.get(r.t)));assert.equal(ts.get(p-2),1);
assert.equal(new Set(d.all.map(r=>r.t)).size,1308);
const mul=(a,b)=>Array.from({length:N},(_,i)=>m(a.slice(0,i+1).reduce((s,x,j)=>m(s+x*(b[i-j]||0)),0)));
function power(q,k){let r=Array(N).fill(0);r[0]=1;let term=r.slice(),c=1;for(let i=1;i<N;i++){term=mul(term,q);c=m(m(c*(k-i+1))*inv[i]);r=r.map((v,j)=>m(v+c*term[j]));}return r}
function rank(M){M=M.map(r=>r.slice());let r=0;for(let j=0;j<M[0].length&&r<M.length;j++){let i=r;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];let u=inv[M[r][j]];M[r]=M[r].map(v=>m(v*u));for(let a=r+1;a<M.length;a++){let v=M[a][j];if(v)M[a]=M[a].map((x,b)=>m(x-v*M[r][b]));}r++;}return r}
function rref(M){M=M.map(r=>r.slice());let r=0, piv=[];for(let j=0;j<M[0].length&&r<M.length;j++){let i=r;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];let u=inv[M[r][j]];M[r]=M[r].map(v=>m(v*u));for(let a=0;a<M.length;a++)if(a!==r){let v=M[a][j];if(v)M[a]=M[a].map((x,b)=>m(x-v*M[r][b]));}piv.push(j);r++;}return {M,piv}}
const z=232407;assert.equal(pow(z,11),1);assert.notEqual(z,1);
const ell=JSON.parse(readFileSync('/tmp/ar114-log.json','utf8')).logNPDivP;assert.equal(ell.length,15);
const off=JSON.parse(readFileSync('/tmp/ar115-offsets.json','utf8'));assert.equal(off.status,'PASS');assert.equal(off.p,p);assert.equal(off.rows.length,3924);assert(BigInt(off.order)%BigInt(p)!==0n);
const O=new Map(off.rows.map(r=>[`${r[0]},${r[1]},${r[2]}`,r[3]]));assert.equal(O.size,3924);
const eps=xs.map(x=>m(1-4*x+2*m(x*x)));const data=JSON.parse(readFileSync('/tmp/ar122-lines.json','utf8'));const need=new Set(data.pairs.flat().map(r=>[r.t,...r.ex].join(',')));const saved=new Map();let hist={},r1=[],r2multip=[],p2other=[],pSpace=null,branches=0;
function quotient(v){return v.slice(1).map((w,j)=>m(w-m(v[0]*inv[ell[0]])*ell[j+1]));}
assert(ell[0]!==0);
for(const r of [...d.all].sort((a,b)=>(b.t===p-2)-(a.t===p-2))){let t=r.t;assert.equal(m(m(r.us[0]*r.us[1])*r.us[2]),1);assert(Number.isInteger(t)&&t>=0&&t<p);let H=m(m(t*t)*t+5);assert(H);let q=[0,m(m(3*t*t)*inv[H]),m(3*t*inv[H]),inv[H],...Array(N-4).fill(0)],cols=[];
 for(let i=0;i<3;i++){let x=xs[i],v=m(t+x),e=eps[i];assert(v);assert.equal(pow(r.us[i],11),m(m(e*H)*pow(inv[v],3)));
  for(let j=0;j<5;j++){let k=m((j-10)*inv[11]),l=m(-2-3*k),hq=power(q,k),vq=power([0,inv[v],...Array(N-2).fill(0)],l),c0=m(m(m(3*e*x)*inv[11])*m(inv[v]*inv[v]));let c=mul(hq,vq).map(v=>m(v*c0));
   // Independent logarithmic derivative recurrence: H V F' = (k H' V + l H) F.
   const hp=[H,m(3*t*t),m(3*t),1],vp=[v,1];let hv=mul(hp,vp),dh=hp.slice(1).map((a,b)=>m(a*(b+1))),rhs=mul(dh,vp).map((a,b)=>m(k*a+l*(hp[b]||0)));
   let cc=[c0];for(let n=0;n<N-1;n++){let z=0;for(let j=0;j<=n;j++)z=m(z+rhs[j]*cc[n-j]);for(let j=1;j<=n;j++)z=m(z-m(hv[j]*(n-j+1))*cc[n-j+1]);cc.push(m(m(z*inv[hv[0]])*inv[n+1]));}assert.deepEqual(cc,c);cols.push(c);
  }
 }
 const M=Array.from({length:N},(_,j)=>cols.map(c=>c[j]));assert.equal(rank(M),15);
 const base=xs.map((X,i)=>O.get(`${t},${X},${r.us[i]}`));assert(base.every(a=>a&&a.length===5&&a.every(v=>Number.isInteger(v)&&v>=0&&v<p)));
 if(t===p-2){assert.deepEqual(r.us,[1,1,1]);pSpace=quotient(M[0]);assert(rank([pSpace])===1);}assert(pSpace);
 const factors=Array.from({length:3},(_,i)=>Array.from({length:11},(_,a)=>{const u=m(r.us[i]*pow(z,a));return Array.from({length:5},(_,j)=>pow(inv[u],10-j))}));
 const offsets=base.map(row=>Array.from({length:11},(_,a)=>row.map((v,j)=>m(v*pow(z,a*(j+1))))));
 for(let a=0;a<11;a++)for(let b=0;b<11;b++){
   const c=(22-a-b)%11,ds=[...factors[0][a],...factors[1][b],...factors[2][c]],v=[...offsets[0][a],...offsets[1][b],...offsets[2][c]];
   branches++;const T=quotient(M[0].map((x,j)=>m(x*ds[j]))),V=quotient(v),id=[t,a,b,c].join(',');const rr=rank([T,V]);assert(rank([T])===1);hist[rr]=(hist[rr]||0)+1;
   if(rr===1)r1.push({t,ex:[a,b,c]});else assert(rr===2);
   if(t===p-2&&a===0&&b===0){assert(rr===1);assert.deepEqual(T,pSpace);continue;}
   if(rr===1)r2multip.push(id);
   if(rank([pSpace,T,V])===rank([pSpace,T]))p2other.push(id);
   if(need.has(id))saved.set(id,[T,V]);
 }
}
assert.equal(branches,158268);assert.equal(saved.size,need.size);const pairResults=data.pairs.map(pair=>{const [A,B]=pair.map(r=>saved.get([r.t,...r.ex].join(',')));const rr=rank([...A,...B]);return {pair:pair.map(r=>({t:r.t,ex:r.ex})),rank:rr}});const pairHist={};for(const r of pairResults)pairHist[r.rank]=(pairHist[r.rank]||0)+1;
assert.deepEqual(hist,{'1':1,'2':158267});assert.deepEqual(r1,[{t:p-2,ex:[0,0,0]}]);assert.equal(r2multip.length,0);assert.equal(p2other.length,0);assert.deepEqual(pairHist,{'4':41});
console.log(JSON.stringify({status:'PASS',branches,hist,r1,r2multip,p2other,pairHist,pairResults},null,2));

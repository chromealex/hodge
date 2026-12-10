import assert from 'node:assert/strict';
const p=67,m=x=>((x%p)+p)%p;
const pow=(a,n)=>{let b=1;for(;n;n=Math.floor(n/2),a=m(a*a))if(n%2)b=m(b*a);return b};
const inv=a=>{assert(m(a));return pow(m(a),p-2)};
const xs=Array.from({length:p},(_,i)=>i).filter(x=>pow(x,3)===5),es=xs.map(x=>m(1-4*x+2*x*x));
assert.deepEqual(xs,[32,45,57]);
const pts=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)pts.push([1,a,b]);for(let a=0;a<p;a++)pts.push([0,1,a]);pts.push([0,0,1]);
let counts={},sets={};
for(const z of pts){const w=z.map((v,i)=>m(pow(es[i],4)*pow(v,11)));if(m(w.reduce((a,b)=>a+b,0)))continue;
 assert(!z.includes(0));let ts=[];
 for(let a=0;a<p;a++){let v=xs.map(x=>m(x*(a+x)));if(v.every((x,i)=>m(x*w[0]-v[0]*w[i])===0))ts.push(a);}
 assert.equal(ts.length,1);const t=ts[0];assert(m(t*t*t+5));counts[t]=(counts[t]||0)+1;
 const nz=z.reduce((a,b)=>m(a*b),1),u=z.map((v,i)=>m(nz*inv(m(es[i]*pow(v,3)))));
 assert.equal(u.reduce((a,b)=>m(a*b),1),1);
 for(let i=0;i<3;i++)assert.equal(pow(u[i],11),m(es[i]*m(t*t*t+5)*pow(inv(t+xs[i]),3)));
 (sets[t]??=new Set()).add(u.join(','));
}
assert.equal(pts.length,4557);assert.deepEqual(counts,{'38':121,'65':121});assert.equal(sets[38].size,121);assert.equal(sets[65].size,121);
const vals=es.map(e=>new Set(Array.from({length:p},(_,z)=>m(pow(e,4)*pow(z,11)))));let scales={};
for(let t=0;t<=p;t++){let n=0;const w=xs.map(x=>t===p?x:m(x*(t+x)));for(let c=1;c<p;c++)if(w.every((v,i)=>vals[i].has(m(c*v))))n++;if(n)scales[t]=n;}
assert.deepEqual(scales,{'38':6,'65':6});
const N=15,mul=(a,b)=>Array.from({length:N},(_,i)=>m(a.slice(0,i+1).reduce((s,x,j)=>m(s+x*(b[i-j]||0)),0)));
for(const [t,expected] of [[38,36],[65,46]]){
 const H=m(t*t*t+5);let cols=[];
 for(let i=0;i<3;i++){const x=xs[i],v=m(t+x),e=es[i],q=[0,m(3*t*t*inv(H)),m(3*t*inv(H)),inv(H),...Array(N-4).fill(0)];
 for(let j=0;j<5;j++){const k=m((j-10)*inv(11));let hp=Array(N).fill(0);hp[0]=1;let term=hp.slice(),coef=1;
 for(let l=1;l<N;l++){term=mul(term,q);coef=m(coef*(k-l+1)*inv(l));hp=hp.map((a,b)=>m(a+coef*term[b]));}
 let vp=Array(N).fill(0);vp[0]=1;for(let l=1;l<N;l++)vp[l]=m(vp[l-1]*(-3*k-2-l+1)*inv(l)*inv(v));
 cols.push(mul(hp,vp).map(a=>m(a*3*e*x*inv(11)*inv(v*v))));}}
 let A=Array.from({length:N},(_,i)=>cols.map(c=>c[i])),rank=0,det=1;
 for(let j=0;j<N;j++){let i=A.findIndex((r,i)=>i>=rank&&r[j]);if(i<0)continue;if(i!==rank){[A[i],A[rank]]=[A[rank],A[i]];det=m(-det);}
 const z=A[rank][j];det=m(det*z);A[rank]=A[rank].map(a=>m(a*inv(z)));
 for(let l=rank+1;l<N;l++){const z=A[l][j];A[l]=A[l].map((a,k)=>m(a-z*A[rank][k]));}rank++;}
 assert.equal(rank,15);assert.equal(det,expected);console.log({t,rank,det});}
console.log(JSON.stringify({status:'PASS',checked:pts.length,points:242,counts,scales}));

import assert from 'node:assert/strict';
for(const [p,expected] of [[67,46],[199,112],[1123,1006],[11551,8117]]){
 const m=x=>((x%p)+p)%p;
 const pow=(a,n)=>{let b=1;for(;n;n=Math.floor(n/2),a=m(a*a))if(n%2)b=m(b*a);return b};
 const inv=a=>{assert(m(a));return pow(m(a),p-2)};
 const N=15;
 const mul=(a,b)=>Array.from({length:N},(_,i)=>m(a.slice(0,i+1).reduce((s,x,j)=>m(s+x*(b[i-j]||0)),0)));
 const series=(a,k)=>{let r=Array(N).fill(0);r[0]=1;for(let i=1;i<N;i++)r[i]=m(r[i-1]*(k-i+1)*inv(i)*a);return r};
 const xs=Array.from({length:p},(_,i)=>i).filter(x=>pow(x,3)===5);
 assert.equal(xs.length,3);let cols=[];
 for(const x of xs){const v=m(x-2),e=m(1-4*x+2*x*x);
 const H=[1,m(-4),2,m(-inv(3)),...Array(N-4).fill(0)];
 for(let j=0;j<5;j++){const k=m((j-10)*inv(11));let hp=Array(N).fill(0);hp[0]=1;let term=hp.slice(),coef=1;let q=H.slice();q[0]=0;
 for(let i=1;i<N;i++){term=mul(term,q);coef=m(coef*(k-i+1)*inv(i));hp=hp.map((a,l)=>m(a+coef*term[l]));}
 const vp=series(inv(v),m(-3*k-2));cols.push(mul(hp,vp).map(a=>m(a*3*e*x*inv(11)*inv(v*v))));}}
 let A=Array.from({length:N},(_,i)=>cols.map(c=>c[i])),rank=0,det=1;
 for(let j=0;j<N;j++){let i=A.findIndex((r,i)=>i>=rank&&r[j]);if(i<0)continue;
 if(i!==rank){[A[i],A[rank]]=[A[rank],A[i]];det=m(-det)}
 const z=A[rank][j];det=m(det*z);A[rank]=A[rank].map(a=>m(a*inv(z)));
 for(let l=rank+1;l<N;l++){const z=A[l][j];A[l]=A[l].map((a,k)=>m(a-z*A[rank][k]))}rank++}
 assert.equal(rank,15);assert.equal(det,expected);console.log(JSON.stringify({p,xs,rank,det,status:'PASS'}));
}

// Exact finite-field fixtures for AR93. No p-adic rank claim.
import assert from 'node:assert/strict';
let count=0;
for(const p of [67,199]){
 const m=x=>((x%p)+p)%p;
 const pow=(x,n)=>{let a=1;for(;n;n=Math.floor(n/2),x=m(x*x))if(n%2)a=m(a*x);return a};
 const inv=x=>{assert(m(x));return pow(m(x),p-2)};
 const xs=Array.from({length:p},(_,x)=>x).filter(x=>pow(x,3)===5);
 assert.equal(xs.length,3);
 const es=xs.map(x=>m(1-4*x+2*x*x));
 for(let t=0;t<p;t++){
  const H=m(t*t*t+5);if(!H)continue;
  const vs=xs.map(x=>m(t+x));
  const roots=xs.map((x,i)=>Array.from({length:p-1},(_,j)=>j+1).filter(u=>pow(u,11)===m(es[i]*H*pow(inv(vs[i]),3))));
  for(const a of roots[0])for(const b of roots[1]){const c=inv(m(a*b));if(!roots[2].includes(c))continue;
   const us=[a,b,c],zs=xs.map((x,i)=>inv(m(x*pow(us[i],4)*vs[i])));
   const nz=zs.reduce((a,b)=>m(a*b),1);
   assert.equal(nz,inv(m(5*H)));
   assert.equal(xs.reduce((s,x,i)=>m(s+pow(es[i],4)*pow(zs[i],11)),0),0);
   for(let i=0;i<3;i++){
    const x=xs[i],u=us[i],e=es[i],v=vs[i],y=m((t-x)*inv(v));
    assert.equal(m(1+3*y*y),m(4*pow(u,11)*inv(e)));
    assert.equal(m(nz*inv(m(e*pow(zs[i],3)))),u);
    const dy=m(2*x*pow(inv(v),2));
    const du=m(3*e*y*dy*inv(m(22*pow(u,10))));
    assert.equal(m(6*y*dy),m(44*inv(e)*pow(u,10)*du));
   }
   count++;
  }
 }
}
assert(count>0);console.log(JSON.stringify({status:'PASS',count}));

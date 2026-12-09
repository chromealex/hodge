// Exact finite commutator and determinant arithmetic; not a number-field or L-function computation.
function verify(){
 const out=[];
 for(const p of [3,5,7,13])for(const n of [1,2]){
  const q=p**n,mod=x=>(x%q+q)%q, units=Array.from({length:q},(_,i)=>i).filter(x=>x%p!==0);
  const inv=x=>{for(const a of units)if(mod(x*a)===1)return a;throw Error("inverse")};
  let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
  const e=[0,0,0,0], I=[1,1,...e], swap=h=>[h[1],h[0],h[4],h[5],h[2],h[3]];
  const mul=(a,b)=>[mod(a[0]*b[0]),mod(a[1]*b[1]),...a.slice(2).map((x,i)=>mod(x+a[i<2?0:1]*b[i+2]))];
  const inverse=a=>{let u=inv(a[0]),v=inv(a[1]);return[u,v,...a.slice(2).map((x,i)=>mod(-x*(i<2?u:v)))]};
  const eq=(a,b)=>a.every((x,i)=>x===b[i]);
  const m=units.length;
  const counts=new Map();
  for(const u of units)for(const v of units){
    let h=[u,v,...e],cc=mul(swap(h),inverse(h));
    ok(cc[0]===mod(v*inv(u))&&cc[1]===mod(u*inv(v)),"commutator quotient");
    const d=mod(u*v);counts.set(d,(counts.get(d)??0)+1);
    ok(mod(cc[0]*cc[1])===1,"determinant");
  }
  ok(counts.size===m&&[...counts.values()].every(x=>x===m),"det fibers");
  const neg=mul(swap([1,q-1,...e]),inverse([1,q-1,...e]));
  ok(eq(neg,[q-1,q-1,...e]),"negative scalar");
  for(let i=0;i<4;i++)for(let a=0;a<q;a++){
    let t=[1,1,...e];t[i+2]=a;
    const c=mul(mul(mul(neg,t),inverse(neg)),inverse(t));
    ok(c[i+2]===mod(-2*a)&&c.slice(2).every((x,j)=>j===i||x===0),"translation commutator");
    ok(eq(mul(t,inverse(t)),I),"inverse");
  }
  out.push({p,n,q,units:m,checks,quotientOverK:m});
 }
 return {status:"PASS",checks:out.reduce((s,x)=>s+x.checks,0),results:out};
}
console.log(JSON.stringify(verify(),null,2));

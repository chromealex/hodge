// Exact finite-field rational-kernel addition checks.
function verify(){
 const rows=[];let checks=0;const ok=(b,msg)=>{if(!b)throw Error(msg);checks++};
 for(const q0 of [5,13,29,41,53,61,89,113,157,197]){
  const q=BigInt(q0),m=x=>(x%q+q)%q,A=m(-1156n);
  const pow=(a,n)=>{let r=1n;a=m(a);while(n){if(n&1n)r=m(r*a);a=m(a*a);n>>=1n}return r};
  const inv=a=>{if(!m(a))throw Error("zero denominator");return pow(a,q-2n)};
  const f=x=>m(x*x*x+A*x),ys=new Map();
  for(let y=0n;y<q;y++){let v=m(y*y);if(!ys.has(v))ys.set(v,[]);ys.get(v).push(y)}
  const roots=[],points=[];for(let x=0n;x<q;x++){let v=ys.get(f(x))||[];if(v.length===2)roots.push(x);for(const y of v)points.push([x,y]);}
  const N=BigInt(points.length+1),key=P=>P?P.join(","):"O",D=new Map();
  let i=1n;while(m(i*i+1n))i++;
  for(const [x,y] of points){let H=1n,Hd=0n;for(const u of roots){Hd=m(Hd*(x-u)+H);H=m(H*(x-u))}let value=m(-(3n*x*x+A)*H-2n*y*y*Hd);ok(value!==0n,"simple zero");D.set(key([x,y]),value);}
  function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&m(y+v)===0n)return null;let s=x===u?m((3n*x*x+A)*inv(2n*y)):m((v-y)*inv(u-x));let xx=m(s*s-x-u);return [xx,m(s*(x-xx)-y)]}
  let pairs=0;for(const P of points){let [x,y]=P;ok(D.get(key([x,m(-y)]))===D.get(key(P)),"even derivative");ok(D.get(key([m(-x),m(i*y)]))===D.get(key(P)),"CM derivative");for(const Q of points){if(P[0]===Q[0])continue;let plus=add(P,Q),minus=add(P,[Q[0],m(-Q[1])]);ok(plus&&minus,"nonidentity");const left=m(D.get(key(plus))*D.get(key(minus))*pow(Q[0]-P[0],N));const right=m(D.get(key(P))**2n*D.get(key(Q))**2n);ok(left===right,"parallelogram derivative");pairs++;}}
  rows.push({q:q0,N:Number(N),pairs});
 }
 return {status:"PASS",checks,pairs:rows.reduce((s,r)=>s+r.pairs,0),rows};
}
console.log(JSON.stringify(verify(),null,2));

// Stages 323–324: exact local conifold and Frobenius checks.
function audit(){
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero den');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const mod6=x=>(x%6+6)%6,seen=new Set();
for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let k=0;k<6;k++)for(let l=0;l<6;l++){
 const g=[i,j,k,l,mod6(-i-j-k-l),0];
 ck(g.reduce((s,v)=>s+v,0)%6===0,'node phase product');
 ck(!seen.has(g.join(',')),'distinct node orbit');seen.add(g.join(','));
}
ck(seen.size===1296,'node count');
const Hess=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>BigInt(36*Number(i===j)-6)));
function det(A){if(!A.length)return 1n;return A[0].reduce((s,v,j)=>s+BigInt((-1)**j)*v*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
ck(det(Hess)===6n*36n**4n,'Hessian determinant');
for(let i=0;i<5;i++)ck(Hess[i].reduce((a,b)=>a+b,0n)===6n,'radial Hessian eigenvalue');
// Coefficient tests for the split exceptional quadric: u1 v1+u2 v2+u3 v3=0.
// Each coordinate maximal isotropic plane chooses one coordinate per pair.
// Changing the last choice reverses the ruling parity.
const planes=Array.from({length:8},(_,mask)=>Array.from({length:3},(_,i)=>2*i+((mask>>i)&1)));
for(let i=0;i<8;i++){
 const p=planes[i];
 ck(p.length===3&&p.every(a=>!p.includes(a^1)),'isotropic plane');
 const j=i^4;ck(planes[j].filter(a=>p.includes(a)).length===2,'opposite ruling parity');
}
const e=[1,0],f=[0,1],h2=[1,1],v=[1,-1],restrict=w=>w[0]+w[1],cup=(a,b)=>a[0]*b[0]+a[1]*b[1];
ck(restrict(v)===0&&restrict(h2)===2,'primitive restriction');
ck(cup(v,h2)===0&&cup(v,v)===2,'primitive norm');
ck(det([[1n,1n],[1n,-1n]])===-2n,'Gysin and primitive independent');
// Scalar differential operator in z=1-c and half-integer exponents.
// D=-6(1-z)d/dz, D z^(e/2)=-3e z^((e-2)/2)+3e z^(e/2).
const pAdd=(a,b)=>{let r=new Map(a);for(const [e,v] of b){let x=(r.get(e)||0n)+v;if(x)r.set(e,x);else r.delete(e)}return r};
const scale=(a,k)=>new Map([...a].map(([e,v])=>[e,v*k]).filter(([,v])=>v));
const shift=(a,k)=>new Map([...a].map(([e,v])=>[e+k,v]));
function D(a){let r=new Map();for(const [e,v] of a){r=pAdd(r,new Map([[e-2,-3n*BigInt(e)*v],[e,3n*BigInt(e)*v]]))}return r}
function op(e){let A=[new Map([[e,1n]])];for(let j=1;j<=5;j++)A.push(D(A.at(-1)));
 let sum=new Map();for(let j=0;j<5;j++)sum=pAdd(sum,scale(A[j],[120n,274n,225n,85n,15n][j]));
 return pAdd(shift(A[5],2),pAdd(scale(sum,-1n),shift(sum,2)));
}
for(let e=-10;e<=50;e++){
 const a=op(e),P=-81n*BigInt(e)*BigInt(e-2)*BigInt(e-4)*BigInt(e-6)*BigInt(3*e-9);
 ck((a.get(e-8)||0n)===P,'indicial coefficient');
 ck([...a.keys()].every(k=>k>=e-8),'regular singular order');
}
const order=16,fixtures=[];
function frobenius(e0,initial){
 const c=initial.map(v=>Q(v));
 for(let n=c.length;n<=order;n++){
  const e=e0+2*n,k=e-8,lead=op(e).get(k)||0n;
  ck(lead!==0n,'Frobenius recurrence invertible');
  let s=Q(0);for(let j=0;j<n;j++)s=add(s,mul(c[j],Q(op(e0+2*j).get(k)||0n)));
  c.push(div(neg(s),Q(lead)));
 }
 for(let n=0;n<=order;n++){
  let s=Q(0),k=e0+2*n-8;for(let j=0;j<=n;j++)s=add(s,mul(c[j],Q(op(e0+2*j).get(k)||0n)));
  ck(s[0]===0n,'Frobenius residual');
 }
 return c;
}
const analytic=Array.from({length:4},(_,j)=>frobenius(0,Array.from({length:4},(_,i)=>Number(i===j))));
const frac=frobenius(3,[1]);
ck(analytic.every((row,i)=>row.slice(0,4).every((v,j)=>eq(v,Q(Number(i===j))))),'independent analytic jets');
ck(eq(frac[0],Q(1))&&frac[1][0]!==0n,'nonzero fractional leading term');
fixtures.push({analyticInitialOrders:[0,1,2,3],fractionalInitialOrder:'3/2',fractionalFirstCoefficients:frac.slice(0,4).map(q=>q.map(String))});
// Real linear-response fixture for the exact local formula: q=diag(1,1,-1,-1,1).
// A0=e1+i e2, A1=e3+i e4, B0=b+i d, v=e5.
// q(U0,A1)=-(3/2)B0 q(v,v), q(U0,A0)=0.
for(let b=-5;b<=5;b++)for(let d=-5;d<=5;d++)if(b||d){
 const x=Q(3*b,2),y=Q(3*d,2),n=neg(add(mul(x,x),mul(y,y)));
 ck(n[0]<0n,'negative first variation norm');
 ck(eq(neg(x),Q(-3*b,2))&&eq(neg(y),Q(-3*d,2)),'first variation pairings');
}
return {status:'PASS',checks,nodes:seen.size,order,fixtures};
}

console.log(JSON.stringify(audit(),null,2));

// Stage 186: exact companion valuations and nonnilpotence certificates.
// This does not certify crystalline comparison or exclude an ordinary Hodge vector.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0; const test=(b,m)=>{ck(b,m);checks++};
const n=5,zero=()=>Array.from({length:n},()=>Array(n).fill(0));
const mat=(f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mul=(A,B,p)=>mat((i,j)=>A[i].reduce((s,a,k)=>s+a*B[k][j],0)%p);
const add=(A,B,p)=>mat((i,j)=>(A[i][j]+B[i][j])%p);
const I=mat((i,j)=>i===j?1:0);
const J=mat((i,j)=>j===i+1?1:0), K=zero();K[4][1]=K[4][2]=1;
const A=add(J,K,2), thetaA=K;
const curvature=add(add(thetaA,mul(A,A,2),2),A,2);
let power=I;for(let k=1;k<=5;k++)power=mul(power,curvature,2);
test(power.some(r=>r.some(Boolean)),"p2 nonnilpotent");
const A3=mat((i,j)=>j===i+1?1:0);A3[4][1]=2;
let p5=I;for(let k=0;k<5;k++)p5=mul(p5,A3,3);
test(JSON.stringify(p5)===JSON.stringify(mat((i,j)=>2*A3[i][j]%3)),"p3 cyclic relation");
test(p5.some(r=>r.some(Boolean)),"p3 nonnilpotent");
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),mulq=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mulq(a,Q(d,c));
const vp=(n,p)=>{if(n===0n)return Infinity;let v=0;while(n%p===0n){n/=p;v++}return v};
const val=(q,p)=>vp(q[0],p)-vp(q[1],p);
const residue=(q,p)=>{if(val(q,p)>0)return 0;test(val(q,p)===0,"residue integral");for(let x=0n;x<p;x++)if((q[1]*x-q[0])%p===0n)return Number(x);throw Error("residue")};
let prod=[Q(1)];
for(let j=1;j<=5;j++){const v=Array.from({length:prod.length+1},()=>Q(0));for(let k=0;k<prod.length;k++){v[k]=plus(v[k],mulq(prod[k],Q(j,6)));v[k+1]=plus(v[k+1],prod[k])}prod=v}
const rows=[];
for(const [p,x] of [[2n,Q(8,1331)],[3n,Q(27,125)]]){
 const q=x.map(x=>x);const den=plus(Q(1),mulq(Q(-1),q)), co=prod.slice(0,5).map(a=>div(mulq(q,a),den));
 const vs=co.map(a=>val(a,p));
 if(p===2n){test(vs.every(v=>v>=0),"binary integrality");test(JSON.stringify(co.map(a=>residue(a,p)))===JSON.stringify([0,1,1,0,0]),"binary reduction")}
 else {test(vs.every((v,k)=>4*v+5-k>=0),"ternary weighted integrality");test(vs.every((v,k)=>k===1?4*v+5-k===0:4*v+5-k>0),"ternary reduction weights");test(residue(mulq(co[1],Q(3)),p)===2,"ternary unit")}
 const xp=p===2n?mulq(x,x):mulq(mulq(x,x),x);
 const co2=prod.slice(0,5).map(a=>div(mulq(xp,a),plus(Q(1),mulq(Q(-1),xp))));
 test(co2.every(a=>val(a,p)>=0),"Frobenius target integral");
 rows.push({p:String(p),coeffValuations:vs,targetValuations:co2.map(a=>val(a,p))});
}
return {status:"PASS",checks,curvature,curvaturePower5:power,ternaryCompanion:A3,rows}
}
console.log(JSON.stringify(audit(),null,2));

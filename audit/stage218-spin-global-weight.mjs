// Stage 218: exact Frobenius resonances, spin reflection and Wronskian identities.
// This does not certify global three-weight AT normality or specialized transcendence.
function audit(){
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const K=(k,a)=>mul(Q(k),a),Z=Q(0);
const a=[Q(-755,1296),Q(-193,72),Q(-337,72),Q(-4),Q(-2)],b=[Q(715,768),Q(278,72),Q(427,72),Q(4),Q(1)];
const p=Array.from({length:5},(_,i)=>[add(add(i===4?Q(1):Z,a[i]),b[i]),neg(add(a[i],K(2,b[i]))),b[i]]);
const get=(m,k)=>m.get(k)||Z;
function action(r){
 let result=new Map(),d=new Map([[0,Q(1)]]);
 for(let j=0;j<=4;j++){
  for(const [k,v] of d)for(let l=0;l<=2;l++)result.set(k+l,add(get(result,k+l),mul(v,p[j][l])));
  let e=new Map();
  for(const [k,v] of d){let y=mul(add(r,Q(k)),v);e.set(k,add(get(e,k),y));e.set(k-1,sub(get(e,k-1),y));}
  d=e;
 }
 test(get(result,-4)[0]===0n&&get(result,-3)[0]===0n,"regular singular leading");
 return result;
}
const I=r=>get(action(r),-2);
let r=Q(-1,2),c1=neg(div(get(action(r),-1),I(add(r,Q(1)))));
let res=add(get(action(r),0),mul(c1,get(action(add(r,Q(1))),-1)));
test(res[0]===0n,"fractional resonance");
test(get(action(Q(0)),-1)[0]===0n,"integer resonance");
test(eq(c1,Q(13,72)),"first fractional coefficient");
for(const r of [Q(-1,2),Q(0),Q(1),Q(3,2)])test(I(r)[0]===0n,"indicial root");
const A=(r,s=Z)=>[r,s],aa=(x,y)=>x.map((v,i)=>add(v,y[i])),an=x=>x.map(neg),am=([r,s],[t,u])=>A(add(mul(r,t),K(3,mul(s,u))),add(mul(r,u),mul(s,t))),as=(x,k)=>x.map(v=>mul(v,k)),ae=(x,y)=>x.every((v,i)=>eq(v,y[i]));
const C=A(Q(-11,24)),a1=A(Q(-5,2),Q(-4,3)),a2=A(Q(-5,2),Q(4,3));
const c=a=>aa(A(Q(5,2)),as(a,Q(1,2))),c_1=c(a1),c_2=c(a2);
const l=(a,c)=>aa(aa(C,as(a,Q(-5,2))),am(a,c));
const contact=(a,c)=>aa(as(c,Q(2)),a);
for(const [a,c] of [[a1,c_1],[a2,c_2]]){
 test(ae(aa(aa(C,as(a,Q(-5,2))),as(am(a,a),Q(-1,2))),A(Z)),"fixed line");
}
test(ae(l(a1,c_2),A(Z))&&ae(l(a2,c_1),A(Z)),"mixed lambda terms zero");
test(ae(contact(a1,c_2),A(Z))&&ae(contact(a2,c_1),A(Z)),"mixed contact terms zero");
test(ae(aa(contact(a1,c_1),contact(a2,c_2)),A(Z)),"opposite contact factors");
test(ae(aa(l(a1,c_1),l(a2,c_2)),A(Q(32,3))),"lambda sum");
for(const row of [[2,3,7,5],[-3,2,4,1],[9,0,-2,7],[1,8,2,-3]]){
const [U,U1,U2,L]=row.map((v,i)=>Q(v,i%2+1)),w1=sub(U,L),d1=add(Q(1),U1),dd1=U2;
const d2=sub(w1,mul(L,U1)),dd2=sub(add(Q(1),K(2,U1)),mul(L,U2));
test(eq(sub(mul(d1,dd2),mul(d2,dd1)),sub(mul(d1,add(Q(1),K(2,U1))),mul(U,U2))),"Wronskian identity");
}
test(sub(Q(1),Q(12,18))[0]>0n,"endpoint lower bound");
return {status:"PASS",checks,conifoldFirstCoefficient:c1.join("/"),lambdaSum:"32/3"};
}
console.log(JSON.stringify(audit(),null,2));

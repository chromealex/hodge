// Sparse polynomial arithmetic in six variables, exact over Z.
function audit(){
const Z=[0,0,0,0,0,0],key=e=>e.join(','),ex=k=>k.split(',').map(Number);
const mon=(e,c=1n)=>c?new Map([[key(e),c]]):new Map();
const add=(a,b)=>{let r=new Map(a);for(const [k,v] of b){let n=(r.get(k)||0n)+v;if(n)r.set(k,n);else r.delete(k)}return r};
const sc=(a,c)=>new Map([...a].map(([k,v])=>[k,v*c]).filter(([,v])=>v));
const sub=(a,b)=>add(a,sc(b,-1n));
const mul=(a,b)=>{let r=new Map();for(const [k,v] of a){const x=ex(k);for(const [l,w] of b){const y=ex(l),h=key(x.map((u,i)=>u+y[i]));const n=(r.get(h)||0n)+v*w;if(n)r.set(h,n);else r.delete(h)}}return r};
const D=(a,i)=>new Map([...a].map(([k,v])=>{let e=ex(k);return[k,v*BigInt(e[i]-e[5])]}).filter(([,v])=>v));
const sum=a=>a.reduce(add,new Map()),one=mon(Z),Y=Z.map((_,i)=>mon(Z.map((_,j)=>Number(j===i))));
const F=sub(sum(Y),sc(one,6n)),q=Y.slice(0,5).map(y=>sub(y,Y[5]));
const L=sum(Array.from({length:6},(_,n)=>mon([0,0,0,0,0,n])));
const C=Array.from({length:5},(_,i)=>sub(sc(mon(Z.map((_,j)=>j<i?1:j===5?5-i:0)),6n),L));
const product=mon(Z.map(()=>1)),den=sc(sub(product,one),6n);
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
ck(sub(add(mul(F,L),sum(C.map((v,i)=>mul(v,q[i])))),den).size===0,'global Bezout identity');
for(let i=0;i<5;i++)ck(sub(D(F,i),q[i]).size===0,'log derivative');
let sizes=[];
for(let m=1;m<=5;m++){
 let g=one;
 for(let k=m-1;k>=1;k--){
  const P=mul(g,L),Cs=C.map(v=>mul(v,g)),der=sum(Cs.map((v,i)=>D(v,i)));
  const next=add(sc(P,BigInt(k)),der);
  const exact=sub(mul(F,der),sc(sum(Cs.map((v,i)=>mul(v,q[i]))),BigInt(k)));
  ck(sub(sub(mul(F,next),exact),sc(mul(den,g),BigInt(k))).size===0,'pole lowering exact polynomial identity');
  g=next;
 }
 sizes.push(g.size);ck(g.size>0,'nonempty numerator');
}
// Character of exterior powers under a transposition and all permutations.
// Multiplicity of sign in wedge^k of the standard representation of S6.
const perms=a=>!a.length?[[]]:a.flatMap(x=>perms(a.filter(y=>y!==x)).map(p=>[x,...p]));
const charSum=Array(6).fill(0);
for(const p of perms([0,1,2,3,4,5])){
 let seen=new Set(),lengths=[];
 for(let i=0;i<6;i++)if(!seen.has(i)){let j=i,n=0;do{seen.add(j);n++;j=p[j]}while(j!==i);lengths.push(n)}
 let poly=[1];for(const d of lengths){const next=Array(poly.length+d).fill(0);for(let i=0;i<poly.length;i++){next[i]+=poly[i];next[i+d]+=poly[i]*(-1)**(d+1)}poly=next}
 const quot=[1];for(let i=1;i<=5;i++)quot.push(poly[i]-quot[i-1]);
 ck(poly[6]===quot[5],'divide permutation determinant by 1+t');
 const sign=(-1)**(6-lengths.length);
 quot.forEach((v,i)=>charSum[i]+=sign*v);
}
ck(charSum.join(',')==='0,0,0,0,0,720','sign multiplicities');
return {status:'PASS',checks,numeratorTerms:sizes,signMultiplicities:charSum.map(x=>x/720)};
}

console.log(JSON.stringify(audit(),null,2));

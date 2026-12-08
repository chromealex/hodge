import {readFileSync} from 'node:fs';
function audit(base){
 const P=[9,3,1],R=[-4,-4,5,3,1],m=base.models.find(x=>x.name==="864c1");
 const F=m.field_polynomial_descending.slice().reverse();
 const assert=(v,s)=>{if(!v)throw Error(s)};
 const mod=(a,p)=>(a%p+p)%p;
 const polyMul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
 const poly=j=>{const f=polyMul(P,polyMul(R,polyMul(R,R)));f[0]+=j;f[1]-=j;return f};
 assert(String(F)===String(poly(1536)),"polynomial");
 // A different presentation from the Python implementation: use a factor
 // of f_1536, not R, as the defining polynomial of the unramified quartic.
 function algebra(f,m){
  const n=f.length-1,one=[1,...Array(n-1).fill(0)],zero=Array(n).fill(0);
  const dec=x=>Array.from({length:n},(_,i)=>Math.floor(x/m**i)%m);
  const enc=a=>a.reduceRight((s,c)=>s*m+c,0);
  const add=(a,b)=>a.map((x,i)=>mod(x+b[i],m));
  const scalar=k=>[mod(k,m),...zero.slice(1)];
  const scale=(a,k)=>a.map(x=>mod(x*k,m));
  const mul=(a,b)=>{let c=polyMul(a,b).map(x=>mod(x,m));for(let i=c.length-1;i>=n;i--)for(let j=0;j<n;j++)c[i-n+j]=mod(c[i-n+j]-c[i]*f[j],m);return c.slice(0,n)};
  const pow=(a,e)=>{let z=one;for(const bit of e.toString(2)){z=mul(z,z);if(bit==="1")z=mul(z,a)}return z};
  const ev=(cs,a)=>cs.reduceRight((s,c)=>add(mul(s,a),scalar(c)),zero);
  return {n,m,one,zero,dec,enc,add,scalar,scale,mul,pow,ev,all:()=>Array.from({length:m**n},(_,i)=>dec(i))};
 }
 const f4=[-1,3,-1,0,1],B=algebra(f4,7),A=algebra(f4,49),b=algebra([0,1],7),a=algebra([0,1],49);
 const same=(x,y)=>String(x)===String(y),nz=x=>x.some(Boolean);
 const all=B.all();
 // Verify the quartic is a field independently by checking every nonzero
 // residue has inverse (the multiplicative group exponent is 2400).
 let inverseChecks=0;
 for(const x of all.slice(1)){assert(same(B.pow(x,2400),B.one),"not field");inverseChecks++}
 const roots=(g,K)=>K.all().filter(x=>!nz(K.ev(g,x)));
 const orbit=r=>Array.from({length:4},(_,i)=>B.pow(r,7**i));
 function groups(rs){
  let seen=new Set(),out=[];
  for(const x of rs){if(seen.has(B.enc(x)))continue;let o=orbit(x);assert(new Set(o.map(B.enc)).size===4,"orbit size");o.forEach(t=>seen.add(B.enc(t)));out.push(o)}
  assert(seen.size===rs.length,"orbit coverage");return out;
 }
 const lin=roots(F,b),quart=groups(roots(F,B).filter(x=>nz(x.slice(1))));
 assert(String(lin)==="3,4"&&quart.length===3,"target decomposition");
 const pp=roots(P,b),rr=groups(roots(R,B));
 assert(String(pp)==="5,6"&&roots(R,b).length===0&&rr.length===1,"singular decomposition");
 let liftChecks=0,characterChecks=0;
 function lift(g,r,K,L){
  const w=L.ev(g,r),der=K.ev(g.slice(1).map((x,i)=>x*(i+1)),r);
  assert(w.every(x=>x%7===0)&&nz(der),"simple root");
  const e=K.mul(w.map(x=>mod(-x/7,7)),K.pow(der,7**K.n-2));
  const z=L.add(r,L.scale(e,7));assert(!nz(L.ev(g,z)),"Hensel lift");liftChecks++;return z;
 }
 function char(z,K,L){
  const c=L.add(L.pow(z,7**K.n-1),L.scalar(-1));assert(c.every(x=>x%7===0),"unit character");characterChecks++;return c.map(x=>x/7);
 }
 const ch=(u,K,L)=>char(L.add(u,L.scalar(-1)),K,L);
 const refs=[...lin.map(r=>ch(lift(F,r,b,a),b,a)),...quart.map(o=>ch(lift(F,o[0],B,A),B,A))];
 // Independent check of degree-one projection via direct enumeration of (x,y).
 let imageChecks=0;const images=[];
 for(const v of [3,4]){
  const out=new Set([v]),delta=(v+2)**2+4;
  for(let x=0;x<7;x++)for(let y=0;y<7;y++){
   const N=mod(v*(x**3-3*x-1)-9*x*(x+1),7),D=mod(x**3+3*x*x-1+v*x*(x+1),7);
   assert(N||D,"basepoint");
   if(D&&mod(y*y-delta*((N+2*D)**2+4*D*D),7)===0)out.add(mod(N*b.pow([D],5)[0],7));imageChecks++;
  }
  images.push([3,4,5,6].filter(x=>out.has(x)));
 }
 assert(JSON.stringify(images)==="[[3,5],[4,6]]","linear images");
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 function trace(x,K){let s=K.zero;for(let i=0;i<K.n;i++)s=K.add(s,K.pow(x,7**i));assert(!nz(s.slice(1)),"trace");return s[0]}
 let assignments=0,normChecks=0;
 function combine(ls,qs){
  const out=new Set();
  for(const p of perms)for(const r0 of qs[p[0]])for(const r1 of qs[p[1]])for(const r2 of qs[p[2]]){
   const dif=[...ls,r0,r1,r2].map((x,i)=>x.map((a,j)=>mod(4*(a-refs[i][j]),7)));
   assert(mod(dif.reduce((s,x,i)=>s+trace(x,i<2?b:B),0),7)===0,"norm");normChecks++;
   // subtract scalar character of first linear component.
   const s=dif[0][0];const w=dif.slice(1).flatMap(x=>[mod(x[0]-s,7),...x.slice(1)]);
   out.add(w.reduceRight((a,b)=>a*7+b,0));assignments++;
  }
  return out;
 }
 const reg=new Set(),sing=new Set(),regular=[],singular=[];
 for(let t=0;t<7;t++){
  const j=1536+7*t,f=poly(j),ls=lin.map(r=>ch(lift(f,r,b,a),b,a));
  const qs=quart.map(o=>o.map(r=>ch(lift(f,r,B,A),B,A)));
  const s=combine(ls,qs);s.forEach(x=>reg.add(x));regular.push({j_mod49:j%49,projected:s.size});
 }
 const ls=pp.map(r=>ch(lift(P,r,b,a),b,a)),r0=rr[0][0];
 let cubeChecks=0;
 for(let c=1;c<7;c++){
  const target=B.mul(B.scale(B.add(r0,B.scalar(-1)),c),B.pow(B.ev(P,r0),2399));
  const hs=all.filter(h=>{cubeChecks++;return same(B.pow(h,3),target)});
  const row={c,cube_roots:hs.length};
  assert(hs.length===0||hs.length===3,"cube roots");
  if(hs.length){
   const q1=[],q2=[];
   for(const h0 of hs){
    const os1=[],os2=[];
    for(let i=0;i<4;i++){
     const r=B.pow(r0,7**i),h=B.pow(h0,7**i),rho=lift(R,r,B,A);
     const dr=B.ev(R.slice(1).map((x,i)=>x*(i+1)),r);
     const u=A.add(rho,A.scale(B.mul(h,B.pow(dr,2399)),7));
     assert(same(A.ev(R,u),A.scale(h,7)),"singular lift");
     os1.push(ch(u,B,A));os2.push(ch(rho,B,A));
    }q1.push(os1);q2.push(os2);
   }
   const s1=combine(ls,q1),s2=combine(ls,q2);
   s1.forEach(x=>sing.add(x));s2.forEach(x=>sing.add(x));
   row.projected_k1=s1.size;row.projected_k2plus=s2.size;
  }
  singular.push(row);
 }
 const intersection=[...reg].filter(x=>sing.has(x)).length,union=reg.size+sing.size-intersection;
 return {status:"PASS",name:m.name,reference_quartic:f4,local_degrees:[1,1,4,4,4],linear_projection:images,regular,singular,regular_projected:reg.size,singular_projected:sing.size,intersection,union_projected:union,union_full:7*union,ambient_projected:7**12,ambient_full:7**13,inverseChecks,liftChecks,characterChecks,imageChecks,cubeChecks,assignments,normChecks};
}
const base=JSON.parse(readFileSync(new URL('../results/descent13-12.json',import.meta.url),'utf8'));
const result=audit(base);
const expected=JSON.parse(readFileSync(new URL('../results/local7-18.json',import.meta.url),'utf8'));
for(const k of ['regular_projected','singular_projected','intersection','union_projected','union_full','ambient_projected','ambient_full'])if(result[k]!==expected[k])throw Error('mismatch '+k);
for(let i=0;i<6;i++)for(const k of ['c','cube_roots','projected_k1','projected_k2plus'])if(result.singular[i][k]!==expected.singular[i][k])throw Error('singular mismatch');
for(let i=0;i<7;i++)if(result.regular[i].projected!==expected.regular[i].projected_classes)throw Error('regular mismatch');
console.log(JSON.stringify(result,null,2));

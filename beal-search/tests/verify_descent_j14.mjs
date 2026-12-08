import {readFileSync} from 'node:fs';
function verify(base,prior,data){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const sorted=a=>[...a].sort((a,b)=>a==="inf"?1:b==="inf"?-1:+a-+b);
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const prime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d);
 const reduce=(a,p)=>(a%p+p)%p;
 function polynomialCounts(f,p,bound){
  const mod=x=>reduce(x,p),trim=a=>{while(a.length&&!a.at(-1))a.pop();return a};
  const inv=a=>{for(let x=1;x<p;x++)if(mod(a*x)===1)return x;throw Error("inverse")};
  const rem=(a,b)=>{a=trim(a.map(mod));b=trim(b.map(mod));const u=inv(b.at(-1));while(a.length>=b.length){const z=mod(a.at(-1)*u),k=a.length-b.length;for(let i=0;i<b.length;i++)a[i+k]=mod(a[i+k]-z*b[i]);trim(a)}return a};
  const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c)};
  const gcd=(a,b)=>{while(b.length)[a,b]=[b,rem(a,b)];return a};
  f=f.slice().reverse().map(mod);let z=[0,1],counts=[];
  for(let d=1;p**d<=bound;d++){
   let n=p,a=z,b=[1];while(n){if(n%2)b=rem(mul(b,a),f);n=Math.floor(n/2);if(n)a=rem(mul(a,a),f)}
   z=b;const w=z.slice();while(w.length<2)w.push(0);w[1]=mod(w[1]-1);
   const v=gcd(f,trim(w)).length-1-counts.reduce((s,c,i)=>d%(i+1)===0?s+c*(i+1):s,0);
   assert(v>=0&&v%d===0,"factor count");counts.push(v/d);
  }
  return counts;
 }
 function local(row,model){
  const p=row.p,q=p**row.degree,b=row.factor?.[1]??0,c=row.factor?.[2]??0;
  // Pair-valued multiplication, independent of generator's encoded operations.
  const plus=([a,b],[c,d])=>[reduce(a+c,p),reduce(b+d,p)];
  const times=([a,e],[f,g])=>[reduce(a*f-e*g*c,p),reduce(a*g+e*f-e*g*b,p)];
  const neg=([a,b])=>[reduce(-a,p),reduce(-b,p)];
  const num=x=>[reduce(x,p),0], enc=([a,b])=>a+p*b, dec=i=>[i%p,Math.floor(i/p)];
  const pow=(a,n)=>{let r=num(1);while(n){if(n%2)r=times(r,a);n=Math.floor(n/2);a=times(a,a)}return r};
  const ev=(coeff,x)=>coeff.reduce((s,z)=>plus(times(s,x),z),num(0));
  const v=dec(row.v),d0=plus(pow(plus(v,num(2)),2),num(4));
  assert(enc(ev(model.field_polynomial_descending.map(num),v))===0,"not place");
  const freq=Array(q).fill(0);for(let i=0;i<q;i++)freq[enc(pow(dec(i),2))]++;
  let pts=0;const rs=new Set();
  for(let i=0;i<=q;i++){
    const x=dec(i%q);
    const N=i===q?v:ev([v,num(-9),plus(times(num(-3),v),num(-9)),neg(v)],x);
    const D=i===q?num(1):ev([num(1),plus(num(3),v),v,num(-1)],x);
    assert(enc(N)||enc(D),"base point");
    const H=times(d0,plus(pow(plus(N,times(num(2),D)),2),times(num(4),pow(D,2))));
    const mult=freq[enc(H)];pts+=mult;if(!mult)continue;
    const P=plus(plus(pow(N,2),times(num(3),times(N,D))),times(num(9),pow(D,2)));
    const R=plus(plus(plus(plus(pow(N,4),times(num(3),times(pow(N,3),D))),times(num(5),times(pow(N,2),pow(D,2)))),times(num(-4),times(N,pow(D,3)))),times(num(-4),pow(D,4)));
    const a=times(P,pow(R,3)),den=times(num(1728),times(plus(N,neg(D)),pow(D,13)));
    assert(enc(a)||enc(den),"j base point");
    if(!enc(den)){rs.add("inf");continue;}
    const r=times(a,pow(den,q-2));if(!r[1])rs.add(String(r[0]));
  }
  assert(pts===row.points&&equal(sorted(rs),row.ratios),"local "+model.name+" "+JSON.stringify(row));
 }
 let places=0,groups=0,pointCount=0,counts=0,previousComparisons=0;
 for(const [i,m] of base.models.entries()){
  const r=data.rows[i];assert(r.name===m.name,"name");
  const expected=[];
  for(let p=5;p<=data.bound;p++)if(p!==13&&prime(p)){
   const n=polynomialCounts(m.field_polynomial_descending,p,data.bound);counts++;
   const g=r.groups.find(g=>g.p===p);
   assert(n.every((k,j)=>k===(g?.local.filter(l=>l.degree===j+1).length??0)),"missing degree counts "+m.name+" "+p);
   if(n.some(k=>k))expected.push(p);
  }
  assert(equal(expected,r.groups.map(g=>g.p)),"missing prime groups");
  for(const g of r.groups){
   assert(new Set(g.local.map(l=>l.degree===1?"r"+l.v:"f"+l.factor)).size===g.local.length,"duplicate place");
   for(const l of g.local){
    assert(l.p===g.p&&[1,2].includes(l.degree),"place");
    if(l.degree===2){const [a,b,c]=l.factor;assert(a===1&&l.v===g.p&&Array.from({length:g.p},(_,x)=>x).every(x=>reduce(x*x+b*x+c,g.p)!==0),"quadratic");}
    local(l,m);places++;pointCount+=l.points;
   }
   const common=g.local[0].ratios.filter(x=>g.local.every(l=>l.ratios.includes(x)));
   assert(equal(common,g.common),"intersection");groups++;
   const previous=(prior.rows.find(r=>r.q===g.p)?.targets??[]).filter(t=>t.name===m.name).map(t=>({d:t.d,before:t.ratios.length,after:t.ratios.filter(r=>common.includes(r)),removed:t.ratios.filter(r=>!common.includes(r))}));
   assert(equal(previous,g.intersection),"previous intersection");previousComparisons+=previous.length;
  }
 }
 const all=[];
 const ps=[...new Set(data.rows.flatMap(m=>m.groups.map(g=>g.p)))].sort((a,b)=>a-b);
 for(const p of ps.filter(p=>p>199)){
  const g=data.rows.map(r=>r.groups.find(g=>g.p===p));if(g.some(x=>!x))continue;
  const union=new Set(g.flatMap(x=>x.common));all.push({p,allowed:union.size,forbidden:["0","1","inf"].filter(r=>!union.has(r))});
 }
 return {status:"PASS",places,groups,pointCount,frobeniusFactorAudits:counts,previousComparisons,allTargets:all,universalForbidden:all.reduce((a,r)=>a+r.forbidden.length,0),allThree:all.filter(r=>r.forbidden.length===3).map(r=>r.p)};
}
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
console.log(JSON.stringify(verify(read('../results/descent13-12.json'),read('../results/j13-09.json'),read('../results/descent-j14.json')),null,2));

import {readFileSync,writeFileSync} from 'node:fs';
function audit(orders,record){
 const req=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const k=orders.models.find(m=>m.name===record.name);
 const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 let disc=BigInt(record.discriminant),df={};
 for(const p of [2n,3n,13n]){let n=0;while(disc%p===0n){disc/=p;n++}df[String(p)]=n}
 req(disc===1n&&eq(df,{"2":84,"3":60,"13":54}),"discriminant");
 req(record.local.every(r=>r.ef.reduce((a,[e,f])=>a+e*f,0)===56),"local degree");
 const efs=p=>k.bad_places.find(r=>r.p===p).places_ef;
 req(eq(efs(2),[[2,1],[2,2],[4,2]])&&eq(efs(3),[[2,1],[3,2],[6,1]]),"K decomposition");
 // At 2, Q_2(mu_3) is unramified quadratic. The L data forces the
 // first three M places to ramify, and the final two to split.
 const M2=[[2,2],[2,2],[2,2],[4,2],[4,2]];
 const L2=[...M2.slice(0,3).map(([e,f])=>[2*e,f]),...M2.slice(3).flatMap(x=>[x,x])];
 req(eq(L2,record.local.find(r=>r.p===2).ef),"L2");
 // At 3, v mod 3 polynomial factors v^2(v+1)^6(v^2+v+2)^3.
 const polyMul=(a,b,p)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],p);return c};
 const polyPow=(a,n,p)=>{let r=[1];while(n--)r=polyMul(r,a,p);return r};
 const f3=polyMul(polyPow([0,1],2,3),polyMul(polyPow([1,1],6,3),polyPow([2,1,1],3,3),3),3);
 const P=[9,3,1],R=[-4,-4,5,3,1];
 req(eq(f3,polyMul(P,polyPow(R,3,3),3)),"f3 factorization");
 req([0,1,2].every(x=>mod(x*x+x+2,3)!==0),"quadratic");
 req(mod(((2+2)**2+4)*(-1),3)===1,"radicand at e6f1");
 // Four e2f1 places of L force both quadratic steps split over K e2f1.
 // K e3f2 cannot contain ramified Q3(mu3), so M e6f2.
 // At K e6f1 the radicand is a square in every M completion;
 // the two L places with e6f2 force an unramified quadratic M/K.
 const M3=[[2,1],[2,1],[6,2],[6,2]];
 const L3=M3.flatMap(x=>[x,x]);
 req(eq(L3,record.local.find(r=>r.p===3).ef),"L3");
 const places=[
 {p:2,K:[2,1],splitMPlaces:0},{p:2,K:[2,2],splitMPlaces:0},{p:2,K:[4,2],splitMPlaces:2},
 {p:3,K:[2,1],splitMPlaces:2},{p:3,K:[3,2],splitMPlaces:1},{p:3,K:[6,1],splitMPlaces:1}
 ].map(r=>({...r,localKernelDimension:r.splitMPlaces,localImageDimension:r.splitMPlaces+(r.p===3?r.K[0]*r.K[1]:0),localH1Dimension:2*(r.splitMPlaces+(r.p===3?r.K[0]*r.K[1]:0))}));
 const summary=[2,3].map(p=>({p,localH1:places.filter(r=>r.p===p).reduce((a,r)=>a+r.localH1Dimension,0),localImage:places.filter(r=>r.p===p).reduce((a,r)=>a+r.localImageDimension,0)}));
 req(eq(summary,[{p:2,localH1:4,localImage:2},{p:3,localH1:36,localImage:18}]),"local dimensions");
 // Finite algebra checks for the explicit descent formula. Each residue
 // field is represented by Fp or Fp(sqrt(n)); evaluate the conic coordinate,
 // its alternate chart, and norms for degree-two effective divisors.
 let affine=0,alt=0,normChecks=0,splitDivisors=0,nonsplitDivisors=0,basepointChecks=0,branchChecks=0;
 for(const p of [7,19,31]){
  const pow=(x,n)=>{let a=1;while(n){if(n%2)a=mod(a*x,p);x=mod(x*x,p);n=Math.floor(n/2)}return a};
  const omega=Array.from({length:p},(_,i)=>i).find(x=>mod(x*x+x+1,p)===0);
  const nr=Array.from({length:p},(_,i)=>i).find(x=>x&&pow(x,(p-1)/2)===p-1);
  req(omega!==undefined&&nr!==undefined,"finite fields");
  const add=([a,b],[c,d])=>[mod(a+c,p),mod(b+d,p)];
  const scale=([a,b],c)=>[mod(a*c,p),mod(b*c,p)];
  const sub=(a,b)=>add(a,scale(b,-1));
  const mul=([a,b],[c,d])=>[mod(a*c+nr*b*d,p),mod(a*d+b*c,p)];
  const conj=([a,b])=>[a,mod(-b,p)];
  const nz=([a,b])=>a!==0||b!==0;
  const inv=a=>{const n=mul(a,conj(a));req(nz(a)&&n[1]===0&&n[0]!==0,"inverse");return scale(conj(a),pow(n[0],p-2))};
  const div=(a,b)=>mul(a,inv(b));const sc=a=>[mod(a,p),0];const sq=a=>mul(a,a);
  const ev=(cs,x)=>cs.reduceRight((s,c)=>add(mul(s,x),sc(c)),sc(0));
  const all=Array.from({length:p*p},(_,i)=>[i%p,Math.floor(i/p)]);
  const roots=new Map();for(const y of all){const key=sq(y).join(",");if(!roots.has(key))roots.set(key,[]);roots.get(key).push(y)}
  for(let v=0;v<p;v++){
   const delta=mod((v+2)**2+4,p),pv=mod(v*v+3*v+9,p),c=mod(3*omega-v,p);
   const s=(roots.get(sc(delta*(3*omega-1)).join(","))||[]).find(a=>a[1]===0&&a[0]!==0)?.[0];
   if(!delta||!pv||!c||s===undefined)continue;
   const N=[-v,-3*v-9,-9,v],D=[-1,v,v+3,1];
   const tplus=div(sc(s-delta),sc(c)),tminus=div(sc(-s-delta),sc(c));
   req(!eq(tplus,tminus),"branch points");branchChecks++;
   function data(x,y){
    const n=ev(N,x),d=ev(D,x),h=sub(n,scale(d,v)),z=sub(y,scale(d,delta));
    req(eq(h,scale(mul(x,add(x,sc(1))),-pv)),"N-vD");
    const altN=scale(add(n,scale(d,v+4)),delta),altD=add(y,scale(d,delta));
    req(eq(mul(z,altD),mul(h,altN)),"two charts");
    if(nz(h)&&nz(altD)){req(eq(div(z,h),div(altN,altD)),"chart division");alt++}
    const a=add(scale(z,c),scale(h,delta-s)),b=add(scale(z,c),scale(h,delta+s));
    if(!nz(a)||!nz(b))return null;
    const value=div(a,b);
    req(eq(mul(value,div(b,a)),sc(1)),"relative norm");normChecks++;
    if(nz(h)){const t=div(z,h);req(eq(value,div(sub(t,tplus),sub(t,tminus))),"direct evaluation");affine++}
    return {x,y,a,b,value};
   }
   const bp=data(sc(0),sc(delta));req(bp&&eq(bp.value,sc(1)),"basepoint");basepointChecks++;
   const pts=[];
   for(const x of all){
    const n=ev(N,x),d=ev(D,x),rhs=scale(add(sq(add(n,scale(d,2))),scale(sq(d),4)),delta);
    for(const y of roots.get(rhs.join(","))||[]){const e=data(x,y);if(e)pts.push(e)}
   }
   // a monic degree-two support X^2+A X+B, y=b0+b1 X.
   // Independent norm formula for the remainder r0+r1 X:
   // r0^2 - A r0*r1 + B r1^2. The support may be nonsplit.
   function testPair(q,r){
    const A=scale(add(q.x,r.x),-1),B=mul(q.x,r.x);
    const b1=div(sub(r.y,q.y),sub(r.x,q.x)),b0=sub(q.y,mul(b1,q.x));
    req([A,B,b0,b1].every(z=>z[1]===0),"rational divisor");
    const rem=cs=>{let a=sc(0),b=sc(0);for(let i=cs.length-1;i>=0;i--){const a0=sub(sc(cs[i]),mul(b,B)),b0=sub(a,mul(b,A));a=a0;b=b0}return [a,b]};
    const ap=N.map((n,i)=>mod((delta-s)*(n-v*D[i])-c*delta*D[i]+(i<2?c*[b0[0],b1[0]][i]:0),p));
    const am=N.map((n,i)=>mod((delta+s)*(n-v*D[i])-c*delta*D[i]+(i<2?c*[b0[0],b1[0]][i]:0),p));
    const norm=([r0,r1])=>add(sub(sq(r0),mul(A,mul(r0,r1))),mul(B,sq(r1)));
    const va=norm(rem(ap)),vb=norm(rem(am));
    req(eq(va,mul(q.a,r.a))&&eq(vb,mul(q.b,r.b))&&eq(div(va,vb),mul(q.value,r.value)),"quadratic resultant");
   }
   const rational=pts.filter(q=>q.x[1]===0&&q.y[1]===0);
   for(let i=0;i<rational.length;i++)for(let j=i+1;j<rational.length;j++)if(!eq(rational[i].x,rational[j].x)){testPair(rational[i],rational[j]);splitDivisors++}
   const lookup=new Map(pts.map(q=>[q.x.join(",")+";"+q.y.join(","),q]));
   for(const q of pts.filter(q=>q.x[1]!==0)){const r=lookup.get(conj(q.x).join(",")+";"+conj(q.y).join(","));req(!!r,"conjugate");testPair(q,r);nonsplitDivisors++}
  }
 }
 req(affine>0&&alt>0&&splitDivisors>0&&nonsplitDivisors>0,"nonvacuous");
 return {status:"PASS_EXACT_FINITE_CHECKS",model:record.name,discriminantFactors:df,relativeLocal:{M2,M3,splitAt2:2,splitAt3:4},places,summary,globalAmbientDimension:"20 + relative S-class 3-rank",finiteFunctionChecks:{affine,alt,normChecks,splitDivisors,nonsplitDivisors,basepointChecks,branchChecks},scope:"Mac local-decomposition input; algebraic descent formula and finite-field controls. No p-adic local image basis or Selmer dimension computed."};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
const out=JSON.stringify(audit(read('order16-tests.json'),read('local26-mac.json')),null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);

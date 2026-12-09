// AR63: explicit Coleman computation on F_11, all ring arithmetic exact BigInt.
// Mathematical precision proof and trust boundary: PROOF-AR63.md.
function ar63(K=20,prec=16){
const p=7n,M=p**100n,scale=p**4n,Q=p**BigInt(prec),Rmod=p**30n;
const md=(a,m=M)=>(a%m+m)%m,assert=(b,m)=>{if(!b)throw Error(m)};
let reconstructionChecks=0,semilinearChecks=0;
function v7(a){if(a===0n)return 10000;let v=0;while(a%p===0n){a/=p;v++}return v}
function inv(a,m=M){let r=m,s=md(a,m),u=0n,v=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}assert(r===1n,"inverse");return md(u,m)}
function div(a,b){assert(b!==0n,"zero denominator");let v=v7(b),pv=p**BigInt(v);assert(a%pv===0n,"nonintegral scaled");return md(a/pv*inv(b/pv))}
const choose=(n,k)=>{let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n+1-i)/BigInt(i);return b}
assert(K>=16&&K<=20&&prec<=K-4&&prec>=12,"precision parameters");
assert(BigInt(77*K+100)<p**BigInt(K-prec+1),"tail start bound"); // grows by <7 per step
function co(a,b){let aa=7*a%11,bb=7*b%11,C=new Map(),F=new Map(),add=(map,j,x)=>map.set(j,md((map.get(j)||0n)+x));let pp=[1n],bn=1n,bd=1n;
for(let k=0;k<K;k++){let n=(7*(b-11)-77*k-(bb-11))/11,fac=div(scale*7n*bn,bd);for(let j=0;j<pp.length;j++)if(pp[j]){let m=(7*a-aa)/11+j;assert(Number.isInteger(n)&&Number.isInteger(m)&&m>=0,"exponents");for(let i=0;i<=m;i++)add(C,n+i,fac*pp[j]*choose(m,i)*((n+m-i)%2? -1n:1n))}bn*=BigInt(b-11-11*k);bd*=BigInt(11*(k+1));let next=Array(pp.length+6).fill(0n);for(let i=0;i<pp.length;i++)for(let j=1;j<=6;j++)next[i+j]+=pp[i]*choose(7,j);pp=next}
const original=new Map(C);
let ks=[...C.keys()],loss=0;for(let j=Math.min(...ks);j<0;j++){let d=BigInt(bb+11*j),c=div(C.get(j)||0n,d);loss+=v7(d);add(F,j,c);add(C,j+1,c*BigInt(aa+bb+11*j))}
for(let j=Math.max(...ks);j>0;j--){let d=BigInt(aa+bb+11*(j-1)),c=div(-(C.get(j)||0n),d);loss+=v7(d);add(F,j-1,c);add(C,j-1,-c*BigInt(bb+11*(j-1)))}
assert(loss<70,"precision");
const back=new Map([[0,C.get(0)||0n]]);
for(const [j,c] of F){add(back,j,c*BigInt(bb+11*j));add(back,j+1,-c*BigInt(aa+bb+11*j))}
for(const j of new Set([...original.keys(),...back.keys()]))assert(md((original.get(j)||0n)-(back.get(j)||0n),p**25n)===0n,"Frobenius reconstruction");
reconstructionChecks++;
return {aa,bb,c:md(C.get(0)||0n,Q*scale),f:[...F].map(([j,v])=>[j,md(v,Q*scale)]),loss};}
const z=[0n,0n,0n],one=[1n,0n,0n],t=[0n,1n,0n],ra=(a,b)=>a.map((v,i)=>md(v+b[i],Rmod)),rs=(a,b)=>a.map((v,i)=>md(v-b[i],Rmod)),rc=(a,b)=>a.map(v=>md(v*b,Rmod));
function rm(a,b){let c=Array(5).fill(0n);for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[i+j]+=a[i]*b[j];for(let i=4;i>=3;i--){c[i-3]+=c[i];c[i-2]-=c[i]}return c.slice(0,3).map(v=>md(v,Rmod))}
function rp(a,n){let b=one;while(n){if(n%2n)b=rm(a,b);a=rm(a,a);n/=2n}return b}
const ri=a=>{assert(a.some(x=>x%p),"ring inverse");return rp(a,(p**3n-1n)*p**29n-1n)};
const rd=(a,b)=>rm(a,ri(b)),re=(a,b)=>a.every((v,i)=>v===b[i]),rv=a=>Math.min(...a.map(v7));
assert(Array.from({length:7},(_,i)=>(i**3+i-1)%7).every(Boolean),"unramified cubic irreducibility");
function hensel(x,f,df){assert(rv(f(x))>=1,"bad initial root");for(let i=0;i<6;i++)x=rs(x,rd(f(x),df(x)));assert(re(f(x),z),"hensel");return x}
const s=hensel(rp(t,7n),a=>rs(ra(rp(a,3n),a),one),a=>ra(rc(rp(a,2n),3n),one));
const s2=rm(s,s);function sigma(a){return ra(ra(rc(one,a[0]),rc(s,a[1])),rc(s2,a[2]))}const siginv=a=>sigma(sigma(a));
assert(re(sigma(sigma(sigma(t))),t),"sigma");
const r0=hensel([2n,0n,0n],a=>ra(ra(rp(a,2n),a),one),a=>ra(rc(a,2n),one));
const P0=[r0,rp(r0,2n)],Q1=[rd(t,sigma(s)),rd(s,sigma(s))];
function checkpt(P){assert(re(ra(ra(rp(P[0],11n),rp(P[1],11n)),one),z),"point");assert(P.every(a=>rv(a)===0),"nonunit endpoint")}
checkpt(P0);checkpt(Q1);
let seed;
for(let a=0;a<7&&!seed;a++)for(let b=0;b<7&&!seed;b++)for(let c=0;c<7&&!seed;c++){const u=[BigInt(a),BigInt(b),BigInt(c)];if(rv(rs(rp(u,3n),rc(one,3n)))>=1)seed=u}
assert(seed,"X root");
const X=hensel(seed,u=>rs(rp(u,3n),rc(one,3n)),u=>rc(rp(u,2n),3n));
const target=rs(rc(X,243n),rc(rp(X,2n),54n*3n**5n));let i11=1n;while(11n*i11%342n!==1n)i11++;
const delta=hensel(rp(target,i11),u=>rs(rp(u,11n),target),u=>rc(rp(u,10n),11n));
const d1=sigma(delta),d2=sigma(d1),P1=[rd(delta,d2),rd(d1,d2)];checkpt(P1);
const S1=ra(ra(delta,d1),d2),S2=ra(ra(rm(delta,d1),rm(delta,d2)),rm(d1,d2)),S3=rm(rm(delta,d1),d2);
const hk=[rd(S2,rp(S1,2n)),rd(S3,rp(S1,3n))].map(a=>a.map(v=>Number(v%7n)));assert(hk[0].join(",")==="5,0,0"&&hk[1].join(",")==="3,0,0","wrong disk");
function teich(P){const x=rp(P[0],p**(3n*30n)),y=hensel(P[1],a=>ra(ra(rp(a,11n),rp(x,11n)),one),a=>rc(rp(a,10n),11n)),T=[x,y];checkpt(T);assert(rv(rs(P[0],x))>=1,"teich");assert(re(rp(x,7n),sigma(x)),"teich frobenius");return T}
assert(re(rp(P0[0],7n),sigma(P0[0])),"base teich");
const evalf=(obj,P)=>{let [x,y]=P,w=ra(one,rp(x,11n)),min=Math.min(...obj.f.map(v=>v[0])),max=Math.max(...obj.f.map(v=>v[0])),cur=min<0?rp(ri(w),BigInt(-min)):rp(w,BigInt(min)),res=z,coeff=new Map(obj.f);for(let j=min;j<=max;j++){res=ra(res,rc(cur,coeff.get(j)||0n));cur=rm(cur,w)}return rm(rm(rp(x,BigInt(obj.aa)),rp(y,BigInt(obj.bb))),res)};
const map=new Map(),key=(a,b)=>a+","+b;
for(let a=1;a<11;a++)for(let b=1;b<11;b++)if(a+b!==11){const o=co(a,b);o.val=v7(o.c)-4;assert(o.val>=-1&&o.val<=1,"coefficient valuation");o.unit=o.c/p**BigInt(o.val+4);o.fP=evalf(o,P0);map.set(key(a,b),o)}
let minprefix=0,maxloss=0,minb=100,maxnegative=0,mincycle=100;
for(const o of map.values())maxloss=Math.max(maxloss,o.loss);
const pm=(a,b)=>{let c=new Map();for(const [k,v]of a)for(const [l,w]of b){let [i,j]=k.split(",").map(Number),[s,t]=l.split(",").map(Number),k2=key(i+s,j+t);c.set(k2,(c.get(k2)||0n)+v*w)}return c};
const pol=(arr)=>new Map(arr.map(([a,b,c])=>[key(a,b),BigInt(c)])),powpol=(a,n)=>{let b=pol([[0,0,1]]);for(let i=0;i<n;i++)b=pm(b,a);return b};
const e1=pol([[0,0,1],[1,0,1],[0,1,1]]),e2=pol([[1,0,1],[0,1,1],[1,1,1]]),e3=pol([[1,1,1]]),vd=pm(pm(pol([[1,0,1],[0,1,-1]]),pol([[0,1,1],[0,0,-1]])),pol([[0,0,1],[1,0,-1]]));
const forms=[[5,0,0],[3,1,0],[1,2,0],[2,0,1],[0,1,1]];
function shift(a,v){if(v>=0)return rc(a,p**BigInt(v));const d=p**BigInt(-v);assert(a.every(x=>x%d===0n),"precision negative prefix");return a.map(x=>x/d)}
function logTo(Qpt){
 const T=teich(Qpt);
 for(const o of map.values()){o.B=rs(evalf(o,T),o.fP);minb=Math.min(minb,rv(o.B))}
 const integrals=new Map(),beforeTiny=new Map();
 for(const [k,o] of map){let cur=o,v=0,u=1n,acc=z,neg=0;
  for(let j=0;j<30;j++){
   let b=cur.B;for(let h=0;h<(j+1)%3;h++)b=siginv(b);
   acc=ra(acc,shift(rc(b,u),v));v+=cur.val;u=md(u*cur.unit,Rmod);minprefix=Math.min(minprefix,v);neg+=Math.max(0,-cur.val);cur=map.get(key(cur.aa,cur.bb));
  }
  maxnegative=Math.max(maxnegative,neg);mincycle=Math.min(mincycle,v);
  assert(cur===o&&v>0,"cycle");
  acc=rc(acc,inv(md(1n-u*p**BigInt(v),Rmod),Rmod));beforeTiny.set(k,acc);
  const [x,y]=T,dx=rs(Qpt[0],x),[a,b]=k.split(",").map(Number);
  const f=rm(rp(x,BigInt(a-1)),rp(ri(y),BigInt(11-b)));
  const ld=rs(rc(ri(x),BigInt(a-1)),rc(rd(rp(x,10n),rp(y,11n)),BigInt(b-11)));
  const tiny=ra(rm(f,dx),rc(rm(rm(f,ld),rm(dx,dx)),inv(2n,Rmod)));
  acc=ra(acc,rc(tiny,scale));
  integrals.set(k,acc);
 }
 for(const [k,o] of map){const left=sigma(beforeTiny.get(k)),right=ra(shift(rc(beforeTiny.get(key(o.aa,o.bb)),o.unit),o.val),o.B);assert(rs(left,right).every(x=>x%p**8n===0n),"semilinear replay");semilinearChecks++}
 const logs=[];
 for(const [a,b,c] of forms){const pp=pm(vd,pm(pm(powpol(e1,a),powpol(e2,b)),powpol(e3,c)));let sum=z;for(const [k,v]of pp){if(!v)continue;const [i,j]=k.split(",").map(Number),val=integrals.get(key(i+1,j+1));assert(val,"bad form "+k);sum=ra(sum,rc(val,v))}const modulus=7n**7n;sum=sum.map(x=>md(x,modulus));assert(sum.every(x=>x%scale===0n),"nonintegral log");logs.push(sum.map(x=>Number(x/scale)))}
 assert(logs.every(x=>x[1]===0&&x[2]===0),"not rational log");return logs.map(x=>x[0])
}
const L=logTo(Q1),LP=logTo(P1);
assert(minprefix>=-1&&minb>=3&&mincycle>=1,"precision budget");
const mod7=x=>(x%7+7)%7;assert(L.every(x=>x%7===0)&&LP.every(x=>x%7===0),"log not divisible by7");
const line=L.map(x=>mod7(x/7)),offset=LP.map(x=>mod7(x/7));
assert(line.some(Boolean),"zero direction");
const dirs=[[1,5,4,3,1],[0,0,0,1,2],[0,0,0,0,1]];
const eqv=(a,b)=>a.every((x,i)=>mod7(x-b[i])===0);
const onLine=a=>Array.from({length:7},(_,i)=>line.map(x=>mod7(i*x))).some(b=>eqv(a,b));
const tangentTests=dirs.map(d=>onLine(d));const compatible=[];for(let i=0;i<7;i++)if(onLine(offset.map((x,j)=>mod7(x+i*dirs[0][j]))))compatible.push(i);
assert(!tangentTests.some(Boolean)&&!compatible.length,"disk not excluded");
return {K,prec,maxloss,minprefix,minb,maxnegative,mincycle,reconstructionChecks,semilinearChecks,hk,L,LP,line,offset,dirs,tangentTests,compatible,conclusion:"EXCLUDED_CONDITIONAL"};
}
const results=[ar63(16,12),ar63(20,16)];if(JSON.stringify(results[0].L)!==JSON.stringify(results[1].L)||JSON.stringify(results[0].LP)!==JSON.stringify(results[1].LP))throw Error('truncations disagree');console.log(JSON.stringify({status:'PASS_COMPUTATIONAL_CERTIFICATE',results},null,2));

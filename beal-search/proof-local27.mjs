import {readFileSync,writeFileSync} from 'node:fs';
function audit(data,bits=24,replay=null){
 const req=(x,m)=>{if(!x)throw Error(m)};
 const f=data.models.find(m=>m.name==="864b1").field_polynomial_descending.slice().reverse().map(BigInt);
 const M=1n<<BigInt(bits),mod=(x,m=M)=>(x%m+m)%m;
 const za=[0n,0n],oa=[1n,0n],wa=[0n,1n];
 const A=(a,b)=>[mod(a[0]+b[0]),mod(a[1]+b[1])];
 const neg=a=>a.map(x=>mod(-x)),S=(a,k)=>a.map(x=>mod(x*BigInt(k)));
 const B=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1]),mod(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])];
 const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 // Expand f(3w+4p) in a larger modulus before division by 256.
 const big=M*256n;
 const ba=(a,b)=>a.map((x,i)=>mod(x+b[i],big));
 const bm=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1],big),mod(a[0]*b[1]+a[1]*b[0]-a[1]*b[1],big)];
 let F=[[0n,0n]];
 for(const c of f.slice().reverse()){
  const q=Array.from({length:F.length+1},()=>[0n,0n]);
  F.forEach((v,i)=>{q[i]=ba(q[i],bm(v,[0n,3n]));q[i+1]=ba(q[i+1],bm(v,[4n,0n]))});q[0]=ba(q[0],[c,0n]);F=q;
 }
 req(F.every(a=>a.every(x=>x%256n===0n)),"integral scaling");
 F=F.map(a=>a.map(x=>x/256n));
 req(F.every((a,i)=>eq(a.map(x=>x%2n),i===4?oa:za)),"residual quartic");
 function rem(poly,g){
  let a=poly.map(x=>x.slice());
  for(let k=a.length-1;k>=4;k--)for(let j=0;j<4;j++)a[k-4+j]=A(a[k-4+j],neg(B(a[k],g[j])));
  return a.slice(0,4)
 }
 let g=Array.from({length:4},()=>za.slice());
 for(let k=1;k<bits;k++){
  const r=rem(F,g),m=1n<<BigInt(k),mm=2n*m;
  req(r.every(a=>a.every(x=>x%m===0n)),"Hensel remainder");
  g=g.map((a,i)=>A(a,r[i].map(x=>x%mm)));
 }
 req(rem(F,g).every(a=>eq(a,za)),"lifted factor");
 req(g.every(a=>a.every(x=>x%2n===0n))&&g[0].some(x=>x%4n===2n),"Eisenstein");
 const z=Array.from({length:4},()=>za.slice()),sc=a=>[a.slice(),...z.slice(1).map(x=>x.slice())],one=sc(oa),w=sc(wa),pi=z.map((a,i)=>i===1?oa.slice():a.slice());
 const add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>A(x,neg(b[i]))),scale=(a,k)=>a.map(x=>S(x,k));
 function mul(a,b){const c=Array.from({length:7},()=>za.slice());for(let i=0;i<4;i++)for(let j=0;j<4;j++)c[i+j]=A(c[i+j],B(a[i],b[j]));for(let k=6;k>=4;k--)for(let j=0;j<4;j++)c[k-4+j]=A(c[k-4+j],neg(B(c[k],g[j])));return c.slice(0,4)}
 const pow=(a,e)=>{let r=one;while(e){if(e%2)r=mul(r,a);a=mul(a,a);e=Math.floor(e/2)}return r};
 const cst=n=>sc([mod(BigInt(n)),0n]),sq=a=>mul(a,a);
 const v=add(scale(w,3),scale(pi,4)),v2=x=>{if(!x)return bits;let n=0;while(x%2n===0n){n++;x/=2n}return n};
 function val(a){return Math.min(...a.map((x,i)=>4*Math.min(...x.map(v2))+i),4*bits)}
 const residue=a=>a.map(x=>Number(x%2n));
 const log=a=>{const [x,y]=residue(a);if(x===1&&y===0)return 0;if(x===0&&y===1)return 1;if(x===1&&y===1)return 2;throw Error("zero residue")};
 function char(a){const n=val(a);req(n<4*bits-8,"precision");const r=n%4,q=(n-r)/4;const a0=a[r].map(x=>x/(1n<<BigInt(q)));const u=g[0].map(x=>x/2n);return [n%3,((log(a0)-q*log(u))%3+3)%3]}
 const key=(a,n)=>a.flatMap((c,i)=>c.map(x=>x%(1n<<BigInt(Math.max(0,Math.ceil((n-i)/4)))))).join(",");
 const digits=[za,oa,wa,[1n,1n]],pp=Array.from({length:40},(_,i)=>pow(pi,i));
 function elements(k){let a=[z];for(let i=0;i<k;i++){const d=digits.map(t=>mul(sc(t),pp[i]));a=a.flatMap(x=>d.map(t=>add(x,t)))}return a}
 const seed=new Map();
 for(const y of elements(5)){if(val(y)!==0)continue;const k=key(sq(y),9);if(!seed.has(k))seed.set(k,y)}
 function rootUnit(a,precision=32){
  let y=seed.get(key(a,9));if(!y||val(a)!==0)return null;
  req(val(sub(sq(y),a))>=9,"seed");
  for(let k=5;k<precision;k++){
   let found=null;
   for(const d of digits){const t=add(y,mul(sc(d),pp[k]));if(val(sub(sq(t),a))>=k+5){found=t;break}}
   req(found,"Hensel step "+k);y=found;
  }
  req(val(sub(sq(y),a))>=precision+4,"sqrt precision");return y;
 }
 // Divide a nonzero integral element by pi, losing at most one bit of absolute precision.
 function invOdd(x){req(x%2n===1n,"odd inverse");let y=1n;for(let i=0;i<6;i++)y=mod(y*(2n-x*y));req(mod(x*y)===1n,"odd inverse check");return y}
 function baseInv(a){const d=mod(a[0]*a[0]-a[0]*a[1]+a[1]*a[1]);const u=invOdd(d);return [mod((a[0]-a[1])*u),mod(-a[1]*u)]}
 const gu=baseInv(g[0].map(x=>x/2n));req(eq(B(gu,g[0].map(x=>x/2n)),oa),"base inverse");
 function dividePi(a){req(val(a)>0,"divide pi");const t=neg(B(a[0].map(x=>x/2n),gu));const b=[A(a[1],B(t,g[1])),A(a[2],B(t,g[2])),A(a[3],B(t,g[3])),t];req(val(sub(mul(pi,b),a))>=4*bits-4,"divide check");return b}
 function root(a,precision=32){const n=val(a);if(n>=32||n%2)return null;let b=a;for(let i=0;i<n;i++)b=dividePi(b);const y=rootUnit(b,precision);if(!y)return null;const t=mul(y,pp[n/2]);req(val(sub(sq(t),a))>=36,"nonunit sqrt");return t}
 const delta=add(sq(add(v,cst(2))),cst(4)),P=add(add(sq(v),scale(v,3)),cst(9));
 const omegas=[w,mul(w,w)];
 const ss=omegas.map(o=>root(mul(delta,sub(scale(o,3),one))));
 req(ss.every(Boolean),"split roots");
 const rootCertificate=(y,a)=>{const residual=val(sub(sq(y),a)),derivative=4+val(y);req(residual>2*derivative,"strict Hensel condition");return {rootVal:val(y),residualVal:residual,derivativeVal:derivative,rootErrorLowerBound:residual-derivative}};
 const sCert=ss.map((y,i)=>rootCertificate(y,mul(delta,sub(scale(omegas[i],3),one))));
 const rowRank=rows=>{let a=rows.map(r=>r.slice()),k=0;for(let j=0;j<4;j++){let i=a.findIndex((r,i)=>i>=k&&r[j]!==0);if(i<0)continue;[a[i],a[k]]=[a[k],a[i]];let u=a[k][j]===1?1:2;a[k]=a[k].map(x=>x*u%3);for(let l=0;l<a.length;l++)if(l!==k){let c=a[l][j];a[l]=a[l].map((x,i)=>(x-c*a[k][i]+9)%3)}k++}return k};
 function evalPoint(x,y){
  const x2=sq(x),x3=mul(x2,x),xx=add(x2,x);
  const N=sub(mul(v,sub(sub(x3,scale(x,3)),one)),scale(xx,9));
  const D=add(sub(add(x3,scale(x2,3)),one),mul(v,xx));
  const rhs=mul(delta,add(sq(add(N,scale(D,2))),scale(sq(D),4)));
  const yCert=rootCertificate(y,rhs);
  const H=sub(N,mul(v,D)),Z=sub(y,mul(delta,D));
  req(val(sub(H,scale(mul(P,xx),-1)))===4*bits,"H identity");
  const cert=[],vec=[];
  for(let i=0;i<2;i++){
   const c=sub(scale(omegas[i],3),v),a=add(mul(c,Z),mul(sub(delta,ss[i]),H)),b=add(mul(c,Z),mul(add(delta,ss[i]),H));
   if(val(a)>=30||val(b)>=30)return null;
   // c, H, all coefficients are integral. The errors of numerator
   // and denominator are bounded below by the errors of y and s.
   const bound=Math.min(yCert.rootErrorLowerBound,sCert[i].rootErrorLowerBound);
   if(bound<=Math.max(val(a),val(b)))return null;
   const ca=char(a),cb=char(b);vec.push(...ca.map((x,i)=>(x-cb[i]+3)%3));cert.push({numeratorVal:val(a),denominatorVal:val(b),numeratorChar:ca,denominatorChar:cb,errorLowerBound:bound});
  }
  return {x:x.flat().map(String),y:y.flat().map(String),vector:vec,cert,yHensel:yCert};
 }
 let trials=0,squareRoots=0,usable=0,basis=[];
 const row=[];
 const inputs=replay?[sc([1n,1n])]:elements(5);
 for(const x of inputs){
  trials++;
  const x2=sq(x),x3=mul(x2,x),xx=add(x2,x);
  const N=sub(mul(v,sub(sub(x3,scale(x,3)),one)),scale(xx,9)),D=add(sub(add(x3,scale(x2,3)),one),mul(v,xx));
  const rhs=mul(delta,add(sq(add(N,scale(D,2))),scale(sq(D),4)));
  const y=root(rhs);if(!y)continue;squareRoots++;
  for(const yy of [y,scale(y,-1)]){
   const b=evalPoint(x,yy);if(!b)continue;usable++;
   if(rowRank([...row,b.vector])>rowRank(row)){row.push(b.vector);basis.push(b)}
   if(row.length===2)break;
  }if(row.length===2)break;
 }
 return {status:row.length===2?"FULL_LOCAL_BASIS":"PARTIAL",model:"864b1",prime:2,localDegree:8,precisionBits:bits,uniformizer:"(v-3*w)/4",factor:g.map(a=>a.map(String)),seedCount:seed.size,squareRootPrecision:36,squareRootsOfRadicands:ss.map(a=>a.flat().map(String)),radicandHensel:sCert,trials,squareRoots,usable,rank:rowRank(row),basis,target:2};
}
const data=JSON.parse(readFileSync(new URL('./results/descent13-12.json',import.meta.url),'utf8'));
const result=audit(data);
const replay=audit(data,28,true);
if(result.rank!==2||replay.rank!==2||JSON.stringify(result.basis.map(b=>b.vector))!==JSON.stringify(replay.basis.map(b=>b.vector)))throw Error('precision replay mismatch');
result.higherPrecisionReplay={bits:replay.precisionBits,rank:replay.rank,vectors:replay.basis.map(b=>b.vector),hensel:replay.basis.map(b=>b.yHensel)};
const out=JSON.stringify(result,null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);

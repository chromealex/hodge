import {gcd,sqrtInt} from "./triangle.mjs";

function support(n){if(!Number.isSafeInteger(n)||n<1||n>100000)throw Error("n outside range");const ps=[2];let v=n;if(v%2===0){v/=2;if(v%2===0)throw Error("not squarefree")};for(let p=3;p*p<=v;p+=2)if(v%p===0){ps.push(p);v/=p;if(v%p===0)throw Error("not squarefree")}if(v>1)ps.push(v);return ps}

function mod(a,m){return ((a%m)+m)%m}

function loc2(a){if(!a)throw Error("zero squareclass");let e=0;while(a%2===0){a/=2;e^=4}return e^[0,0,0,3,0,2,0,1][mod(a,8)]}

function locOdd(a,p){if(!a)throw Error("zero squareclass");let e=0;while(a%p===0){a/=p;e^=2}let x=mod(a,p),k=(p-1)/2,y=1;while(k){if(k%2)y=y*x%p;x=x*x%p;k=Math.floor(k/2)}if(y!==1&&y!==p-1)throw Error("invalid unit");return e^(y===1?0:1)}

function localTwo(n){
 const out=new Set();
 for(const t of [1,2,4,8])for(let i=1;i<=64;i++)for(const r of [0,n,-n])for(let k=0;k<=6;k++)for(const s of [-1,1]){
  const x=r*t*t+s*(2**k)*i,a=x,b=x-n*t*t,c=x+n*t*t;
  if(!a||!b||!c)continue;
  const u=loc2(a),v=loc2(b),w=loc2(c);
  if((u^v^w)===0)out.add(u*8+v);
  if(out.size===8)return out;
 }
 throw Error("incomplete 2-adic image "+n+" "+out.size)
}

function product(a,b){const g=gcd(Math.abs(a),Math.abs(b));return a/g*(b/g)}

function positiveClasses(n){
 const ps=support(n),div=[1];for(const p of ps)div.push(...div.map(d=>d*p));div.sort((a,b)=>a-b);
 const two=localTwo(n),odd=ps.filter(p=>p!==2).map(p=>{
  const [a,b,c,d]=[-1,-n,n,2].map(x=>locOdd(x,p));
  const A=a*4+b,B=c*4+d;
  const allowed=new Set([0,A,B,A^B]);if(allowed.size!==4)throw Error("local torsion rank "+n+" "+p);
  return {codes:new Map(div.map(x=>[x,locOdd(x,p)])),allowed}
 });
 const out=[];
 for(const a of div)for(const b of div){
  if(!two.has(loc2(a)*8+loc2(b)))continue;
  if(!odd.every(({codes,allowed})=>allowed.has(codes.get(a)*4+codes.get(b))))continue;
  out.push([a,b,product(a,b)])
 }
 if(out.length!==8||!out.some(r=>r[0]===n&&r[1]===2))throw Error("positive Selmer image mismatch "+n+" "+out.length);
 return out
}

function classOf(a,ps){
 if(!a)throw Error("zero squareclass");
 let r=a<0n?-1n:1n;if(a<0n)a=-a;
 for(const p of ps){const P=BigInt(p);while(a%P===0n){a/=P;r=r%P===0n?r/P:r*P}}
 const s=sqrtInt(a);if(s*s!==a)throw Error("non-square residue");
 return Number(r)
}

function pointClass(n,p){
 const [a,b,c]=p.map(BigInt),N=BigInt(n),ps=support(n);
 if(b<=0n||a<=N*b*b||c*c!==a*a*a-N*N*a*b**4n)throw Error("invalid positive point "+n);
 return [classOf(a,ps),classOf(a-N*b*b,ps)]
}

function span(n,points){
 const out=new Map([["1,1",[1,1]]]);
 for(const x of [[n,2],...points.map(p=>pointClass(n,p))])for(const y of [...out.values()]){
  const z=[product(x[0],y[0]),product(x[1],y[1])];out.set(z.join(","),z)
 }
 return out
}

function contact(h,d,e,bound){
 if(d===e)return [1,1,0];
 // Search all integral projective representatives in a bounded rectangular chart.
 for(let t=1;t<=bound;t++)for(let a=0;a<=4*bound;a++){
  const z=d*a*a-h*t*t;
  if(z<0||z%e)continue;
  const b=Math.floor(Math.sqrt(z/e));
  if(b*b*e===z&&gcd(gcd(a,b),t)===1)return [a,b,t]
 }
 return null
}

function setup(n,ds,order,P){
 const [i,j,k]=order,offset=[0,-n,n],h=offset[i]-offset[j],q=offset[k]-offset[i],
 [d,e,f]=order.map(i=>ds[i]),D=BigInt(d),H=BigInt(h),E=BigInt(e);
 const p=P.map(BigInt),diag=[D,-E,-H];
 if(p.every(x=>x===0n)||p.reduce((s,x,j)=>s+diag[j]*x*x,0n)!==0n)throw Error("invalid conic contact");
 const pivot=p.findIndex(x=>x!==0n),ind=[0,1,2].filter(j=>j!==pivot);
 // V_i=m, V_j=l; U=Q(V)P-2B(P,V)V.
 const u=p.map((v,j)=>[diag[ind[0]]*v,0n,diag[ind[1]]*v]);
 u[ind[0]][0]-=2n*diag[ind[0]]*p[ind[0]];
 u[ind[0]][1]-=2n*diag[ind[1]]*p[ind[1]];
 u[ind[1]][1]-=2n*diag[ind[0]]*p[ind[0]];
 u[ind[1]][2]-=2n*diag[ind[1]]*p[ind[1]];
 const g=u.flat().reduce((a,b)=>gcd(a,b<0n?-b:b),0n);
 for(const row of u)for(let k=0;k<3;k++)row[k]/=g;
 return {n,ds,order,P,d,e,f,h,q,u}
}

function polynomial(u,m,l){return u[0]*m*m+u[1]*m*l+u[2]*l*l}

function reconstruct(n,ds,order,P,m,l){
 const {d,e,f,h,q,u}=setup(n,ds,order,P),M=BigInt(m),L=BigInt(l);
 let [A,B,T]=u.map(v=>polynomial(v,M,L)).map(x=>x<0n?-x:x);
 if(!A||!B||!T)return null;
 const g=gcd(gcd(A,B),T);A/=g;B/=g;T/=g;
 if(BigInt(d)*A*A-BigInt(e)*B*B!==BigInt(h)*T*T)throw Error("conic identity");
 const v=BigInt(d)*A*A+BigInt(q)*T*T,F=BigInt(f);
 if(v<=0n||v%F)return null;
 const C=sqrtInt(v/F);if(F*C*C!==v)return null;
 const coords=[];coords[order[0]]=A;coords[order[1]]=B;coords[order[2]]=C;
 const z=sqrtInt(ds.map(BigInt).reduce((a,b)=>a*b,1n));if(z*z!==ds.map(BigInt).reduce((a,b)=>a*b,1n))throw Error("bad class product");
 const x=BigInt(ds[0])*coords[0]**2n,y=z*A*B*C,N=BigInt(n);
 if(y*y!==x*x*x-N*N*x*T**4n||x<=N*T*T)throw Error("curve identity");
 const den=T*T/gcd(x,T*T),b=sqrtInt(den);
 if(b*b!==den||T%b)throw Error("point denominator");
 const div=T/b;if(y%div**3n)throw Error("y denominator");
 return [x/(div*div),b,y/div**3n].map(String)
}

function conicSearch(n,ds,order,P,limit){
 const {d,f,q,u}=setup(n,ds,order,P);
 const mods=[64,9,25,7,11,13,17,19,23,29,31],tables=mods.map(p=>{
  const A=u[0].map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))),T=u[2].map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p)));
  const ok=new Uint8Array(p*p),sq=new Uint8Array(p);
  for(let z=0;z<p;z++)sq[mod(f*z*z,p)]=1;
  let count=0;
  for(let m=0;m<p;m++)for(let l=0;l<p;l++){
   const x=polynomial(A,m,l)%p,t=polynomial(T,m,l)%p;
   const good=sq[mod(d*x*x+q*t*t,p)];
   ok[m*p+l]=good;count+=good
  }
  return {p,ok,density:count/(p*p)}
 }).sort((a,b)=>a.density-b.density||a.p-b.p);
 // Iterate the sparsest modulus by admissible residue, rather than the full box.
 const first=tables.shift(),p=first.p;
 for(let m=0;m<=limit;m++){
  const row=first.ok.subarray((m%p)*p,(m%p+1)*p),r=tables.map(t=>({p:t.p,ok:t.ok,off:(m%t.p)*t.p}));
  for(let k=0;k<p;k++)if(row[k]){
   for(let l=-limit+mod(k+limit,p);l<=limit;l+=p){
    if(m===0&&Math.abs(l)!==1)continue;
    let good=true;
    for(const t of r)if(!t.ok[t.off+mod(l,t.p)]){good=false;break}
    if(!good||gcd(m,Math.abs(l))!==1)continue;
    const point=reconstruct(n,ds,order,P,m,l);
    if(point)return {parameters:[m,l],point};
   }
  }
 }
 return null
}

function run(prior,maxN=10000,limit=180,baseBound=120){
 if(!Number.isSafeInteger(maxN)||maxN<1||maxN>100000||!Number.isInteger(limit)||limit<1||limit>2500||!Number.isInteger(baseBound)||baseBound<1||baseBound>512)throw Error("unsupported search bounds");
 const rows=[],summary={parameterLimit:maxN,parameterHeight:limit,conicContactBound:baseBound,candidates:prior.rows.length,previousRankTwo:prior.rows.filter(r=>r.rank===2).length,processed:0,conicAttempts:0,missingContacts:0,newRankTwo:0,additionalIndependentPoints:0,totalRankTwo:0,rankAtLeastOneOnly:0,noIndependentPointYet:0};
 for(const r of prior.rows){
  const n=r.n,points=r.points.slice(),hits=[];
  let space=span(n,points),rank=Math.log2(space.size)-1;
  if(rank!==r.rank)throw Error("source rank mismatch "+n);
  if(n<=maxN&&rank<2){
   summary.processed++;
   const cs=positiveClasses(n).sort((a,b)=>Math.max(...a)-Math.max(...b)||a[0]-b[0]||a[1]-b[1]);
   if([...space.values()].some(x=>!cs.some(d=>d[0]===x[0]&&d[1]===x[1])))throw Error("known class absent "+n);
   for(const ds of cs){
    if(rank===2)break;
    if(space.has(ds.slice(0,2).join(",")))continue;
    const orders=[[0,1,2],[0,2,1],[1,2,0]],off=[0,-n,n];
    for(const order of orders){
     const P=contact(off[order[0]]-off[order[1]],ds[order[0]],ds[order[1]],baseBound);
     if(!P){summary.missingContacts++;continue}
     summary.conicAttempts++;
     const h=conicSearch(n,ds,order,P,limit);
     if(!h)continue;
     points.push(h.point);space=span(n,points);
     if(Math.log2(space.size)-1!==rank+1)throw Error("invalid rank jump "+n);
     rank++;summary.additionalIndependentPoints++;
     hits.push({ds,order,contact:P,parameters:h.parameters,point:h.point});break
    }
   }
  }
  if(rank===2){summary.totalRankTwo++;if(r.rank<2)summary.newRankTwo++}
  else if(rank===1)summary.rankAtLeastOneOnly++;
  else summary.noIndependentPointYet++;
  rows.push({n,points,rank,hits});
 }
 return {summary,rows}
}

function selftest(){
 for(const n of [17,34,41,65,113,313,353,995])if(positiveClasses(n).length!==8)throw Error("Selmer image test");
 const ds=[1,2,2],order=[1,2,0],P=[1,1,0];
 const u=setup(41,ds,order,P).u;
 for(const [m,l] of [[1n,0n],[1n,1n],[2n,3n],[-2n,7n]]){const [a,b,t]=u.map(v=>polynomial(v,m,l));if(2n*a*a-2n*b*b!==-82n*t*t)throw Error("parametrization regression")}
 const h=conicSearch(41,ds,order,P,128);if(!h||pointClass(41,h.point).join(",")!=="1,2")throw Error("quartic search regression");
 return true
}

export {positiveClasses,span,contact,setup,reconstruct,run,selftest};

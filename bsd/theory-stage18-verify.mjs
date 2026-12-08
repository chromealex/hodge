import {readFileSync} from "node:fs";
function ck(x,m){if(!x)throw Error(m)}

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}

function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

function neg(a){return [-a[0],a[1]]}

function sub(a,b){return add(a,neg(b))}

function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}

function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}

function eq(a,b){return a[0]===b[0]&&a[1]===b[1]}

function qp(a,k){let r=Q(1);while(k--)r=mul(r,a);return r}

function ecadd(P,R,n=34){if(!P)return R;if(!R)return P;const [x,y]=P,[u,v]=R;if(eq(x,u)&&eq(y,neg(v)))return null;const t=eq(x,u)?div(sub(mul(Q(3),qp(x,2)),Q(n*n)),mul(Q(2),y)):div(sub(v,y),sub(u,x)),w=sub(sub(qp(t,2),x),u);return [w,sub(mul(t,sub(x,w)),y)]}

function sm(k,P){if(k<0)return sm(-k,[P[0],neg(P[1])]);let R=null;while(k){if(k&1)R=ecadd(R,P);P=ecadd(P,P);k>>=1}return R}

function model(P,n=34){const [x,y]=P;ck(eq(qp(y,2),sub(qp(x,3),mul(Q(n*n),x))),"source curve");const X=sub(x,div(Q(n*n),x)),Y=mul(y,add(Q(1),div(Q(n*n),qp(x,2))));ck(eq(qp(Y,2),add(qp(X,3),mul(Q(4*n*n),X))),"two isogeny");const u=div(X,Q(n)),v=div(Y,Q(n*n));ck(eq(mul(Q(n),qp(v,2)),add(qp(u,3),mul(Q(4),u))),"twist coordinate");return [u,v]}

function mod(a,n){return ((a%n)+n)%n}

function pow(a,e,n){let r=1;a=mod(a,n);while(e){if(e%2)r=r*a%n;a=a*a%n;e=Math.floor(e/2)}return r}

function inv(a,n){ck(mod(a,n)!==0,"inverse");return pow(a,n-2,n)}

function residue(a,l){const p=BigInt(l);if(a[1]%p===0n)return null;return mod(Number(a[0]%p)*inv(Number(a[1]%p),l),l)}

function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}

function jmap(X,Y,l){if(!X)return null;const t=mod(Y*inv(X,l)-2,l);if(mod(t+2,l)===0)return null;const u=t*t%l*inv(t+2,l)%l;if(mod(u+4,l)===0)return null;const v=u*u%l*inv(u+4,l)%l;if(!v||mod(v+16,l)===0)return null;const num=mod(v*v+256*v+4096,l),den=pow(v,4,l)*mod(v+16,l)%l;return pow(num,3,l)*inv(den,l)%l}

function trace(j,l){const k=j*inv(mod(1728-j,l),l)%l,A=3*k%l,B=2*k%l;ck(mod(4*A*A%l*A+27*B*B,l)!==0,"nonsingular");const sq=new Uint8Array(l);for(let y=0;y<l;y++)sq[y*y%l]++;let n=1;for(let x=0;x<l;x++)n+=sq[mod(x*x%l*x+A*x+B,l)];return {A,B,points:n,trace:l+1-n}}

function cycles(a,l,ell=19){const d=mod(l,ell),t=mod(a,ell);ck(d!==0,"det");const go=x=>x===ell?0:mod(x+t,ell)===0?ell:mod(-d*inv(x+t,ell),ell);const seen=new Set(),out=[];for(let i=0;i<=ell;i++){if(seen.has(i))continue;let x=i,c=[];while(!seen.has(x)){seen.add(x);c.push(x);x=go(x)}ck(x===i,"permutation");out.push(c)}return out}

function run(){
 const P=[Q(153,4),Q(867,8)],R=[Q(289,4),Q(4335,8)],targets=[[1,0],[0,1],[1,1],[1,-1],[3,3],[4,4]],rows=[];
 for(const [a,b] of targets){const U=ecadd(sm(a,P),sm(b,R)),[X,Y]=model(U);let witness=null,examined=0;
  outer:for(let l=5;l<=5000;l+=4){if(l===17||l===19||!prime(l)||pow(34,(l-1)/2,l)!==1)continue;const x=residue(X,l),y=residue(Y,l);if(x===null||y===null)continue;for(let s=1;s<l;s++){if(s*s%l!==34%l)continue;const yy=y*s%l;ck(yy*yy%l===mod(x*x%l*x+4*x,l),"reduction on X0");const j=jmap(x,yy,l);if(j===null||j===0||j===1728%l)continue;const c=trace(j,l),disc=mod(c.trace*c.trace-4*l,19);if(pow(disc,9,19)!==18)continue;const cs=cycles(c.trace,l);examined++;if(cs.length===1){ck(cs[0].length===20,"20 cycle");witness={l,sqrt34:s,sqrtMinusOne:Array.from({length:l},(_,i)=>i).find(i=>i*i%l===l-1),X:x,Y:yy,j,...c,discriminantMod19:disc,cycles:cs,traceSquaredOverDetMod19:mod(c.trace*c.trace*inv(l,19),19)};break outer}}}
  rows.push({coefficients:[a,b],coordinates:{X:X.map(String),YCoefficientOfSqrt34:Y.map(String)},examined,witness,status:witness?"IRREDUCIBLE":"NOT_CERTIFIED"})
 }
 return {n:34,level:608,baseLevel:32,ell:19,field:"Q(i,sqrt(34))",rows,certified:rows.filter(r=>r.witness).length,tests:"PASS"}
}



function phi19(r){
 const L=404,ell=19,max=380;
 const conv=(a,b)=>{const c=new Int32Array(L+1);for(let i=0;i<=L;i++)if(a[i])for(let j=0;j<=L-i;j++)if(b[j])c[i+j]=(c[i+j]+a[i]*b[j])%r;return c};
 let e4=new Int32Array(L+1);e4[0]=1;
 for(let d=1;d<=L;d++){const v=240*pow(d,3,r)%r;for(let n=d;n<=L;n+=d)e4[n]=(e4[n]+v)%r;}
 let D=new Int32Array(L+1);D[0]=1;
 for(let d=1;d<=L;d++)for(let k=0;k<24;k++)for(let i=L;i>=d;i--)D[i]=mod(D[i]-D[i-d],r);
 let E=conv(conv(e4,e4),e4),J=new Int32Array(L+1);
 for(let i=0;i<=L;i++){let x=E[i];for(let j=1;j<=i;j++)x=mod(x-D[j]*J[i-j],r);J[i]=x}
 ck(J[0]===1&&J[1]===744%r&&J[2]===196884%r,"j coefficients");
 const one=new Int32Array(L+1);one[0]=1;
 const P=[one],V=[one];let J19=new Int32Array(L+1);for(let i=0;i*ell<=L;i++)J19[i*ell]=J[i];
 for(let k=1;k<=20;k++){P.push(conv(P[k-1],J));V.push(conv(V[k-1],J19))}
 const accum=new Int32Array(L+1);
 const mono=(a,b,c)=>{let shift=max-a-ell*b;ck(shift>=0,"shift");for(let k=0;k<=L-shift;k++){let x=0;for(let i=0;i<=k;i++)x=(x+P[a][i]*V[b][k-i])%r;accum[k+shift]=mod(accum[k+shift]+c*x,r)}};
 mono(20,0,1);mono(0,20,1);
 const terms=[];
 for(let b=0;b<=19;b++)for(let a=0;a<=b;a++)terms.push({a,b,weight:a+ell*b});
 terms.sort((a,b)=>b.weight-a.weight);
 const coeff=[{a:20,b:0,c:1},{a:0,b:20,c:1}];
 for(const {a,b,weight} of terms){const c=mod(-accum[max-weight],r);if(c){mono(a,b,c);coeff.push({a,b,c});if(a!==b){mono(b,a,c);coeff.push({a:b,b:a,c})}}}
 ck(accum.every(x=>x===0),"q-expansion identity "+r+" "+[...accum].findIndex(x=>x!==0));
 return coeff
}
function analyze18(r){
 ck(prime(r)&&r%4===1&&pow(34,(r-1)/2,r)===1&&r!==19,"split good prime");
 const ns=Array.from({length:r},(_,i)=>i).find(i=>pow(i,(r-1)/2,r)===r-1);
 const q=r*r, el=(a,b=0)=>mod(a,r)+r*mod(b,r),ab=x=>[x%r,Math.floor(x/r)];
 const plus=(x,y)=>{const [a,b]=ab(x),[c,d]=ab(y);return el(a+c,b+d)};
 const neg=x=>{const [a,b]=ab(x);return el(-a,-b)};
 const sub=(x,y)=>plus(x,neg(y));
 const times=(x,y)=>{const [a,b]=ab(x),[c,d]=ab(y);return el(a*c+ns*b*d,a*d+b*c)};
 const power=(x,k)=>{let z=1;while(k){if(k%2)z=times(z,x);x=times(x,x);k=Math.floor(k/2)}return z};
 const inv=x=>{ck(x,"inverse zero");return power(x,q-2)};
 const divide=(x,y)=>times(x,inv(y));const frob=x=>{const [a,b]=ab(x);return el(a,-b)};
 const addP=(P,R)=>{if(!P)return R;if(!R)return P;let [x,y]=P,[u,v]=R;if(x===u&&plus(y,v)===0)return null;let t=x===u?divide(plus(times(3,times(x,x)),el(4)),times(2,y)):divide(sub(v,y),sub(u,x)),w=sub(sub(times(t,t),x),u);return [w,sub(times(t,sub(x,w)),y)]};
 const sm=(k,P)=>{let R=null;while(k){if(k%2)R=addP(R,P);P=addP(P,P);k=Math.floor(k/2)}return R};
 const sq=Array.from({length:q},()=>[]);for(let y=0;y<q;y++)sq[times(y,y)].push(y);
 const pts=[null];for(let x=0;x<q;x++)for(let y of sq[plus(times(times(x,x),x),times(4,x))])pts.push([x,y]);
 const C=[2,4],w32=P=>addP(C,P&&[P[0],neg(P[1])]);
 const j4=v=>{if(!v||!plus(v,16))return null;const num=plus(plus(times(v,v),times(el(256),v)),el(4096));return divide(power(num,3),times(power(v,4),plus(v,16)))};
 const front=P=>{
 if(!P||!P[0])return null;
 const t0=sub(divide(P[1],P[0]),2),t1=sub(P[0],2);
 const first16=t=>plus(t,2)?divide(times(t,t),plus(t,2)):null;
 const second16=t=>times(t,plus(t,4));
 const first8=u=>u!==null&&plus(u,4)?divide(times(u,u),plus(u,4)):null;
 const first=[first8(first16(t0)),first8(first16(t1)),first8(second16(t1))];
 return first.map(v=>v===null?null:j4(v))
 };
 const chain=P=>{const A=front(P),B=front(w32(P));return A&&B?[...A,...B.reverse()]:null};
 const terms=phi19(r),key=P=>P?P.join(","):"O",cache=new Map();
 function test(j,k){const id=j+","+k;if(cache.has(id))return cache.get(id);let A=[1],B=[1];for(let i=1;i<=20;i++){A.push(times(A[i-1],j));B.push(times(B[i-1],k))}let x=0;for(const {a,b,c} of terms)x=plus(x,times(c,times(A[a],B[b])));cache.set(id,x===0);return x===0}
 const base=pts.filter(P=>!P||(P[0]<r&&P[1]<r)),image=new Set(base.map(P=>key(sm(5,P))));
 ck(pts.every(P=>key(w32(w32(P)))===key(P)),"Fricke involution");
 const all={};
 for(const sign of [1,-1]){
  const counts={exception:0,passesFirst:0,passesAll:0,nonzeroTraces:0};const traces=new Map(),sample=[];
  for(const P of pts){
   const J=chain(P);
   const other=P&&P.map(frob);
   const R=sign===1?other:w32(other);
   const K=chain(R);
   // Any pole or unhandled exceptional value is retained conservatively.
   const exception=!J||!K||J.some(x=>x===null)||K.some(x=>x===null);
   if(exception)counts.exception++;else{
     if(!test(J[0],K[0]))continue;
     counts.passesFirst++;
     if(!J.every((j,i)=>test(j,K[i])))continue;
     counts.passesAll++;
   }
   const T=addP(P,other);ck(!T||T.every(x=>x<r),"trace rational");
   const nz=!image.has(key(T));if(nz){counts.nonzeroTraces++;if(sample.length<8)sample.push({P,J,K,T,exception})}
   traces.set(key(T),T)
  }
  all[sign===1?"w19":"w608"]={counts,traces:[...traces.values()],sample}
 }
 return {r,ns,points:pts.length,basePoints:base.length,phiTerms:terms.length,coefficients:terms,all}
}
function run18(){return {rows:[29,89].map(analyze18),tests:"PASS"}}



function reducedForms(D){
 ck(D<0&&mod(D,4)===0,"discriminant");
 const forms=[];
 for(let a=1;3*a*a<=-D;a++)for(let b=-a;b<=a;b++){
 const z=b*b-D;if(z%(4*a))continue;const c=z/(4*a);
 if(a>c||((Math.abs(b)===a||a===c)&&b<0))continue;
 if(gcd(gcd(BigInt(a),BigInt(b)),BigInt(c))!==1n)continue;
 forms.push([a,b,c]);
 }
 return forms
}
function analyzeTrace(row){
 const r=row.r,s=Array.from({length:r},(_,i)=>i).find(i=>i*i%r===34%r);
 const sq=Array.from({length:r},()=>[]);for(let y=0;y<r;y++)sq[y*y%r].push(y);
 const pts=[null];for(let x=0;x<r;x++)for(const y of sq[mod(x*x%r*x+4*x,r)])pts.push([x,y]);
 const key=P=>P?P.join(","):"O",plus=(P,R)=>{if(!P)return R;if(!R)return P;let [x,y]=P,[u,v]=R;if(x===u&&mod(y+v,r)===0)return null;let t=x===u?mod((3*x*x+4)*inv(2*y,r),r):mod((v-y)*inv(u-x,r),r);let w=mod(t*t-x-u,r);return [w,mod(t*(x-w)-y,r)]};
 const sm=(k,P)=>{let R=null;while(k){if(k&1)R=plus(R,P);P=plus(P,P);k>>=1}return R};
 const image=new Set(pts.map(P=>key(sm(5,P))));
 ck(image.size*5===pts.length,"quotient order");
 const U=pts.find(P=>!image.has(key(P)));
 const log=P=>Array.from({length:5},(_,k)=>k).find(k=>image.has(key(plus(sm(k,U),P&&[P[0],mod(-P[1],r)]))));
 const [P,R]=[[Q(153,4),Q(867,8)],[Q(289,4),Q(4335,8)]].map(P=>model(P)).map(([X,Y])=>[residue(X,r),mod(residue(Y,r)*s,r)]);
 const T=sm(4,plus(P,R)),t=log(T);
 const all={};
 for(const [name,v] of Object.entries(row.all)){
  const a=[...new Set(v.traces.map(log))].sort((a,b)=>a-b);
  ck(a.every(x=>Number.isInteger(x)),"trace log");
  const anti=[...new Set(a.flatMap(x=>a.map(y=>mod(x-y,5))))].sort((a,b)=>a-b);
  all[name]={traceResidues:a,antiTraceResidues:anti,halfTargetResidue:t,halfTargetAllowed:a.includes(t),antiTraceTargetAllowed:anti.includes(t)};
 }
 // Check the eight rational cusps in both previous local tables:
 // on this model they are the kernel of (1+i)^3.
 const i=Array.from({length:r},(_,x)=>x).find(x=>x*x%r===r-1),cm=P=>P&&[mod(-P[0],r),mod(i*P[1],r)];
 let cusp=pts.filter(P=>{let T=P;for(let k=0;k<3;k++)T=plus(T,cm(T));return !T;});
 ck(cusp.length===8&&cusp.every(P=>image.has(key(P))),"cusp kernel");
 const noncusp=pts.filter(P=>!cusp.some(C=>key(C)===key(P)));
 ck(noncusp.every(P=>{const j=jmap(P[0],P[1],r);if(j===null||j===0||j===1728%r)return false;const c=trace(j,r);return pow(mod(c.trace*c.trace-4*r,19),9,19)===18&&cycles(c.trace,r).length===1}),"rational noncusp lifts");
 return {r,all,cusps:cusp,rationalNoncuspNoLifts:noncusp.length}
}
function verify18(report){
 const regenerated=run18();
 ck(JSON.stringify(regenerated)===JSON.stringify(report),"report replay");
 const forms=reducedForms(-2432);
 const genusFricke=(148-forms.length)/4;
 ck(Number.isInteger(genusFricke),"genus formula");
 // Trace-zero matrices of determinant 19 fixing a point would
 // require 19*a^2=-1 mod 32, impossible even modulo 8.
 const fixedW19Residues=Array.from({length:32},(_,a)=>a).filter(a=>mod(19*a*a+1,32)===0);
 ck(!fixedW19Residues.length,"w19 fixed point obstruction");
 return {rows:report.rows.map(analyzeTrace),genus:{X0:73,w19:37,w608:genusFricke,frickeDiscriminant:-2432,frickeClassNumber:forms.length,forms,fixedW19Residues},replay:true,tests:"PASS"}
}

const report=JSON.parse(readFileSync(new URL("./theory-stage18-results.json",import.meta.url),"utf8"));
console.log(JSON.stringify(verify18(report),null,2));

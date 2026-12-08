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



function independentCount(A,B,l){let n=1;for(let x=0;x<l;x++)for(let y=0;y<l;y++)if(mod(y*y-x*x*x-A*x-B,l)===0)n++;return n}
function supplement(report){
 const out=[];let oracle=0;
 for(const row of report.rows){
  const w=row.witness;ck(w&&independentCount(w.A,w.B,w.l)===w.points,"independent point count");oracle++;
  const X=row.coordinates.X.map(BigInt),Y=row.coordinates.YCoefficientOfSqrt34.map(BigInt);
  let u=null;
  outer:for(let l=5;l<=20000;l+=4){
   if(l===17||l===19||!prime(l)||l%19!==1||pow(34,(l-1)/2,l)!==1)continue;
   const x=residue(X,l),y=residue(Y,l);if(x===null||y===null)continue;
   for(let s=1;s<l;s++){
    if(s*s%l!==34%l)continue;
    const yy=y*s%l,j=jmap(x,yy,l);
    if(j===null||j===0||j===1728%l)continue;
    const c=trace(j,l);
    // Either +1 or -1 repeated eigenvalue. The selected j model
    // has group order or quadratic twist group order exactly divisible by 19.
    const a=mod(c.trace,19);
    if(a!==2&&a!==17)continue;
    const sign=a===2?1:-1,points=l+1-sign*c.trace;
    if(points%19!==0||points%361===0)continue;
    ck(independentCount(c.A,c.B,l)===c.points,"independent unipotent count");oracle++;
    const cs=cycles(c.trace,l).map(x=>x.length).sort((a,b)=>a-b);
    ck(JSON.stringify(cs)==="[1,19]","unipotent cycle");
    u={l,sqrt34:s,sqrtMinusOne:Array.from({length:l},(_,i)=>i).find(i=>i*i%l===l-1),X:x,Y:yy,j,...c,quadraticTwistSign:sign,signedGroupOrder:points,cycleLengths:cs};break outer;
   }
  }
  out.push({coefficients:row.coefficients,transitivePrime:w.l,unipotent:u,projectiveImage:u?"PGL2(F19)":"NOT_CERTIFIED"})
 }
 return {rows:out,projectiveImageCertificates:out.filter(r=>r.unipotent).length,independentPointCountChecks:oracle,tests:"PASS"}
}

const report=JSON.parse(readFileSync(new URL("./theory-stage16-results.json",import.meta.url),"utf8"));
console.log(JSON.stringify(supplement(report),null,2));

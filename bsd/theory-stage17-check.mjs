import {certificate} from "./bsd.mjs";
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



function finiteBase(l){
 const sq=Array.from({length:l},()=>[]);for(let y=0;y<l;y++)sq[y*y%l].push(y);
 const pts=[null];for(let x=0;x<l;x++)for(const y of sq[mod(x*x%l*x+4*x,l)])pts.push([x,y]);
 const key=P=>P?P.join(","):"O",plus=(P,R)=>{if(!P)return R;if(!R)return P;let [x,y]=P,[u,v]=R;if(x===u&&mod(y+v,l)===0)return null;let t=x===u?mod((3*x*x+4)*inv(2*y,l),l):mod((v-y)*inv(u-x,l),l);let w=mod(t*t-x-u,l);return [w,mod(t*(x-w)-y,l)]};
 const sm=(k,P)=>{let R=null;while(k){if(k&1)R=plus(R,P);P=plus(P,P);k>>=1}return R};
 return {pts,key,plus,sm}
}
function classify(P,l){
 if(!P)return {good:false,reason:"O"};
 const j=jmap(P[0],P[1],l);if(j===null||j===0||j===1728%l)return {good:false,reason:"degenerate",j};
 const c=trace(j,l),disc=mod(c.trace*c.trace-4*l,19);
 if(!disc||pow(disc,9,19)!==18)return {good:false,reason:"not-nonsplit",j,...c};
 const lens=cycles(c.trace,l).map(c=>c.length).sort((a,b)=>a-b);
 return {good:lens.some(n=>n%5===0),j,...c,disc,cycleLengths:lens};
}
function scan(l){
 const s=Array.from({length:l},(_,i)=>i).find(i=>i*i%l===34%l),ii=Array.from({length:l},(_,i)=>i).filter(i=>i*i%l===l-1);
 ck(prime(l)&&s&&ii.length===2&&l!==19,"split prime");
 const {pts,key,plus,sm}=finiteBase(l);
 const [P,R]=[[Q(153,4),Q(867,8)],[Q(289,4),Q(4335,8)]].map(P=>model(P)).map(([X,Y])=>[residue(X,l),mod(residue(Y,l)*s,l)]);
 const good=new Map(pts.map(P=>[key(P),classify(P,l)]));
 const bad=pts.filter(P=>!good.get(key(P)).good);
 const image=new Map(pts.map(P=>{let R=sm(5,P);return [key(R),R]}));
 ck(image.size*5===pts.length,"quotient size");
 const histogram={};let oracles=0;
 const distinct=new Set();
 for(const V of pts){const c=good.get(key(V));const k=c.good?c.cycleLengths.join(","):c.reason||c.cycleLengths.join(",");histogram[k]=(histogram[k]||0)+1;
  if(c.good&&!distinct.has(c.j)){distinct.add(c.j);let ct=1;for(let x=0;x<l;x++)for(let y=0;y<l;y++)if(mod(y*y-x*x*x-c.A*x-c.B,l)===0)ct++;ck(ct===c.points,"independent oracle");oracles++}
 }
 ck(bad.every(V=>!sm(8,V))&&bad.every(V=>image.has(key(V)))&&bad.length===8,"exceptional reductions");
 const rows=ii.map(i=>{
 const cm=P=>P&&[mod(-P[0],l),mod(i*P[1],l)];
 const e=P=>plus(sm(3,P),sm(4,cm(P)));
 const classes=[];
 for(let a=0;a<5;a++)for(let b=0;b<5;b++){
 const T=e(plus(sm(a,P),sm(b,R))),coset=[...image.values()].map(U=>plus(T,U));
 ck(new Set(coset.map(key)).size===image.size,"coset cardinality");
 const z=image.has(key(T)),c=coset.filter(U=>good.get(key(U)).good).length;
 if(!z)ck(c===coset.length,"nonzero coset not entirely certified");
 classes.push({a,b,good:c,size:coset.length,zero:z})
 }
 return {i,classes,nonzeroCertified:classes.filter(c=>!c.zero&&c.good===c.size).length}
 });
 // The active root and a generator of the 5-primary quotient, with explicit coefficients.
 const active=rows.find(r=>r.nonzeroCertified===20),inactive=rows.find(r=>r.nonzeroCertified===0);
 ck(active&&inactive&&inactive.classes.every(c=>c.zero),"CM split");
 const cm=V=>V&&[mod(-V[0],l),mod(active.i*V[1],l)];
 const e=V=>plus(sm(3,V),sm(4,cm(V)));
 // quotient generated by either e(P) or e(Q); calculate actual linear form.
 const A=e(P),B=e(R),U=image.has(key(B))?A:B;
 const log=V=>{const W=V&&[V[0],mod(-V[1],l)];return Array.from({length:5},(_,k)=>k).find(k=>image.has(key(plus(sm(k,U),W))))};
 const form=[log(A),log(B)];ck(form.every(x=>x!==undefined)&&form.some(Boolean),"form");
 for(const c of active.classes)ck(c.zero===(mod(form[0]*c.a+form[1]*c.b,5)===0),"form kernel");
 return {l,s,order:pts.length,imageSize:image.size,bad,histogram,oracles,activeRoot:active.i,inactiveRoot:inactive.i,form,rows,points:pts.map(P=>({P,...good.get(key(P))}))}
}
function run17(certificate){
 const cert=certificate(34,[["153","2","867"],["289","2","4335"]]);
 ck(cert.lower===2&&cert.upper===2,"rank certificate");
 const primes=[29,89,197].map(scan);
 const a=primes[0],b=primes[1],det=mod(a.form[0]*b.form[1]-a.form[1]*b.form[0],5);
 ck(det!==0,"independent reduction forms");
 ck(a.histogram["20"]===32&&b.histogram["20"]===72,"single cycle");
 const coverage=[];
 for(let x=0;x<5;x++)for(let y=0;y<5;y++){if(x===0&&y===0)continue;const witnesses=[a,b].filter(r=>mod(r.form[0]*x+r.form[1]*y,5)!==0).map(r=>r.l);ck(witnesses.length,"coverage");coverage.push({coefficients:[x,y],witnesses})}
 return {rankCertificate:cert,primes,determinantMod5:det,coveredNonzeroCMClasses:coverage.length,coverage,tests:"PASS"}
}

console.log(JSON.stringify(run17(certificate),null,2));

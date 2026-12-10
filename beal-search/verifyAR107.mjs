function ar107(){
const p=980893,xs=[62776,108563,809554],z=232407,z3=618743;const mod=x=>((x%p)+p)%p,m11=x=>((x%11)+11)%11;
const as=(b,msg)=>{if(!b)throw Error(msg)};
function pow(a,n){a=mod(a);let r=1;for(;n;n=Math.floor(n/2),a=mod(a*a))if(n%2)r=mod(r*a);return r}
for(let i=2;i*i<=p;i++)as(p%i!==0,"prime");as(xs.every(x=>pow(x,3)===5)&&xs.every((x,i)=>mod(x*z3)===xs[(i+2)%3]),"cubic roots");as(z!==1&&pow(z,11)===1,"zeta");
const inv=Array(p).fill(0);inv[1]=1;for(let i=2;i<p;i++)inv[i]=mod(-Math.floor(p/i)*inv[p%i]);
const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a};
const plus=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))));
const scale=(a,k)=>trim(a.map(x=>mod(x*k)));const sub=(a,b)=>plus(a,scale(b,-1));
function pm(a,b){if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c)}
function div(a,b){as(b.length,"divzero");let r=a.slice(),q=Array(Math.max(0,a.length-b.length+1)).fill(0),ib=inv[b[b.length-1]];while(r.length>=b.length){let k=r.length-b.length,c=mod(r[r.length-1]*ib);q[k]=c;for(let i=0;i<b.length;i++)r[i+k]=mod(r[i+k]-c*b[i]);trim(r)}return[trim(q),r]}
const ex=(a,b)=>{let [q,r]=div(a,b);as(!r.length,"inexact");return q};const rem=(a,b)=>div(a,b)[1];const monic=a=>scale(a,inv[a[a.length-1]]);
function gcdex(a,b){let u=[1],v=[],s=[],t=[1];while(b.length){let [q,r]=div(a,b);[a,b]=[b,r];[u,s]=[s,sub(u,pm(q,s))];[v,t]=[t,sub(v,pm(q,t))]}let k=inv[a[a.length-1]];return[scale(u,k),scale(v,k),scale(a,k)]}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const zero=[[1],[]];
const es=xs.map(x=>mod(1-4*x+2*mod(x*x))),e=es[0],a=mod(12*inv[e]),c=mod(3*pow(a,10)),f=[mod(-c),...Array(10).fill(0),1];
function add(A,B){if(eq(A,zero))return B;if(eq(B,zero))return A;const [u1,v1]=A,[u2,v2]=B;let [e1,e2,d1]=gcdex(u1,u2);let vs=plus(v1,v2);let [c1,c2,d]=vs.length?gcdex(d1,vs):[[1],[],d1];let u=monic(ex(pm(u1,u2),pm(d,d)));let v=rem(ex(plus(plus(pm(pm(pm(c1,e1),u1),v2),pm(pm(pm(c1,e2),u2),v1)),pm(c2,plus(pm(v1,v2),f))),d),u);while(u.length>6){u=monic(ex(sub(f,pm(v,v)),u));v=rem(scale(v,-1),u)}return[u,v]}
const neg=A=>[A[0],scale(A[1],-1)];
function mul(n,A){let R=zero;while(n){if(n&1n)R=add(R,A);n>>=1n;if(n)A=add(A,A)}return R}
const sig=A=>[monic(A[0].map((x,i)=>mod(x*pow(inv[z],i)))),trim(A[1].map((x,i)=>mod(x*pow(inv[z],i))))];const phi=A=>add(A,neg(sig(A)));
const point=(U,Y)=>{let xx=mod(a*U),yy=mod(mod(3*pow(a,5))*Y);as(mod(yy*yy-pow(xx,11)+c)===0,"point");return [[mod(-xx),1],trim([yy])]};

const N=910127612729241570710471880389n,co=N/(11n**5n);as(co*11n**5n===N&&co%11n!==0n,"N");
const logs=new Map(Array.from({length:11},(_,i)=>[pow(z,i),i]));const theta=mod((2*z3+1)*inv[3]);const aa=mod(3*e*inv[4]);
const logeval=Y=>logs.get(pow(mod((Y-theta)*inv[pow(aa,5)]),(p-1)/11));
const R=point(2,609686),l=10;as(logeval(609686)===l,"reference log");let Rm=mul(co,R);as(eq(mul(11n,Rm),zero),"reference order");
let Bs=[Rm];for(let j=1;j<=5;j++)Bs.push(phi(Bs[j-1]));as(!eq(Bs[4],zero)&&eq(Bs[5],zero),"basis");
const K=Bs[4],Ks=Array.from({length:11},(_,i)=>mul(BigInt(i),K)),B=Bs.slice(0,5).map(A=>mul(10n,A));
function coords(D){let out=[];for(let i=0;i<5;i++){let R=D;for(let j=0;j<4-i;j++)R=phi(R);let k=Ks.findIndex(A=>eq(A,R));as(k>=0,"coordinate");let d=m11(k*l);out.push(d);D=add(D,neg(mul(BigInt(d),B[i])));}as(eq(D,zero),"remainder");return out}
function shift(c,a){let r=c.slice();let bin=1;for(let j=1;j<=4;j++){bin=m11(bin*(a-j+1)*[0,1,6,4,3][j]);for(let i=j;i<5;i++)r[i]=m11(r[i]+(j%2?-1:1)*bin*c[i-j]);}return r}
const root=new Map();for(let u=1;u<p;u++){const w=pow(u,11);if(!root.has(w))root.set(w,u)}
const fs=es.map(ei=>root.get(mod(e*inv[ei])));as(fs.every((v,i)=>pow(v,11)===mod(e*inv[es[i]])),"isomorphisms");
const ts=[],sing=[];for(let t=0;t<p;t++){let H=mod(mod(t*t)*t+5);if(!H){sing.push(t);continue;}if(xs.every((x,i)=>root.has(mod(mod(es[i]*H)*pow(inv[mod(t+x)],3)))))ts.push(t)}ts.push(p);
const exp=[0,2,1],local=new Map(),scount=Array(11).fill(0);
for(let t of ts){let Y=t===p?1:mod((t-xs[0])*inv[mod(t+xs[0])]);let U=root.get(mod(mod(e*inv[4])*mod(1+3*mod(Y*Y))));as(U!==undefined&&logeval(Y)===0,"first");let D=mul(co,point(U,Y));as(eq(phi(phi(phi(phi(D)))),zero),"first vanishes");let c=coords(D);as(c[0]===0,"coordinate first");local.set(t,{U,c});scount[c[1]]++;}
const rows=[],fixed=[];let constant=0;
function base(t){let arr=exp.map(i=>local.get(t===p?p:mod(t*pow(inv[z3],i))));as(arr.every(Boolean),"closure");let us=arr.map((r,i)=>mod(r.U*inv[fs[i]]));let norm=mod(mod(us[0]*us[1])*us[2]);as(pow(norm,11)===1,"norm root");let sh=logs.get(inv[norm]);as(sh!==undefined,"shift");us[2]=mod(us[2]*inv[norm]);let cs=arr.map(r=>r.c.slice());cs[2]=shift(cs[2],sh);as(mod(mod(us[0]*us[1])*us[2])===1,"norm");return{us,cs}}
const known=base(p-2),P=known.cs.map((c,i)=>shift(c,logs.get(inv[known.us[i]])));as(P.every(c=>c[0]===0&&c[1]===2),"known P");
for(let t of ts){let {us,cs}=base(t),S=cs.map(c=>c[1]);if(S.every(v=>v===S[0]))constant++;else continue;
 if(S[0]!==2)continue;
 let count=0;
 for(let a=0;a<11;a++)for(let b=0;b<11;b++){let ex=[a,b,m11(-a-b)],D=cs.map((c,i)=>shift(c,ex[i]).map((v,j)=>m11(v-P[i][j])));as(D.every(c=>c[0]===0&&c[1]===0),"M2 local");
 let v=D.map(c=>c[2]);let k=m11(v[0]*2);if(v[1]!==m11(5*k)||v[2]!==0)continue; // inverse 6=2
 let u=D.map(c=>c[3]),w=D.map(c=>c[4]);let n=m11(2*u[0]+4*u[1]+5*u[2]);let y=[m11(w[0]+w[2]),w[1]];
 rows.push({t,ex,k,u,w,n,y});count++;
 }
 as(count===0||count===11,"third fiber size");fixed.push({t,us,count});
}
const slopes=[];
for(let d=0;d<11;d++){let candidates=rows.filter(r=>r.n===m11(d*r.k));const hist={};for(const r of candidates)hist[r.t]=(hist[r.t]||0)+1;as(Object.values(hist).every(n=>n<=2),"fourth fiber");let best=[0,0],arg=[null,null];
 for(let a=0;a<11;a++)for(let b=0;b<11;b++)for(let c=0;c<11;c++){let n=[0,0];for(const r of candidates){let v=m11(a*r.k+b*r.u[0]+c*r.u[1]);if(v===r.y[0])n[0]++;if(v===r.y[1])n[1]++;}for(let j=0;j<2;j++)if(n[j]>best[j]){best[j]=n[j];arg[j]=[a,b,c]}}
 slopes.push({d,fourth:candidates.length,fifthScalarMax:best,fifthBound:Math.min(...best),arg});
}
const summary={p,regular:ts.length,singular:sing,constant,scount,knownP:P,secondZeroFibers:fixed.length,thirdPassingFibers:fixed.filter(r=>r.count===11).length,thirdBranches:rows.length,fourthCap:Math.max(...slopes.map(r=>r.fourth)),fifthCap:Math.max(...slopes.map(r=>r.fifthBound)),slopes};
return{summary,fixed,rows};
}

const result=ar107();
console.log(JSON.stringify(result.summary,null,2));
if(process.argv[2]){const {writeFileSync}=await import('node:fs');writeFileSync(process.argv[2],JSON.stringify(result,null,2)+'\n');}

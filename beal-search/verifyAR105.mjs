function ar105(){
const p=98473,xs=[47697,69744,79505],z=43855,z3=2993;const mod=x=>((x%p)+p)%p,m11=x=>((x%11)+11)%11;
const as=(b,msg)=>{if(!b)throw Error(msg)};
function pow(a,n){a=mod(a);let r=1;for(;n;n=Math.floor(n/2),a=mod(a*a))if(n%2)r=mod(r*a);return r}
for(let i=2;i*i<=p;i++)as(p%i!==0,"prime");as(xs.every(x=>pow(x,3)===5)&&xs.every((x,i)=>mod(x*z3)===xs[(i+1)%3]),"cubic roots");as(z!==1&&pow(z,11)===1,"zeta");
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
const point=(U,Y)=>{let xx=mod(a*U),yy=mod(3*pow(a,5)*Y);as(mod(yy*yy-pow(xx,11)+c)===0,"point");return [[mod(-xx),1],trim([yy])]};
const N=9214226505370399939558913n,co=N/1331n;as(co*1331n===N&&co%11n!==0n,"N");
const logs=new Map(Array.from({length:11},(_,i)=>[pow(z,i),i]));const theta=mod((2*z3+1)*inv[3]);const aa=mod(3*e*inv[4]);
const logeval=Y=>logs.get(pow(mod((Y-theta)*inv[pow(aa,5)]),(p-1)/11));
const R=point(11,45119),l=4;as(logeval(45119)===l,"reference log");let Rm=mul(co,R);as(eq(mul(1331n,Rm),zero),"reference order");
const K=phi(phi(Rm));as(!eq(K,zero)&&eq(phi(K),zero)&&eq(mul(11n,K),zero),"K");const Ks=Array.from({length:11},(_,i)=>mul(BigInt(i),K));const D1=mul(3n,phi(Rm));as(eq(phi(D1),Ks[3]),"second reference");
const root=new Map();for(let u=1;u<p;u++){const w=pow(u,11);if(!root.has(w))root.set(w,u)}
const fs=es.map(ei=>root.get(mod(e*inv[ei])));as(fs.every((v,i)=>pow(v,11)===mod(e*inv[es[i]])),"isomorphisms");
const ts=[],sing=[];for(let t=0;t<p;t++){let H=mod(mod(t*t)*t+5);if(!H){sing.push(t);continue;}if(xs.every((x,i)=>root.has(mod(mod(es[i]*H)*pow(inv[mod(t+x)],3)))))ts.push(t)}ts.push(p);as(ts.length===806&&sing.length===3&&es.every(e=>root.has(e)),"count");
const local=new Map();
for(let t of ts){let Y=t===p?1:mod((t-xs[0])*inv[mod(t+xs[0])]);let U=root.get(mod(mod(e*inv[4])*mod(1+3*mod(Y*Y))));as(U!==undefined&&logeval(Y)===0,"first");let D=mul(co,point(U,Y));as(eq(phi(phi(D)),zero),"length");let k=Ks.findIndex(v=>eq(v,phi(D)));as(k>=0,"lookup");let S=k*l%11;let E=add(D,neg(mul(BigInt(S),D1)));let j=Ks.findIndex(v=>eq(v,E));as(j>=0,"third lookup");let T=j*l%11;
local.set(t,{U,S,T});
}
const rows=[];const counts=new Map();const m11key=(V)=>[m11(V[0]-V[1]),m11(V[0]+V[1]+V[2])].join(",");
let knownKey=null;let pass=0,cap=0;let constant=0;
for(let t of ts){
 let arr=xs.map((_,i)=>local.get(t===p?p:mod(t*pow(inv[z3],i))));as(arr.every(Boolean),"closure");
 let us=arr.map((r,i)=>mod(r.U*inv[fs[i]]));
 let norm=mod(mod(us[0]*us[1])*us[2]);as(pow(norm,11)===1,"norm root");
 let shift=logs.get(inv[norm]);as(shift!==undefined,"shift");
 us[2]=mod(us[2]*inv[norm]);
 const S=arr.map(r=>r.S),T=arr.map(r=>r.T);T[2]=m11(T[2]-S[2]*shift);
 as(mod(mod(us[0]*us[1])*us[2])===1,"norm");
 for(let i=0;i<3;i++){let Y=t===p?1:mod((t-xs[i])*inv[mod(t+xs[i])]);as(pow(us[i],11)===mod(mod(es[i]*inv[4])*mod(1+3*mod(Y*Y))),"original curve")}
 if(S[0]===S[1]&&S[1]===S[2])constant++;
 const ok=m11(3*S[0]-2*S[1]-S[2])===0;
 if(!ok){rows.push({t,S,T,us,ok:false});continue}
 pass++;
 let sk=S.join(",");let hist=counts.get(sk)||new Map();counts.set(sk,hist);
 const per=new Map();
 for(let i=0;i<11;i++)for(let j=0;j<11;j++){let v=[m11(T[0]-S[0]*i),m11(T[1]-S[1]*j),m11(T[2]+S[2]*(i+j))],key=m11key(v);per.set(key,(per.get(key)||0)+1);hist.set(key,(hist.get(key)||0)+1)}
 cap+=Math.max(...per.values());
 rows.push({t,S,T,us,ok:true,labels:Object.fromEntries(per)});
 if(t===p-2){as(S.every(s=>s===9),"known S");let exps=us.map(v=>logs.get(inv[v]));as(exps.every(Number.isInteger)&&m11(exps.reduce((a,b)=>a+b,0))===0,"P exponents");
 knownKey=m11key(T.map((v,i)=>m11(v-S[i]*exps[i])));}
}
as(knownKey!==null,"known key");
const groups=[];let globalCap=0;
for(const [S,h] of [...counts].sort((a,b)=>a[0].localeCompare(b[0]))){const max=Math.max(...h.values()),fixed=S==="9,9,9"?h.get(knownKey)||0:null;const use=fixed??max;globalCap+=use;groups.push({S,fibers:rows.filter(r=>r.ok&&r.S.join(",")===S).length,labels:h.size,max,fixed,use,bestLabels:[...h].filter(([k,v])=>v===max).map(([k])=>k),counts:Object.fromEntries(h)})}
const summary={p,regular:ts.length,singular:sing,projectivePoints:ts.length*121+33,constant,pass,perFiberCap:cap,knownKey,globalRegularDiskCap:globalCap,globalDiskCap:globalCap+33,groups:groups.map(({counts,...v})=>v),known:rows.filter(r=>[p-2,638,1177,1774,3231,0,p].includes(r.t)).map(({t,S,T,us})=>({t,S,T,us})),rankBound:7,pointBoundAt67:396};
return {summary,rows,groups};
}
const result=ar105();
console.log(JSON.stringify(result.summary,null,2));
if(process.argv[2]){const {writeFileSync}=await import('node:fs');writeFileSync(process.argv[2],JSON.stringify(result,null,2)+'\n');}

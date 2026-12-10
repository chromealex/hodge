import {readFileSync} from 'node:fs';
const w=JSON.parse(readFileSync(new URL('./ar104-witness.json',import.meta.url),'utf8'));
const p=980893,xs=[62776,108563,809554],z=232407,z3=618743,mod=(a,q=p)=>((a%q)+q)%q,m11=x=>mod(x,11);
const as=(b,msg)=>{if(!b)throw Error(msg)};
function pow(a,n,q=p){a=mod(a,q);let r=1;for(;n;n=Math.floor(n/2),a=a*a%q)if(n%2)r=r*a%q;return r}
for(let i=2;i*i<=p;i++)as(p%i!==0,'prime');
as([2,3,11,2477].every(q=>pow(2,(p-1)/q)!==1),'generator');
as(pow(2,(p-1)/11)===z&&z!==1&&pow(z,11)===1,'zeta');
as(xs.every(x=>pow(x,3)===5)&&new Set(xs).size===3,'roots');
const cycle=xs.map(x=>xs.indexOf(x*z3%p));as(cycle.join(',')==='2,0,1','cycle');
const inv=new Int32Array(p);inv[1]=1;for(let i=2;i<p;i++)inv[i]=mod(-Math.floor(p/i)*inv[p%i]);
const eta=new Int8Array(p);eta.fill(-1);eta[0]=0;const sqrt=new Int32Array(p);for(let i=1;i<p;i++){eta[i*i%p]=1;sqrt[i*i%p]=i}
const logs=new Map(Array.from({length:11},(_,i)=>[pow(z,i),i]));const log=a=>{let l=logs.get(pow(a,(p-1)/11));as(l!==undefined,'log');return l};
const es=xs.map(x=>mod(1-4*x+2*mod(x*x)));as(es.every(e=>log(e)===0),'epsilon powers');
const cs0=[205,-246,170,192,408,-6,-618,156,-354,-57,150];
function det(A){let den=1n,sgn=1n;for(let i=0;i<A.length-1;i++){let k=i;while(k<A.length&&A[k][i]===0n)k++;if(k===A.length)return 0n;if(k!==i){[A[k],A[i]]=[A[i],A[k]];sgn=-sgn}let a=A[i][i];for(let j=i+1;j<A.length;j++)for(let l=i+1;l<A.length;l++){let n=A[j][l]*a-A[j][i]*A[i][l];as(n%den===0n,'Bareiss');A[j][l]=n/den}den=a}return sgn*A[A.length-1][A.length-1]}
const N=910127612729241570710471880389n,co=N/(11n**5n);as(co*11n**5n===N&&co%11n!==0n,'order factor');
for(const e of es){let a=mod(12*inv[e]),c=mod(3*pow(a,10)),cs=Array(11).fill(0);cs[0]=1;let t=1;for(let i=0;i<p-1;i++,t=mod(2*t))cs[i%11]+=eta[mod(t-c)];as(cs.join(',')===cs0.join(','),'Jacobi coefficients');as(det(Array.from({length:10},(_,i)=>Array.from({length:10},(_,j)=>BigInt(cs[(i-j+11)%11]-cs[(10-j+11)%11]))))===N,'order')}
const coeff=w.coefficients.map(s=>{let [a,b='1']=s.split('/').map(Number);return mod(a*pow(b,p-2))});
const A0=[2,10,0,-6,-2,-1,0,2,2,0,1,0,-3,0,1],B0=[11,25,-31,-6,8,-6,-13,19,3,-5,0,0,0,0,0];
function ev(row,X,t){let s=0;for(let i=0;i<3;i++)for(let j=0;j<5;j++)s=mod(s+mod(mod(row[i*5+j]*pow(X,i))*pow(t,j)));return s}
let directions=[];
for(let k of [9,8,7,6]){let L=xs.map(X=>{let s=0;for(let j=1;j<=10;j++){let v;if(k%2){let W=X*pow(z,j)%p;v=0;for(let i=29;i>=0;i--)v=mod(v*W+coeff[i]);}else{let t=mod(pow(z,j)+pow(z,11-j));v=ev(A0,X,t)*pow(ev(B0,X,t),p-2)%p}s+=pow(j,10-k,11)*log(v)}return m11(s)});let H=L.map((v,i)=>m11(L[cycle[i]]-L[cycle[cycle[i]]]));let u=0;for(let j=1;j<=10;j++){let a=mod(1-z3*pow(z,j)),b=mod(1-pow(z3,2)*pow(z,j));u+=pow(j,10-k,11)*log(a*pow(b,p-2)%p)}directions.push({k,L,H,abelian:m11(u)})}
as(JSON.stringify(directions.map(d=>[d.H,d.abelian]))===JSON.stringify([[[0,9,2],5],[[6,5,0],0],[[7,1,3],10],[[1,0,10],0]]),'global directions');
const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a};
const plus=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))));
const scale=(a,k)=>trim(a.map(x=>mod(x*k)));const sub=(a,b)=>plus(a,scale(b,-1));
function pm(a,b){if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c)}
function div(a,b){as(b.length,'divzero');let r=a.slice(),q=Array(Math.max(0,a.length-b.length+1)).fill(0),ib=inv[b[b.length-1]];while(r.length>=b.length){let k=r.length-b.length,c=mod(r[r.length-1]*ib);q[k]=c;for(let i=0;i<b.length;i++)r[i+k]=mod(r[i+k]-c*b[i]);trim(r)}return[trim(q),r]}
const ex=(a,b)=>{let [q,r]=div(a,b);as(!r.length,'inexact');return q};const rem=(a,b)=>div(a,b)[1];const monic=a=>scale(a,inv[a[a.length-1]]);
function gcdex(a,b){let u=[1],v=[],s=[],t=[1];while(b.length){let [q,r]=div(a,b);[a,b]=[b,r];[u,s]=[s,sub(u,pm(q,s))];[v,t]=[t,sub(v,pm(q,t))]}let k=inv[a[a.length-1]];return[scale(u,k),scale(v,k),scale(a,k)]}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const zero=[[1],[]];const theta=mod((2*z3+1)*inv[3]);
let out=[];
for(let i=0;i<3;i++){
const X=xs[i],e=es[i],a=mod(12*inv[e]),c=mod(3*pow(a,10)),f=[mod(-c),...Array(10).fill(0),1],aa=mod(3*e*inv[4]);
function add(A,B){if(eq(A,zero))return B;if(eq(B,zero))return A;const [u1,v1]=A,[u2,v2]=B;let [e1,e2,d1]=gcdex(u1,u2);let vs=plus(v1,v2);let [c1,c2,d]=vs.length?gcdex(d1,vs):[[1],[],d1];let u=monic(ex(pm(u1,u2),pm(d,d)));let v=rem(ex(plus(plus(pm(pm(pm(c1,e1),u1),v2),pm(pm(pm(c1,e2),u2),v1)),pm(c2,plus(pm(v1,v2),f))),d),u);while(u.length>6){u=monic(ex(sub(f,pm(v,v)),u));v=rem(scale(v,-1),u)}as(!rem(sub(f,pm(v,v)),u).length,'Mumford');return[u,v]}
const neg=A=>[A[0],scale(A[1],-1)];
function mul(n,A){let R=zero;while(n){if(n&1n)R=add(R,A);n>>=1n;if(n)A=add(A,A)}return R}
const sig=A=>[monic(A[0].map((x,i)=>mod(x*pow(inv[z],i)))),trim(A[1].map((x,i)=>mod(x*pow(inv[z],i))))];const phi=A=>add(A,neg(sig(A)));
const point=(U,Y)=>{let xx=mod(a*U),yy=mod(mod(3*pow(a,5))*Y);as(mod(yy*yy-pow(xx,11)+c)===0,'point');return [[mod(-xx),1],trim([yy])]};
const logeval=Y=>log(mod((Y-theta)*inv[pow(aa,5)]));
let [U,Y,l]=[[2,609686,10],[2,872483,9],[6,874244,4]][i];as(logeval(Y)===l,'ref log');
let R=mul(co,point(U,Y)),Bs=[R];for(let j=1;j<=5;j++)Bs.push(phi(Bs[j-1]));as(!eq(Bs[4],zero)&&eq(Bs[5],zero)&&eq(mul(11n,R),zero),'basis');
const K=Bs[4],Ks=Array.from({length:11},(_,i)=>mul(BigInt(i),K)),B=Bs.slice(0,5).map(A=>mul(BigInt(pow(l,9,11)),A));
function coordinates(D){let arr=[];for(let i=0;i<5;i++){let R=D;for(let j=0;j<4-i;j++)R=phi(R);let k=Ks.findIndex(A=>eq(A,R));as(k>=0,'coordinates');let d=m11(k*l);arr.push(d);D=add(D,neg(mul(BigInt(d),B[i])));}as(eq(D,zero),'remainder');return arr}
const Yp=mod(-(X+2)*inv[mod(X-2)]),P=mul(co,point(1,Yp)),cp=coordinates(P);as(logeval(Yp)===cp[0],'P log');
let shifts=[],Q=P;for(let k=0;k<11;k++){shifts.push(coordinates(add(Q,neg(P))));Q=sig(Q)}
as(eq(Q,P),'sigma period');out.push({X,ref:{U,Y,l},Yp,cp,shifts})
}
as(JSON.stringify(out.map(r=>r.cp))===JSON.stringify([[0,2,6,9,4],[0,2,10,2,8],[0,2,0,9,10]]),'P coords');
let rows=[];for(let a=0;a<11;a++)for(let b=0;b<11;b++){let c=m11(-a-b),ds=[out[0].shifts[a],out[1].shifts[b],out[2].shifts[c]];as(ds.every(d=>d[0]===0&&d[1]===0),'second zero');let third=ds.map(d=>d[2]),allowed=Array.from({length:11},(_,k)=>[6*k%11,5*k%11,0]).some(v=>eq(v,third));as(allowed===(b===m11(-a)&&c===0),'third test');if(!allowed)continue;let fourth=ds.map(d=>d[3]),normal=m11(2*fourth[0]+4*fourth[1]+5*fourth[2]);as(normal===m11(6*a*a+8*a),'fourth quadratic');rows.push({k:a,thirdScalar:m11(7*a),fourth,normal,oldExponent:m11(3*a)})}
as(rows.length===11,'branches');
let max=0;for(let slope=0;slope<11;slope++){let count=rows.filter(r=>r.normal===m11(slope*r.k)).length;as(count<=2,'fourth bound');max=Math.max(max,count)}
as(max===2&&rows.every(r=>m11(6*r.oldExponent)===r.thirdScalar),'coupled');
console.log(JSON.stringify({status:'PASS',p,N:String(N),co:String(co),directions,out,rows,thirdAllowed:11,maxOccupied:2,pairedDiskCap:2},null,2));

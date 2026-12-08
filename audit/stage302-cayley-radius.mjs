// Stages 301–302: normalized binary radius and extended Cayley diagnostics.
function audit(){
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero den');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>plus(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const Z=()=>Array.from({length:5},()=>Array.from({length:5},()=>Q(0))),I=Z();for(let i=0;i<5;i++)I[i][i]=Q(1);
const J=Z();for(let i=0;i<5;i++)J[i][4-i]=Q((-1)**i);
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>plus(v,b[i][j]))),scale=(a,k)=>a.map(r=>r.map(v=>mul(v,k))),tr=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const mm=(a,b)=>a.map((r,i)=>b[0].map((_,j)=>r.reduce((s,v,k)=>plus(s,mul(v,b[k][j])),Q(0))));
const meq=(a,b)=>a.every((r,i)=>r.every((v,j)=>eq(v,b[i][j])));
function solve(A,B){
 const n=A.length,m=B[0].length,T=A.map((r,i)=>r.concat(B[i]));
 for(let i=0;i<n;i++){let p=i;while(p<n&&!T[p][i][0])p++;if(p===n)return null;[T[p],T[i]]=[T[i],T[p]];
  const v=T[i][i];for(let j=i;j<n+m;j++)T[i][j]=div(T[i][j],v);
  for(let k=0;k<n;k++)if(k!==i&&T[k][i][0]){const v=T[k][i];for(let j=i;j<n+m;j++)T[k][j]=sub(T[k][j],mul(v,T[i][j]));}
 }
 return T.map(r=>r.slice(n));
}
const inverse=a=>solve(a,I),msub=(a,b)=>add(a,scale(b,Q(-1)));
const lcm=(a,b)=>a/gcd(a,b)*b,denom=a=>a.flat().reduce((s,v)=>lcm(s,v[1]),1n);
function vp(a){if(!a)throw Error('zero valuation');let v=0;while(a%2n===0n){a/=2n;v++}return v}
function det(A){if(!A.length)return Q(1);return A[0].reduce((s,v,j)=>plus(s,mul(mul(Q((-1)**j),v),det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))))),Q(0))}
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const M0=Z(),M1=Z();for(let i=0;i<4;i++){M0[i][i]=Q(-i-1);M0[i][i+1]=Q(1);M1[i][i]=Q(i+1);M1[i][i+1]=Q(-1)}M0[4]=[1,-31,90,-65,10].map(v=>Q(v));M1[4][4]=Q(5);
const R=add(M0,M1),A=add(scale(R,Q(125)),scale(M1,Q(-98)));
const max=18,N=[I],facts=[1n],C=[I],ds=[1n],G=[I];let prev=Z(),cur=I;
function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
for(let n=0;n<max;n++){
 const next=add(mm(add(A,scale(I,Q(-426n*BigInt(n)))),cur),scale(mm(add(scale(M1,Q(98)),scale(I,Q(588n*BigInt(n-1)))),prev),Q(162n*BigInt(n))));
 prev=cur;cur=next;N.push(cur);facts.push(facts[n]*BigInt(n+1));
 const m=n+1;let K=Z();for(let j=1;j<=m;j++)K=add(K,scale(N[j],Q(choose(m-1,j-1)*213n**BigInt(m-j)*(facts[m]/facts[j]))));
 C.push(scale(K,Q((-713n)**BigInt(m))));ds.push(279375n**BigInt(m)*facts[m]);G.push(scale(C[m],Q(1,ds[m])));
}
const S=[I];for(let n=1;n<G.length;n++)S.push(add(S[n-1],G[n]));
const sn=2662n**5n,sd=3375n**5n;
function determinantTest(X){
 const D=denom(X),num=X.map(r=>r.map(([a,b])=>a*(D/b)));
 const d=det(num.map(r=>r.map(v=>Q(v))))[0],d5=D**5n;
 const max=num.flat().reduce((s,v)=>abs(v)>s?abs(v):s,0n),L=1n+(max+D-1n)/D;
 const gap=abs(d*d*sd-sn*d5*d5);return gap>600n*L**4n*(abs(d)+d5)*sd*D**4n;
}
// H/g and B(c): evaluate their explicit rational formulas.
function gramB(c){
 const s=sub(Q(1),c),s2=mul(s,s),s3=mul(s2,s),s4=mul(s3,s);
 const c2=mul(c,c),c3=mul(c,c2);
 const K=J.map(r=>r.slice());
 function put(i,j,v){K[i][j]=K[j][i]=v}
 put(1,4,div(Q(-9),s));put(2,3,div(Q(3),s));
 put(2,4,div(plus(mul(Q(20),c),Q(7)),s2));
 put(3,3,div(sub(Q(14),mul(Q(5),c)),s2));
 put(3,4,div(plus(plus(mul(Q(-10),c2),mul(Q(35),c)),Q(56)),s3));
 put(4,4,div(plus(plus(plus(c3,mul(Q(217),c2)),mul(Q(238),c)),Q(273)),s4));
 let B=I.map(r=>r.slice());
 function row(i,j,k){B[i]=B[i].map((v,h)=>plus(v,mul(k,B[j][h])))}
 row(4,0,div(neg(K[4][4]),Q(2)));
 for(let i=1;i<=3;i++)row(i,0,neg(K[i][4]));
 row(3,1,div(K[3][3],Q(2)));row(2,1,K[2][3]);
 ck(meq(mm(mm(B,K),tr(B)),J),'split Gram');
 return {B,H:scale(K,div(Q(1),s)),K};
}
const c0=Q(27,125),c1=Q(8,1331),b0=gramB(c0),b1=gramB(c1);
ck(eq(div(det(b1.H),det(b0.H)),Q(sn,sd)),'Gram determinant ratio');
for(let j=-10;j<=10;j++)if(j!==7)gramB(Q(j,7));
// Formal power-series machinery for the structure-preserving approximation.
const len=max+1;
const sconst=x=>Array.from({length:len},(_,i)=>i?Q(0):x);
const sadd=(a,b)=>a.map((v,i)=>plus(v,b[i])),sscale=(a,k)=>a.map(v=>mul(v,k));
const smul=(a,b)=>a.map((_,n)=>a.slice(0,n+1).reduce((s,v,j)=>plus(s,mul(v,b[n-j])),Q(0)));
function sinv(a){let b=sconst(div(Q(1),a[0]));for(let n=1;n<len;n++)b[n]=div(neg(a.slice(1,n+1).reduce((s,v,j)=>plus(s,mul(v,b[n-j-1])),Q(0))),a[0]);return b}
function spow(a,n){let r=sconst(Q(1));for(let j=0;j<n;j++)r=smul(r,a);return r}
const w=sconst(Q(0));w[1]=Q(1);
const v0=Q(-139748,93125),lam=Q(71,196),u=smul(sscale(w,v0),sinv(sadd(sconst(Q(1)),sscale(w,neg(mul(lam,v0))))));
const c=sscale(sadd(sconst(Q(1)),u),c0),s=sadd(sconst(Q(1)),sscale(c,Q(-1))),si=sinv(s),s0=sub(Q(1),c0);
const k14=sscale(si,Q(-9)),k23=sscale(si,Q(3));
const k24=smul(sadd(sscale(c,Q(20)),sconst(Q(7))),spow(si,2));
const k33=smul(sadd(sconst(Q(14)),sscale(c,Q(-5))),spow(si,2));
const k34=smul(sadd(sadd(sscale(spow(c,2),Q(-10)),sscale(c,Q(35))),sconst(Q(56))),spow(si,3));
const k44=smul(sadd(sadd(sadd(spow(c,3),sscale(spow(c,2),Q(217))),sscale(c,Q(238))),sconst(Q(273))),spow(si,4));
const B=I.map(r=>r.map(sconst));
function srow(i,j,k){B[i]=B[i].map((v,h)=>sadd(v,smul(k,B[j][h])))}
srow(4,0,sscale(k44,Q(-1,2)));srow(1,0,sscale(k14,Q(-1)));srow(2,0,sscale(k24,Q(-1)));srow(3,0,sscale(k34,Q(-1)));srow(3,1,sscale(k33,Q(1,2)));srow(2,1,k23);
const Bs=Array.from({length:len},(_,n)=>B.map(r=>r.map(v=>v[n])));
ck(meq(Bs[0],b0.B),'constant gauge');
const ratio=sscale(s,div(Q(1),s0)),root=sconst(Q(1));
for(let n=1;n<len;n++){let r=Q(0);for(let j=1;j<n;j++)r=plus(r,mul(root[j],root[n-j]));root[n]=div(sub(ratio[n],r),Q(2))}
ck(smul(root,root).every((v,i)=>eq(v,ratio[i])),'scalar root series');

// The scalar ratio is (1+q*w)/(1+t*w), q=713/745, t=50623/93125.
const q=Q(713,745),tau=Q(50623,93125);
ck(smul(ratio,sadd(sconst(Q(1)),sscale(w,tau))).every((v,i)=>eq(v,sadd(sconst(Q(1)),sscale(w,q))[i])),'exact scalar ratio');
ck(vp(sub(q,tau)[0])===1&&vp(sub(q,tau)[1])===0,'scalar residue parity');
function parity(a){ck(vp(a[1])===0,'binary integral');return Number((a[0]%2n+2n)%2n)}
const projective=[];
for(let n=0;n<len;n++){
 const f=Q(facts[n]),rr=mul(root[n],f);
 ck(parity(rr)===1,'scalar factorial coefficient odd');
 let H=Z();
 for(let j=0;j<=n;j++)H=add(H,scale(G[j],root[n-j]));
 const V=scale(H,f);
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){
  const want=n?add(I,R)[i][j]:I[i][j];
  ck(parity(V[i][j])===parity(want),'projective factorial coefficient parity');
 }
 projective.push(V);
}
const b0inv=inverse(b0.B);
const O=Array.from({length:len},(_,n)=>{let a=Z();for(let j=0;j<=n;j++)for(let h=0;h<=n-j;h++)a=add(a,scale(mm(mm(Bs[j],G[h]),b0inv),root[n-j-h]));return a});
ck(meq(O[0],I),'normalized orthogonal germ');
for(let n=0;n<len;n++){let z=Z();for(let j=0;j<=n;j++)z=add(z,mm(mm(O[j],J),tr(O[n-j])));ck(meq(z,n?Z():J),'formal orthogonal coefficients')}
const K=[Z()]; // K(O+I)=O-I
for(let n=1;n<len;n++){let a=O[n];for(let j=1;j<n;j++)a=msub(a,mm(K[j],O[n-j]));K.push(scale(a,Q(1,2)));ck(meq(add(mm(K[n],J),mm(J,tr(K[n]))),Z()),'Cayley skew coefficients')}
const cayley=[];let W=Z();
for(let n=1;n<=max;n++){
 W=add(W,K[n]);const inv=inverse(msub(I,W));if(!inv){cayley.push({n,defined:false});continue}
 const U=mm(inv,add(I,W));ck(meq(mm(mm(U,J),tr(U)),J),'exact Cayley orthogonality');ck(eq(det(U),Q(1)),'Cayley determinant');
 const P=mm(mm(inverse(b1.B),U),b0.B);
 ck(meq(mm(mm(P,b0.H),tr(P)),scale(b1.H,div(sub(Q(1),c1),s0))),'exact projective polarization');
 const D=denom(P);ck(vp(D)===5,'finite observed binary denominator');cayley.push({n,defined:true,digits:String(D).length,binary:vp(D),cayleyCoefficientBinary:vp(denom(K[n])),partialSumBinary:vp(denom(W)),orthogonalBinary:vp(denom(U))});
}
return {status:'PASS',checks,order:max,cayley};
}


console.log(JSON.stringify(audit(),null,2));

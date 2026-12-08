// Stages 297–298: exact right matrix Pade and determinant residual certificate.
function audit(){
const Z=()=>Array.from({length:5},()=>Array(5).fill(0n));
const I=Z();for(let i=0;i<5;i++)I[i][i]=1n;
const M0=Z(),M1=Z();for(let i=0;i<4;i++){M0[i][i]=-BigInt(i+1);M0[i][i+1]=1n;M1[i][i]=BigInt(i+1);M1[i][i+1]=-1n}
M0[4]=[1n,-31n,90n,-65n,10n];M1[4][4]=5n;
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const scale=(a,k)=>a.map(r=>r.map(v=>v*k));
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>s+v*b[i][j],0n)));
const eq=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function vp(n){if(!n)throw Error('zero valuation');let v=0;while(n%2n===0n){n/=2n;v++}return v}
function det(A){if(!A.length)return 1n;return A[0].reduce((s,v,j)=>s+BigInt((-1)**j)*v*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
const adj=A=>A.map((r,i)=>r.map((_,j)=>BigInt((-1)**(i+j))*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
function reduce(A,d){let g=A.flat().reduce(gcd,d);if(d<0n)g=-g;return [A.map(r=>r.map(v=>v/g)),d/g]}
function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const R=add(M0,M1),A=add(scale(R,125n),scale(M1,-98n)),maxOrder=30;
ck(tr(M0)===0n&&tr(M1)===15n,'trace connection');
ck(98n*1331n*3375n===1323n*125n*2662n,'determinant ratio');
const sn=2662n**5n,sd=3375n**5n;
ck(vp(sn)===5&&vp(sd)===0,'determinant nonsquare');
let prev=Z(),cur=I,N=[I],facts=[1n],C=[I],ds=[1n];
for(let n=0;n<=maxOrder;n++){
 const next=add(mul(add(A,scale(I,-426n*BigInt(n))),cur),scale(mul(add(scale(M1,98n),scale(I,588n*BigInt(n-1))),prev),162n*BigInt(n)));
 prev=cur;cur=next;N.push(cur);facts.push(facts[n]*BigInt(n+1));
 const m=n+1;let K=Z();
 for(let j=1;j<=m;j++)K=add(K,scale(N[j],choose(m-1,j-1)*213n**BigInt(m-j)*(facts[m]/facts[j])));
 ck(K.every((row,i)=>row.every((v,j)=>(v-R[i][j])%2n===0n)),'Mobius parity');
 C.push(scale(K,(-713n)**BigInt(m)));ds.push(279375n**BigInt(m)*facts[m]);
}
let S=I,results=[],bad=0,even=0,odd=0;
for(let n=1;n<=maxOrder;n++){
 const D=ds[n],dprev=ds[n-1],l=ds[n+1]/D,cn=C[n],cn1=C[n+1];
 const dc=det(cn),ac=adj(cn);ck(dc!==0n,'normal [n/1]');
 ck(eq(mul(cn,ac),scale(I,dc)),'coefficient adjugate');
 const Bnum=mul(ac,cn1),Bden=l*dc;
 ck(eq(scale(cn1,Bden),scale(mul(cn,Bnum),l)),'right denominator coefficient matching');
 const H=add(scale(cn,l),scale(cn1,-1n)),dh=det(H),ah=adj(H);ck(dh!==0n,'endpoint invertible');
 ck(eq(mul(H,ah),scale(I,dh)),'endpoint adjugate');
 // P(1)=(S_n-S_(n-1) B); R=P(1)(I-B)^(-1).
 // The alternative exact formula R=S_(n-1)+A_n(A_n-A_(n+1))^(-1)A_n.
 const num=add(scale(S,dh*D/dprev),scale(mul(mul(cn,ah),cn),l));
 const [X,d]=reduce(num,D*dh);
 const Sn=add(scale(S,D/dprev),cn);
 const pnum=add(scale(Sn,Bden),scale(mul(S,Bnum),-D/dprev));
 const qnum=add(scale(I,Bden),scale(Bnum,-1n));
 ck(eq(scale(mul(X,qnum),D),scale(pnum,d)),'independent endpoint P=R Q');
 const [tNum,tDen]=reduce(Sn,D);
 const e=vp(d),t=vp(tDen);ck(e===vp(facts[n])+(n%2===0?2:1),'finite valuation pattern');
 if(n%2===0){ck(e===t+2,'even diagnostic');even++}
 else {ck(e>=t+1,'odd diagnostic');odd++}
 const detX=det(X),d5=d**5n;
 const gap=abs(detX*detX*sd-sn*d5*d5);ck(gap!==0n,'nonzero determinant residual');
 const max=X.flat().reduce((s,v)=>abs(v)>s?abs(v):s,0n);
 const L=1n+(max+d-1n)/d;
 const threshold=600n*L**4n*(abs(detX)+d5)*sd*d**4n;
 if(gap>threshold)bad++;
 if([1,2,5,10,20,30].includes(n))results.push({order:n,binaryPade:e,binaryTaylor:t,denominatorDigits:String(d).length,taylorDenominatorDigits:String(tDen).length,certifiedResidualAboveOne:gap>threshold});
 S=Sn;
}
ck(bad===maxOrder,'determinant test rules out every tested order');
return {status:'PASS',checks,maxOrder,normalOrders:maxOrder,endpointInvertible:maxOrder,evenOrders:even,oddOrders:odd,certifiedResidualsAboveOne:bad,results};
}
console.log(JSON.stringify(audit(),null,2));

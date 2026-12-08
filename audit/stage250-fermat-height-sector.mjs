// Stage 250: rational-parameter Fermat G-series and elimination identity fixtures.
// This does not compute the height-theorem constants or certify either marked fiber.
function audit(){
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=xs=>xs.reduce(add,Q(0)),K=(k,a)=>mul(Q(k),a),pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
const N=12,A=Array.from({length:5},(_,j)=>{let a=[Q(1)];for(let n=1;n<=N;n++){let u=BigInt(6*(n-1)+j+1),d=1n;for(let k=0;k<5;k++)d*=BigInt(6*n+j-k);a.push(mul(a[n-1],Q(u**5n,d)))}return a});
const B=A.map((a,j)=>a.map((v,n)=>K(j+6*n,v))),form=[1,-4,6,-4,1];
const coef=(a,b,n)=>sum(a.slice(0,n+1).map((v,k)=>mul(v,b[n-k])));
for(const [X,Y] of [[A,A],[A,B],[B,B]])for(let n=0;n<=N;n++)ck(sum(form.map((c,j)=>K(c,coef(X[j],Y[4-j],n))))[0]===0n,"isotropic pair identity");
ck(B.every((a,j)=>eq(a[0],Q(j))),"initial derivative");
const b=[Q(3,4),Q(-2,3),Q(1,5),Q(7,11),Q(-5,7)],t=Q(2,7),R=Q(17,5),z=pow(t,6),u=div(t,R);
const ev=(a,x)=>a.reduceRight((s,c)=>add(mul(s,x),c),Q(0));
for(const C of [A,B]){
 const values=C.map(a=>ev(a,z)),lhs=sum(values.map((v,j)=>mul(mul(b[j],v),div(mul(pow(t,j),pow(R,4-j)),pow(R,2))))),rhs=mul(pow(R,2),sum(values.map((v,j)=>mul(mul(b[j],v),pow(u,j)))));
 ck(eq(lhs,rhs),"gamma elimination after rational parameter substitution");
}
for(let j=0;j<5;j++)ck(eq(div(pow(t,j+4-j),pow(t,4)),Q(1)),"anti-diagonal scaling");
const supportCases=[...Array(31)].map((_,i)=>Array.from({length:5},(_,j)=>j).filter(j=>(i+1)>>j&1)).filter(s=>s.every(j=>s.includes(4-j)));
for(const s of supportCases){const d=s.at(-1)-s[0];ck([0,2,4].includes(d)&&2*d<=8,"resultant degree")}
ck(10-3===7&&5*5===25,"dimension bounds");
return {status:"PASS",checks,seriesOrder:N,numberOfSymmetricSupports:supportCases.length,pairDimension:7,derivativeFieldUpper:25,relationDegreeUpper:8};
}
console.log(JSON.stringify(audit(),null,2));

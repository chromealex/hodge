// Stage 252: rational Gram and coefficient arithmetic for Fermat G-functions.
// Finite checks do not certify specialized Hodge classes or height-theorem constants.
function audit(){
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),eq=(a,b)=>sub(a,b)[0]===0n;
const N=16,sum=xs=>xs.reduce(add,Q(0)),K=(k,a)=>mul(Q(k),a),zero=()=>Array.from({length:N+1},()=>Q(0)),series=(a,b)=>a.map((v,i)=>add(v,b[i])),sc=(a,c)=>a.map(v=>mul(v,c)),ss=(a,b)=>series(a,sc(b,Q(-1))),sm=(a,b)=>a.map((_,n)=>sum(a.slice(0,n+1).map((v,k)=>mul(v,b[n-k])))),D=a=>a.map((v,n)=>K(6*n,v)),D4=a=>series(D(a),sc(a,Q(4)));
const A=Array.from({length:5},(_,j)=>{const a=[Q(1)];for(let n=1;n<=N;n++){let u=BigInt(6*(n-1)+j+1),d=1n;for(let k=0;k<5;k++)d*=BigInt(6*n+j-k);a.push(mul(a[n-1],Q(u**5n,d)))}return a});
const J=[1,-4,6,-4,1],F=Array.from({length:5},(_,i)=>A.map((a,j)=>a.map((v,n)=>K(BigInt(j+6*n)**BigInt(i),v))));
const H=Array.from({length:5},()=>Array.from({length:5},zero)),put=(i,j,a)=>{H[i][j]=H[j][i]=a};
const c=[[0,1],[-24,5],[50,10],[-35,10],[10,5]].map(([a,b])=>[Q(a),...Array.from({length:N},()=>Q(a+b))]);
const g=Array.from({length:N+1},()=>Q(24));put(0,4,g);put(1,3,sc(g,Q(-1)));put(2,2,g);
put(2,3,sc(sm(c[4],g),Q(1,5)));put(1,4,sc(H[2][3],Q(-3)));
put(2,4,series(ss(D4(H[1][4]),sm(c[4],H[1][4])),sm(c[3],g)));
put(3,3,ss(D4(H[2][3]),H[2][4]));put(3,4,sc(D4(H[3][3]),Q(1,2)));
put(4,4,c.reduce((a,b,k)=>ss(a,sm(b,H[3][k])),D4(H[3][4])));
for(let i=0;i<5;i++)for(let j=i;j<5;j++){
 const actual=J.reduce((s,c,k)=>series(s,sc(sm(F[i][k],F[j][4-k]),Q(c))),zero());
 ck(actual.every((v,n)=>eq(v,H[i][j][n])),"Gram series "+i+","+j);
}
for(let j=0;j<5;j++)for(let n=0;n<=N;n++){
 const lhs=K(BigInt(j+6*n)**5n,A[j][n]);const rhs=sum(c.map((a,k)=>sm(a,F[k][j])[n]));ck(eq(lhs,rhs),"companion recurrence")
}
const vp=(n,p)=>{let v=0;while(n&&n%p===0n){n/=p;v++}return v},vfact=(n,p)=>{let v=0;while(n){n/=p;v+=Number(n)}return v};
for(let j=0;j<5;j++)for(let n=0;n<=N;n++){
 let prod=1n;for(let r=0;r<n;r++)prod*=BigInt(6*r+j+1);
 let fact=1n;for(let k=j+1;k<=6*n+j;k++)fact*=BigInt(k);
 ck(eq(A[j][n],Q(prod**6n,fact)),"factorial form");
 for(const p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n]){
 const val=vp(A[j][n][0],p)-vp(A[j][n][1],p);
 ck(val===6*vp(prod,p)-vfact(BigInt(6*n+j),p)+vfact(BigInt(j),p),"valuation");
 if(p>=5n){let e=0,P=p;while(P<=BigInt(6*n+4)){e++;P*=p}ck(val>=-5*e&&val<=6*e,"good prime bounds");}
 if(j===0&&p<=3n)ck(val===-vfact(BigInt(6*n),p),"exact bad prime radius");
 }
}
const det0=Array.from({length:5},(_,i)=>Array.from({length:5-i-1},(_,k)=>BigInt(k+1))).flat().reduce((a,b)=>a*b,1n);
ck(det0===288n,"Vandermonde initial determinant");
return {status:"PASS",checks,seriesOrder:N,gramEntries:15,muPrime:10,commonRadii:{p2:"2^-6",p3:"3^-3",pGE5:"1"},initialDet:String(det0)};
}
console.log(JSON.stringify(audit(),null,2));

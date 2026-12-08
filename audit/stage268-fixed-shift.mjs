// Stages 267–268: exact finite shift recurrence including the boundary term.
function run(){
let checks=0;const ck=b=>{if(!b)throw Error('shift recurrence');checks++};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('denominator');if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const pow=(a,n)=>{if(n<0)return pow(div(Q(1),a),-n);let r=Q(1);while(n--)r=mul(r,a);return r};
const sum=xs=>xs.reduce(add,Q(0)),P=k=>[1,2,3,4,5].reduce((r,l)=>mul(r,Q(6*k+l,6)),Q(1));
const poly=roots=>roots.reduce((a,r)=>{const b=Array.from({length:a.length+1},()=>Q(0));for(let j=0;j<a.length;j++){b[j]=sub(b[j],mul(a[j],r));b[j+1]=add(b[j+1],a[j])}return b},[Q(1)]);
const N=12,a=[Q(1)];for(let k=0;k<N;k++)a.push(div(mul(a[k],P(k)),Q(BigInt(k+1)**5n)));
for(const x of [Q(8,1331),Q(27,125)]){
 const cache=new Map(),I=(n,s)=>{let key=n+','+s;if(!cache.has(key))cache.set(key,sum(a.map((v,k)=>mul(mul(v,pow(x,k+n)),pow(Q(k+n),-s)))));return cache.get(key)};
 for(let n=1;n<=8;n++){
 const A=poly(Array(5).fill(Q(n))),B=poly([1,2,3,4,5].map(l=>Q(6*(n+1)-l,6)));
 ck(B[0][0]!==0n);
 for(let s=1;s<=10;s++){
 const lhs=sum(A.map((v,j)=>mul(v,I(n,s-j)))),rhs=sum(B.map((v,j)=>mul(v,I(n+1,s-j))));
 const tail=mul(mul(a[N],P(N)),mul(pow(x,N+n+1),pow(Q(N+n+1),-s)));
 ck(eq(sub(lhs,rhs),neg(tail)));
 const recovered=div(sub(add(lhs,tail),sum(B.slice(1).map((v,j)=>mul(v,I(n+1,s-j-1))))),B[0]);
 ck(eq(recovered,I(n+1,s)));
 }
 }
}
return {status:'PASS',checks,truncationOrder:N,points:2}
}
console.log(JSON.stringify(run(),null,2));

// Stage 248: exact puncture, valuation and incidence-dimension bookkeeping.
// This does not certify the analytic height theorem or any individual Hodge-generic point.
function audit(){
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b===0n)throw Error("den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c));
const cmp=(a,b)=>{const n=sub(a,b)[0];return n<0n?-1:n>0n?1:0};
const pval=(a,p)=>{let k=0;while(a&&a%p===0n){a/=p;k++}return k};
let targets=[];
for(const [a,b] of [[1331,8],[125,27]]){
 const z=Q(a,b),x=Q(b,a),S=[Q(0),div(Q(-1),z),div(Q(1),sub(Q(1),z))];
 ck(S.every(s=>cmp(s,Q(-1))>0&&cmp(s,Q(0))<=0),"singular set diameter");
 for(let N of [6,12,30]){const shifts=[];for(let j=0;j<N;j++)for(const p of S)shifts.push(sub(p,Q(j)));
 ck(new Set(shifts.map(x=>x.join("/"))).size===3*N,"shift disjointness");}
 const p=b===8?2n:3n;ck(pval(x[0],p)-pval(x[1],p)===3,"bad-prime argument valuation");
 ck(cmp(x,Q(1))<0,"archimedean disk");
 targets.push({z:z.join("/"),x:x.join("/"),punctures:S.map(s=>s.join("/")),badPrime:String(p),argumentValuation:3,requiredValuationStrictlyGreaterThan:6});
}
const n=5,N=6,dim=n*(n-1)/2,codim=2,inc=dim+N*(dim-codim);
ck(dim===10&&N*dim-inc===2,"incidence dimension");
ck(2*N>dim&&2*(N-1)===dim,"minimum block size by this dimension estimate");
const equations=(N+1)*n*(n+1)/2+codim*N;
ck(equations===117,"degree bound equation count");
const gram=[[0,0,1,0,0],[0,0,0,1,0],[1,0,0,0,0],[0,1,0,0,0],[0,0,0,0,1]];
const F=[0,1,4];const restriction=F.map(i=>F.map(j=>gram[i][j]));
ck(JSON.stringify(restriction)==="[[0,0,0],[0,0,0],[0,0,1]]","rank-one restriction model");
for(let k=6;k<=30;k++)ck(10+8*k<10*k,"positive codimension");
return {status:"PASS",checks,targets,dim,incidenceDimensionBound:inc,productDimension:dim*N,degreeBound:(2n**BigInt(equations)).toString()};
}
console.log(JSON.stringify(audit(),null,2));

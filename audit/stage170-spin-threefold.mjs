// Stage 170: exact Weierstrass, Cartan and Betti-number checks.
// This does not certify GHC or the arithmetic comparison with the Dwork block.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>add(a,neg(b))[0]===0n;
const zero=()=>Q(0),trim=a=>{a=a.slice();while(a.length&&!a.at(-1)[0])a.pop();return a};
const pa=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]||zero(),b[i]||zero())));
const ps=(a,n)=>a.map(v=>mul(v,Q(n))),pm=(a,b)=>{let r=Array.from({length:a.length+b.length-1},zero);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=add(r[i+j],mul(a[i],b[j]));return trim(r)};
const pow=(a,n)=>{let r=[Q(1)];while(n--)r=pm(r,a);return r};
const same=(a,b)=>trim(a).length===trim(b).length&&trim(a).every((v,i)=>eq(v,b[i]));
const v0=p=>p.findIndex(v=>v[0]!==0n),v1=p=>{let r=p.slice(),v=0;while(r.length&&eq(r.reduce(add,zero()),Q(0))){let d=Array.from({length:r.length-1},zero);d[d.length-1]=r.at(-1);for(let j=d.length-2;j>=0;j--)d[j]=add(r[j+1],d[j+1]);r=trim(d);v++}return v};
let checks=0;
function invariants(a2,a4,a6){
 const b2=ps(a2,4),b4=ps(a4,2),b6=ps(a6,4),b8=pa(ps(pm(a2,a6),4),ps(pow(a4,2),-1));
 const c4=pa(pow(b2,2),ps(b4,-24)),c6=pa(pa(ps(pow(b2,3),-1),ps(pm(b2,b4),36)),ps(b6,-216));
 const delta=pa(pa(ps(pm(pow(b2,2),b8),-1),ps(pow(b4,3),-8)),pa(ps(pow(b6,2),-27),ps(pm(pm(b2,b4),b6),9)));
 ck(same(ps(delta,1728),pa(pow(c4,3),ps(pow(c6,2),-1))),"Weierstrass identity");checks++;
 return {c4,c6,delta};
}
const E1=invariants([], [Q(-3)], [Q(2),Q(-4)]);
const E2=invariants([Q(1,4)],[Q(0),Q(1,54)],[Q(0),Q(0),Q(1,2916)]);
const surfaces=[];
for(const [i,E,expected] of [[1,E1,[[0,0,1],[0,0,1],[4,5,10]]],[2,E2,[[0,0,3],[0,0,1],[3,4,8]]]]){
 const got=[[v0(E.c4),v0(E.c6),v0(E.delta)],[v1(E.c4),v1(E.c6),v1(E.delta)],[5-E.c4.length,7-E.c6.length,13-E.delta.length]];
 for(let j=0;j<3;j++)for(let k=0;k<3;k++){ck(got[j][k]===expected[j][k],"local valuation");checks++}
 ck(got.reduce((s,v)=>s+v[2],0)===12,"discriminant degree");checks++;
 surfaces.push({surface:i,valuations:got,mwRank:0});
}
function cartan(arms){let n=1+arms.reduce((a,b)=>a+b,0);let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?2:0)));let p=1;for(const arm of arms){let prev=0;for(let i=0;i<arm;i++){A[prev][p]=A[p][prev]=Q(-1);prev=p++}}return A}
function determinant(A){let D=Q(1);A=A.map(r=>r.slice());for(let i=0;i<A.length;i++){ck(A[i][i][0]>0n,"positive pivot");let d=A[i][i];D=mul(D,d);for(let j=i+1;j<A.length;j++){let v=div(A[j][i],d);for(let k=i+1;k<A.length;k++)A[j][k]=add(A[j][k],neg(mul(v,A[i][k])));A[j][i]=zero()}}return D}
const E8=determinant(cartan([1,2,4])),E6=determinant(cartan([1,2,2]));ck(eq(E8,Q(1))&&eq(E6,Q(3)),"Cartan determinants");checks+=2;
const fibers=[{v:"0",left:1,right:1,nodes:1,euler:4},{v:"infty",left:1,right:3,nodes:3,euler:12},{v:"1",left:9,right:1,nodes:0,euler:0},{v:"r",left:1,right:7,nodes:0,euler:0}];
const m=fibers.map(f=>f.left*f.right+f.nodes);
const b2=3+m.reduce((s,a)=>s+a-1,0),e=fibers.reduce((s,a)=>s+a.euler,0),b3=2+2*b2-e,K=2*(8+6);
ck(b2===23&&e===16&&b3===32&&K===28&&b3-K===4,"Betti and boundary ranks");checks+=5;
return {status:"PASS",checks,surfaces,fiberComponents:m,euler:e,betti:[1,0,b2,b3,b2,0,1],cartanDeterminants:["1","3"],boundaryRank:K,remainingRank:b3-K,hodge:{h11:b2,h21:b3/2-1,h30:1}};
}
console.log(JSON.stringify(audit(),null,2));

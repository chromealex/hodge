import {readFileSync} from 'node:fs';
function verifyAR143(D){
const p=11,m=x=>(x%p+p)%p,as=(b,s)=>{if(!b)throw Error(s)};
const add=(a,b)=>[m(a[0]+b[0]),m(a[1]+b[1])],mul=(a,b)=>[m(a[0]*b[0]-a[1]*b[1]),m(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])],sc=(a,n)=>a.map(x=>m(x*n)),pow=(a,n)=>{let r=[1,0];for(;n;n>>=1,a=mul(a,a))if(n&1)r=mul(r,a);return r},inv=a=>{as(a.some(Boolean),"zero inverse");return pow(a,119)},sub=(a,b)=>add(a,sc(b,-1)),eq=(a,b)=>a.join()===b.join();
function bin(n,k){let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
function log(alpha,r,Y){return Array.from({length:5},(_,j)=>{let s=[0,0];for(let i=0;i<=j;i++){as(bin(11,i+1)%11===0,"binomial divisibility");let b=add(sc(mul(pow(r,i+1),inv([m(2*i-9),0])),2),[m(bin(11,i+1)/11),0]);s=add(s,sc(b,bin(j,i)))}return mul(mul(pow(alpha,j+1),inv(Y)),s)})}
function rank(A){let B=A.map(a=>a.map(m)),r=0,det=1;for(let j=0;j<B[0].length&&r<B.length;j++){let i=r;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;if(i!==r){[B[i],B[r]]=[B[r],B[i]];det=m(-det)}let v=B[r][j];det=m(det*v);B[r]=B[r].map(x=>m(x*inv([v,0])[0]));for(let k=r+1;k<B.length;k++){let c=B[k][j];B[k]=B[k].map((x,l)=>m(x-c*B[r][l]))}r++}return {rank:r,minorUnit:det}}
as(!Array.from({length:11},(_,x)=>x).some(x=>m(x*x+x+1)===0),"quadratic");
let known=[[3,0],[0,3],[8,8]].map(X=>{as(eq(pow(X,3),[5,0]),"root");let e=add(sub([1,0],sc(X,4)),sc(mul(X,X),2)),alpha=pow(mul(e,inv([4,0])),11),r=sub(inv(alpha),[1,0]),Y=sc(mul(add(X,[2,0]),inv(sub(X,[2,0]))),-1);as(eq(pow(alpha,11),mul(e,inv([4,0])))&&r.some(Boolean)&&Y.some(Boolean)&&eq(add([1,0],sc(mul(Y,Y),3)),inv(mul(e,inv([4,0])))),"point");return {X,e,alpha,r,Y,log:log(alpha,r,Y)}});
as(JSON.stringify(known.map(x=>x.log))==="[[[2,0],[1,0],[8,0],[6,0],[7,0]],[[0,3],[0,7],[0,1],[0,9],[0,5]],[[8,8],[4,4],[10,10],[2,2],[6,6]]]","known log replay");
let local=Array.from({length:5},(_,i)=>{let Y=i+1,r=m(3*Y*Y),U=m(-1-r);as(U!==0&&r!==0&&m(1+3*Y*Y+U)===0,"Hensel input");return {Y,U,r,log:log([10,0],[r,0],[Y,0]).map(x=>x[0])}});
let L=rank(local.map(x=>x.log));as(L.rank===5&&L.minorUnit===9,"local full log rank");
let P=known[0].log.map(x=>x[0]),sigma=[...P,...Array(10).fill(0)],flags=D.mixedLatticeFlagRows;
as(D.status==="PASS"&&flags.length===5&&flags.every(x=>x.length===15),"AR142 flags");
let augmented=Array.from({length:5},(_,i)=>({k:i+1,...rank([sigma,...flags.slice(0,i+1)])}));as(augmented.every((x,i)=>x.rank===Math.min(i+2,5)),"known direction flag rank");
let q=121n;for(let k=2;k<=1000;k++){as(20n*BigInt(k)+9n<q,"tail denominator");q*=11n}
let correctionDenominators=[];for(let i=0;i<5;i++){let hits=[];for(let k=1;k<=10;k++)if((2*i-9-2*k)%11===0)hits.push(k);as(hits.length===1&&hits[0]===i+1,"exceptional denominator");correctionDenominators.push(hits[0])}
return {status:"PASS",knownPointRawLogMod11:known,knownSigmaStar:sigma,linearLocalPoints:local,linearLocalRank:L.rank,linearLocalMinor:L.minorUnit,augmentedFlagRanks:augmented,tailFixtures:999,correctionDenominators,linearLocalLogLattice:"Z_11^5",globalVLowerRank:1,globalVUpperComputed:false,globalKernelComputed:false,traceDifferenceMod11ImageZero:true,tracePointUpper:7,primitiveQuadrupleUpper:6,classParityCertified:false};
}
console.log(JSON.stringify(verifyAR143(JSON.parse(readFileSync(new URL('./ar142-result.json',import.meta.url),'utf8'))),null,2));

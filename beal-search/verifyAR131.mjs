function verifyAR131(){
const as=(b,m)=>{if(!b)throw Error(m)};
const rset=[7,13,19,31,37,43,61,67,73,79];
const M=484n,ps=[241n,769n,1297n,1429n,1627n],Mbig=ps.reduce((a,b)=>a*b,M);
const gcd=(a,b)=>{while(b){let r=a%b;a=b;b=r}return a};
function lowerC(r,M){let k=BigInt((r-1)/3),z0=5n**k;let c=1n;while(2n*z0*c**BigInt(r)<=M||gcd(c,M)!==1n)c++;as(2n*z0*c**BigInt(r)>M&&gcd(c,M)===1n,"lower c");for(let j=1n;j<c;j++)as(2n*z0*j**BigInt(r)<=M||gcd(j,M)!==1n,"minimal c");return Number(c)}
let data=rset.map(r=>({r,certifiedLowerC:lowerC(r,M),pendingLowerC:lowerC(r,Mbig)}));
let c1=0;while(2n*5n**BigInt(c1)<=Mbig)c1++;
as(c1===25,"c=1 pending k");as(Mbig===270488310860445436n,"CRT");
const e1=14*11**3*3**3,e2=8*11**2*3**3,e3=3*11**2*3**2;
as(e1===503118&&e2===26136&&e3===3267,"height constants");
return {status:"PASS",certifiedModulus:String(M),conditionalModulus:String(Mbig),certifiedMinimumZ:String(M/2n+1n),conditionalMinimumZ:String(Mbig/2n+1n),lowerC:data,conditionalC1MinK:c1,heightExponents:{base18s:e1,coefficientHeight:e2,primeProduct:e3},globalClassParityCertified:false};
}
console.log(JSON.stringify(verifyAR131(),null,2));

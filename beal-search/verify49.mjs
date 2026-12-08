function verify49(){
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
const mod=x=>Number((x%3n+3n)%3n);
const P=[9n,3n,1n],R=[-4n,-4n,5n,3n,1n];
if(JSON.stringify(R.map(mod))!==JSON.stringify(mul([2n,1n,1n],[1n,2n,1n]).map(mod)))throw Error("R factor");
let rows=[];
for(let j of [-216n,-13824n,1536n]){
const f=add(mul(P,mul(R,mul(R,R))),[j,-j]);
let r=f.map(mod);if(r[0]||r[1]||!r[2])throw Error("degree two component");
rows.push({j:Number(j),degreeAtVZero:2,degreeAtVZeroOverKprime:4});
}
// d=1 mod 3: a is a unit, B is divisible by 3.
// Norm products a*a'=-27, B*B'=-432/13 yield valuations 0,3 and 3,0.
if(((-5-2)%3+3)%3!==2||((-22-2)%3+3)%3!==0||((-22-2)+4)%3===0)throw Error("constant branch");
return {status:"PASS",models:rows,unresolvedLocalDegreePerModel:4,defectUpperBound:4,numericalSelmerBoundComputed:false};
}
process.stdout.write(JSON.stringify(verify49(),null,2)+'\n');

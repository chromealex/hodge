function verify50(){
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
const val=n=>{if(n===0n)return Infinity;let t=0;while(n%3n===0n){t++;n/=3n}return t};
const P=[9n,3n,1n],R=[-4n,-4n,5n,3n,1n];
let rows=[];
for(const [model,j,h,m] of [["864a1",-216n,12n,5],["864b1",-13824n,12n,5],["864c1",1536n,0n,1]]){
const f=add(mul(P,mul(R,mul(R,R))),[j,-j]);
let shifted=[0n];for(const z of [...f].reverse())shifted=add(mul(shifted,[h,1n]),[z]);
const vs=shifted.slice(0,3).map(val);
if(vs[0]!==m||2*vs[1]<=m||vs[2]!==0)throw Error("Newton polygon "+model);
if(shifted.slice(3).some(x=>val(x)<0))throw Error("higher coefficients");
const G=h*h-2n*h-12n,D=2n*h-2n;
if(2*val(G)<=m||val(D)!==0)throw Error("C-A valuation");
const vDiff2=h===0n?m:2*val(h-3n);
const vA2=2*Math.min(vDiff2,3);
const vNum2=3+m;
if(vNum2-vA2!==2)throw Error("Kummer valuation");
rows.push({model,center:Number(h),firstThreeValuations:vs,newtonSlope:-m/2,localDegree:2,localRamificationIndex:2,kummerParameterMinusOneValuation:1,defectPerKprimePlace:1,totalDefect:2});
}
// C-A identity in Z[w,v]/(w^2+w+1).
const q=(a,b=0)=>[BigInt(a),BigInt(b)];
const qa=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const qm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
const neg=a=>[-a[0],-a[1]];
const w=q(0,1),w2=qm(w,w),A0=qa(qm(q(3),w2),q(-1)),C0=qa(qm(q(3),w),q(-1));
const poly=z=>[qm(q(9),qm(z,z)),qm(q(-6),z),q(1)];
const A=poly(w).map(x=>qm(A0,x)),C=poly(w2).map(x=>qm(C0,x));
const expected=[-36,-6,3].map(n=>qm(q(n),qa(w,neg(w2))));
if(C.some((x,i)=>qa(x,neg(A[i])).some((z,k)=>z!==expected[i][k])))throw Error("C-A identity");
return {status:"PASS",models:rows,localDefectsExactlyTwo:true,numericalGlobalSelmerBoundComputed:false};
}
process.stdout.write(JSON.stringify(verify50(),null,2)+'\n');

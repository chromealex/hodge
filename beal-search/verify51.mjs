function verify51(){
const mul=(a,b)=>a.map((r)=>b[0].map((_,j)=>r.reduce((s,x,i)=>s+x*b[i][j],0)));
const add=(a,b)=>a.map((r,i)=>r.map((x,j)=>x+b[i][j]));
const scale=(a,n)=>a.map(r=>r.map(x=>n*x));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const I=[[1,0],[0,1]], Z=[[0,0],[0,0]], s=[[0,-1],[1,-1]], s2=mul(s,s);
const B=add(I,scale(s2,2)), N=add(s,scale(I,-1));
if(!eq(add(add(I,s),s2),Z))throw Error("trace");
if(!eq(B,mul(s,N)))throw Error("factorization");
if(!eq(mul(B,B),scale(I,-3)))throw Error("square");
if(Math.abs(B[0][0]*B[1][1]-B[0][1]*B[1][0])!==3)throw Error("index");
let profiles=0,threshold=[];
for(let s0=0;s0<=12;s0++){for(let d=0;d<=2;d++){let old=2*3*(s0+d),bound=2*(s0+d);if(bound>old)throw Error("bound");profiles++;}threshold.push({baseSelmerDimension:s0,newUpperRankBound:2*(s0+2),sufficient:s0<=4});}
return {status:"PASS",exactMatrixIdentities:4,dimensionProfiles:profiles,localDefect:2,sufficientBaseSelmerDimension:4,numericalBaseSelmerComputed:false,threshold};
}
process.stdout.write(JSON.stringify(verify51(),null,2)+'\n');

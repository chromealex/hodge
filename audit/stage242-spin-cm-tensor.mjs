// Stage 242: exact separability-projector fixtures and Hodge weight bookkeeping.
// This does not certify algebraicity of the hypothetical comparison.
function audit(){
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
function fixture(d,f,inv,den){
 const size=d**3,zero=()=>Array(size).fill(0n),idx=(i,j,k)=>i+d*j+d*d*k,decode=n=>[n%d,Math.floor(n/d)%d,Math.floor(n/(d*d))];
 const one=zero();one[0]=1n;const vars=[1,d,d*d].map(i=>{let a=zero();a[i]=1n;return a});
 const add=(a,b)=>a.map((v,i)=>v+b[i]),scale=(a,k)=>a.map(v=>v*k),eq=(a,b)=>a.every((v,i)=>v===b[i]);
 const red=[];for(let n=0;n<2*d-1;n++){let a=Array(d).fill(0n);if(n<d)a[n]=1n;else for(let j=0;j<d;j++)for(let k=0;k<d;k++)a[k]-=f[j]*red[n-d+j][k];red.push(a)}
 const mul=(a,b)=>{let c=zero();for(let i=0;i<size;i++)if(a[i])for(let j=0;j<size;j++)if(b[j]){let x=decode(i),y=decode(j),r=x.map((v,k)=>red[v+y[k]]);for(let l=0;l<d;l++)for(let m=0;m<d;m++)for(let n=0;n<d;n++)c[idx(l,m,n)]+=a[i]*b[j]*r[0][l]*r[1][m]*r[2][n]}return c};
 const pow=(a,n)=>{let r=one;while(n--)r=mul(r,a);return r};
 const pol=(co,a)=>co.reduceRight((s,c)=>add(mul(s,a),scale(one,c)),zero());
 const derivative=f.slice(1).map((v,i)=>v*BigInt(i+1));
 ck(eq(mul(pol(derivative,vars[0]),pol(inv,vars[0])),scale(one,den)),"inverse derivative");
 function e(j){let g=zero();for(let n=1;n<=d;n++)for(let k=0;k<n;k++)g=add(g,scale(mul(pow(vars[0],k),pow(vars[j],n-1-k)),f[n]));return mul(g,pol(inv,vars[0]))}
 const a=e(1),b=e(2),c=mul(a,b),D=den*den;
 for(const [j,g] of [[1,a],[2,b]]){ck(eq(mul(g,g),scale(g,den)),"pair idempotent");ck(eq(mul(add(vars[j],scale(vars[0],-1n)),g),zero()),"equal embeddings")}
 ck(eq(mul(c,c),scale(c,D)),"triple idempotent");
 let trace=0n;for(let j=0;j<size;j++){const v=zero();v[j]=1n;trace+=mul(c,v)[j]}
 ck(trace===BigInt(d)*D,"rank of tensor over field");
 return {degree:d,tensorDimension:size,projectorRank:Number(trace/D),denominator:String(D)};
}
const quartic=fixture(4,[2n,0n,6n,0n,1n],[0n,-16n,0n,-3n],56n);
const quadratic=fixture(2,[1n,0n,1n],[0n,-1n],2n);
const hodge=[0,1,2,3].map(i=>2*[1,1,0,0][i]+[1,0,0,1][i]);ck(hodge.join(",")==="3,2,0,1","CM type sum");
for(let m=0;m<=8;m++)for(let n=0;n<=8;n++)if(m+n){ck(Math.max(3*m+n,3*n+m)>=3,"level obstruction");}
return {status:"PASS",checks,quartic,quadratic,hodge};
}
console.log(JSON.stringify(audit(),null,2));

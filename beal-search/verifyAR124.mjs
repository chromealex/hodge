function verifyAR124(){
const as=(b,m)=>{if(!b)throw Error(m)};
function mul(a,b){let r=[0n,0n,0n];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[(i+j)%3]+=a[i]*b[j]*(i+j>=3?5n:1n);return r}
function pow(a,n){let r=[1n,0n,0n];while(n){if(n%2)r=mul(r,a);a=mul(a,a);n>>=1}return r}
function norm([a,b,c]){return a*a*a+5n*b*b*b+25n*c*c*c-15n*a*b*c}
function sqrt(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let b=(a+n/a)/2n;if(b>=a)return a;a=b}}
const ei=[41n,24n,14n],powers=Array.from({length:10},(_,i)=>pow(ei.map(x=>4n*x),i+1));let rows=[],count=0;
as(mul(ei,[1n,-4n,2n]).join(",")==="1,0,0","unit");
for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++)for(let c=-12;c<=12;c++){if(!a&&!b&&!c)continue;let x11=pow([a,b,c].map(BigInt),11);
 for(let k=1;k<=10;k++){const y=powers[k-1].map((v,i)=>v-x11[i]);let N=norm(y);count++;if(N===0n)throw Error("zero norm");let n=N<0n?-N:N,v=[];for(let p of [2n,3n,11n]){let j=0;while(n%p===0n){n/=p;j++}v.push(j)}if(v[0]%2)continue;let s=sqrt(n);if(s*s===n)rows.push({k,a,b,c,N:String(N),v,s:String(s),relativeNorm:y.map(String)});}}
as(count===156240&&rows.length===1&&rows[0].k===1&&rows[0].a===1&&rows[0].b===0&&rows[0].c===0,"norm search");
const A=[[1,0,1,0,0,0],[1,1,1,0,1,0],[0,0,1,0,0,0],[0,0,1,0,0,1],[0,0,0,1,0,0],[0,0,0,0,1,0]];
function rank(A){let B=A.map(a=>a.slice()),r=0;if(!B.length)return 0;for(let j=0;j<B[0].length&&r<B.length;j++){let i=r;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[i],B[r]]=[B[r],B[i]];for(let k=r+1;k<B.length;k++)if(B[k][j])B[k]=B[k].map((x,l)=>x^B[r][l]);r++}return r}
as(rank(A)===6,"unramified base submatrix");
return {status:"PASS",search:{coefficientBound:12,k:[1,10],tested:count,survivors:rows},baseUnramifiedTest:{columns:["-1","epsilon","X-2","-4-X+2X^2","11/(-4-X+2X^2)","3*(r-1)"],rows:["real sign","dyadic depth 11 (linear)","3 linear valuation","3 quintic valuation","11 linear valuation","11 degree-two valuation"],matrix:A,rank:6,kernelDimension:0},currentRankBounds:[1,7]};
}
console.log(JSON.stringify(verifyAR124(),null,2));

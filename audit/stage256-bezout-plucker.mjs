// Stages 255–256: exact integer Bezout and Plucker covariance checks.
function det(M){
 const A=M.map(r=>r.slice());let sign=1n,prev=1n;const n=A.length;
 for(let k=0;k<n-1;k++){
 let i=k;while(i<n&&A[i][k]===0n)i++;if(i===n)return 0n;
 if(i!==k){[A[i],A[k]]=[A[k],A[i]];sign=-sign}
 const p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){const v=A[i][j]*p-A[i][k]*A[k][j];if(v%prev)throw Error('Bareiss division');A[i][j]=v/prev}
 for(let i=k+1;i<n;i++)A[i][k]=0n;prev=p;
 }return sign*A[n-1][n-1]
}
function syl(p,q){const d=p.length-1;return Array.from({length:2*d},(_,i)=>Array.from({length:2*d},(_,j)=>{const k=j-i%d;return k>=0&&k<=d?(i<d?p:q)[d-k]:0n}))}
function bez(x,y,b){const d=x.length-1,M=Array.from({length:d},()=>Array(d).fill(0n));for(let i=1;i<=d;i++)for(let j=0;j<i;j++){const v=b[i]*b[j]*(x[i]*y[j]-x[j]*y[i]);for(let k=0;k<i-j;k++)M[i-1-k][j+k]+=v}return M}
function run(){let checks=0,seed=123n;const rnd=()=>{seed=(seed*48271n)%2147483647n;return seed%11n-5n};const ck=(b)=>{if(!b)throw Error('identity');checks++};
for(let d=1;d<=4;d++)for(let n=0;n<150;n++){
 const x=Array.from({length:d+1},rnd),y=Array.from({length:d+1},rnd),b=Array.from({length:d+1},rnd);
 const p=x.map((v,i)=>v*b[i]),q=y.map((v,i)=>v*b[i]),M=bez(x,y,b);
 const s=(d*(d-1)/2)%2?-1n:1n;ck(det(M)===s*det(syl(p,q)));
 ck(M.every((r,i)=>r.every((v,j)=>v===M[j][i])));
 const a=2n,c=-3n,e=1n,f=1n;
 ck(det(bez(x.map((v,i)=>a*v+c*y[i]),x.map((v,i)=>e*v+f*y[i]),b))===(a*f-c*e)**BigInt(d)*det(M));
 }return {status:'PASS',checks,fixtures:600,degreeMax:4}}
console.log(JSON.stringify(run(),null,2));

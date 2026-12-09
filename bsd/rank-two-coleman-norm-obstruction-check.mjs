// Exact symmetric cyclotomic-unit norm replay; formal series examples, not elliptic L-functions.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 function det(A){let n=A.length,prev=1n,sgn=1n;for(let j=0;j<n-1;j++){let i=j;while(i<n&&A[i][j]===0n)i++;if(i===n)return 0n;if(i!==j){[A[i],A[j]]=[A[j],A[i]];sgn=-sgn}let a=A[j][j];for(let i=j+1;i<n;i++){for(let k=j+1;k<n;k++){let v=A[i][k]*a-A[i][j]*A[j][k];ok(v%prev===0n,"Bareiss division");A[i][k]=v/prev}A[i][j]=0n}prev=a}return sgn*A[n-1][n-1]}
 let checks=0,rows=[];
 for(let n=1;n<=3;n++){
  let m=5**n,h=m/5,d=m-h;
  for(let a of [3,7,11,251]){
   const bins=Array(m).fill(0n);
   for(let j=-(a-1)/2;j<=(a-1)/2;j++)bins[mod(j,m)]++;
   ok(bins.every((b,j)=>b===bins[mod(-j,m)]),"inversion symmetry");
   const red=bins.slice(0,d).map((b,j)=>b-bins[d+j%h]);
   let A=Array.from({length:d},()=>Array(d).fill(0n));
   for(let j=0;j<d;j++)for(let k=0;k<d;k++){let z=(j+k)%m,v=red[k];if(z<d)A[z][j]+=v;else for(let u=0;u<4;u++)A[z-d+u*h][j]-=v}
   ok(det(A)===1n,"primitive norm is one");
   if(a===251)ok(red.every((v,j)=>v===(j===0?1n:0n)),"all primitive values through level three are one");
   rows.push({n,a,dimension:d,norm:1});checks++;
  }
 }
 return {status:"PASS",checks,rows,formalExamplesOnly:true};
}
console.log(JSON.stringify(verify(),null,2));

import {readFileSync} from 'node:fs';
function check(analytic,high){
 const p=61n,ck=(v,s)=>{if(!v)throw Error(s)},mod=(x,m)=>(x%m+m)%m;
 ck(analytic.analytic.coeff[4]===46&&analytic.analytic.lambda===4,"prior lambda");
 const row=high.match(/^61 ord .*c2=(\d+)  v\(c2\)=1$/m);ck(row,"prior c2");
 let c1=mod(BigInt(row[1])/p*4n,p);ck(c1===39n&&46n*4n%p===1n,"constant digit");
 const vp=(x,n)=>{let v=0;x=mod(x,p**BigInt(n));while(v<n&&x%p===0n){x/=p;v++}return v};
 let checks=0;
 for(let lift of [0n,1n,17n,60n])for(let n=1;n<=6;n++){
  let c=p*c1+p*p*lift,M=p**BigInt(n+2),I=[1n,0n,0n,1n],Z=[0n,0n,0n,0n],T=[0n,-c,1n,-c].map(x=>mod(x,M)),G=T.map((x,i)=>mod(x+I[i],M));
  let add=(A,B)=>A.map((v,i)=>mod(v+B[i],M)),sub=(A,B)=>A.map((v,i)=>mod(v-B[i],M)),mul=(A,B)=>[0,1,2,3].map(i=>mod(A[i&2]*B[i&1]+A[(i&2)+1]*B[(i&1)+2],M)),det=A=>mod(A[0]*A[3]-A[1]*A[2],M);
  function gp(A,k){if(!k)return [I,Z];let [B,S]=gp(A,k>>1n),D=mul(B,B),U=add(S,mul(B,S));return k&1n?[mul(D,A),add(U,D)]:[D,U]}
  ck(det(G)===1n,"symplectic determinant");
  for(let m=0;m<n;m++){
   let H=gp(G,p**BigInt(m))[0],D=sub(H,I),N=gp(H,p**BigInt(n-m))[1],q=p**BigInt(n-m);
   ck(Math.min(...D.map(x=>vp(x,n+2)))===m,"first elementary divisor");
   // determinant calculated with extra precision when 2m+1 exceeds n+2:
   let a=D.map(x=>x/p**BigInt(m));ck(D.every(x=>x%p**BigInt(m)===0n),"D divisibility");ck(vp(a[0]*a[3]-a[1]*a[2],2)===1,"second elementary divisor");
   ck(N.every(x=>x%q===0n),"norm divisible");let B=N.map(x=>x/q);ck(vp(B[0]*B[3]-B[1]*B[2],1)===0,"norm unit");
   ck(mul(D,N).every(x=>x%p**BigInt(n)===0n),"cyclic norm identity");
   checks++;
  }
 }
 return {status:"PASS_EXACT_SELF_DUAL_TOWER",constantOverPModP:Number(c1),quadraticSquareclass:"-39*61",syntheticRelativeChecks:checks};
}
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
console.log(JSON.stringify(check(JSON.parse(read('./string-61-tower-check.json')),read('./heat-sha-primary-census/cert2-out.txt')),null,2));

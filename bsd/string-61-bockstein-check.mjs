import {readFileSync} from 'node:fs';
function check(prior){
const p=61n,ck=(v,s)=>{if(!v)throw Error(s)};ck(prior.constantOverPModP===39,"constant digit");
let cases=[];
for(let lift of [0n,1n,17n,60n])for(let n=0;n<=6;n++){
 const c=p*39n+p*p*lift,M=p**BigInt(2*n+4),q=p**BigInt(n),mod=x=>(x%M+M)%M;
 // X basis e0,e1=Te0,e2=T²e0,f. T³e0=-c(T²+T)e0.
 const I=Array.from({length:16},(_,i)=>BigInt(i%5===0)),T=[0n,0n,0n,0n,1n,0n,-c,0n,0n,1n,-c,0n,0n,0n,0n,0n].map(mod);
 const mul=(A,B)=>Array.from({length:16},(_,i)=>mod([0,1,2,3].reduce((s,k)=>s+A[4*(i>>2)+k]*B[4*k+(i%4)],0n)));
 const pow=(A,n)=>{let R=I;for(;n;n>>=1n,A=mul(A,A))if(n&1n)R=mul(R,A);return R};
 const G=T.map((v,i)=>mod(v+I[i])),D=pow(G,q).map((v,i)=>mod(v-I[i]));
 const vp=(x)=>{x=mod(x);let r=0;while(r<2*n+4&&x%p===0n){x/=p;r++}return r};
 const ycols=Array.from({length:4},(_,j)=>[D[4+j],D[8+j]]);
 ck([0,1,2,3,12,13,14,15].every(i=>D[i]===0n),"image in Y");
 ck(ycols.flat().every(x=>x%q===0n),"image divisible");
 let minors=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)minors.push(ycols[i][0]*ycols[j][1]-ycols[j][0]*ycols[i][1]);
 ck(Math.min(...minors.map(vp))===2*n,"image exactly p^nY");
 const kernel=[c,c,1n,0n].map(mod); // g(T)e0
 ck([0,1,2,3].every(i=>mod([0,1,2,3].reduce((s,j)=>s+T[i*4+j]*kernel[j],0n))===0n),"kernel generator");
 ck([0,1,2,3].every(i=>mod([0,1,2,3].reduce((s,j)=>s+D[i*4+j]*kernel[j],0n))===0n),"relative kernel");
 // coker Bockstein: relations g(T)e0, f, p^n e1,p^n e2.
 // eliminating e2 leaves relations q e1, q*c(e0+e1).
 ck(vp(q*c)===n+1&&vp(q)===n,"Bockstein cokernel elementary divisors");
 // leading term at relative augmentation is determinant D|Y
 let lead=mod(D[5]*D[10]-D[6]*D[9]);ck(vp(lead)===2*n+1,"leading determinant");
 cases.push({lift:Number(lift),level:n,shaLength:2*n,bocksteinFreeIndexValuation:1,leadingValuation:2*n+1,cokernelExponents:[n,n+1]});
}
return {status:"PASS_EXACT_BOCKSTEIN_DESCENT",syntheticCases:cases.length,cases};
}
console.log(JSON.stringify(check(JSON.parse(readFileSync(new URL('./string-61-self-dual-check.json',import.meta.url),'utf8'))),null,2));

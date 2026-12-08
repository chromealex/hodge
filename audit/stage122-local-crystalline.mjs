// Stage 122: exact finite checks for the local crystalline obstruction.
// Frobenius formula: Pancratz–Tuitman, arXiv:1307.1250v2, Def. 4.1, Thm. 4.3, Prop. 4.10.
// The associated comparison and Taylor argument is in docs/handoff-stage122.md.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d);
let F=[1n];for(let i=1;i<=100;i++)F.push(F.at(-1)*BigInt(i));
let theta=[1n];for(let r=0;r<5;r++){const v=Array(theta.length+1).fill(0n);for(let j=0;j<theta.length;j++){v[j]+=BigInt(j+1)*theta[j];v[j+1]+=theta[j]}theta=v}
ck(theta.join()==="1,31,90,65,15,1","ordinary Picard-Fuchs expansion");
const result=[];
for(const [p,den] of [[5,3],[11,2]]){
 const P=BigInt(p),mod=x=>(x%P+P)%P,inv=x=>{for(let a=1n;a<P;a++)if(mod(x*a)===1n)return a;throw Error("nonunit")},res=([a,b])=>mod(a*inv(b));
 // Prop. 4.10 of Pancratz–Tuitman, for one digit of each grouped sum.
 // log_p(4)<1, so its cutoff is less than 6*p^2/(p-1).
 ck(p>4&&6*p*p<100*(p-1),"Frobenius tail cutoff");
 // Legendre factorial bound: 3r-(j+6r)/(p-1)>0 for r>=1,0<=j<=4.
 ck(3*(p-1)-6-4>0,"period Taylor tail");
 const row=[];
 for(let j=0;j<=4;j++){
   const off=(p*(j+1)-(5-j))/6;ck(Number.isInteger(off)&&off>=0&&off<p,"Frobenius congruence");
   let S=Q(0),poch=Q(1),terms=0;
   for(let r=0;p*r+off<=100;r++){
    const m=p*r+off;let R=Q(0);
    for(let i=0;i<=r;i++)R=add(R,Q(P**BigInt(r-i),F[m-p*i]*F[i]));
    S=add(S,mul(poch,R));poch=mul(poch,Q(j+1+6*r,6));terms++;
   }
   const s=res(S),alpha=s**6n%P;ck(s!==0n&&alpha!==0n,"Frobenius unit");
   const sign=(5-j)%2?-1n:1n,unit=mod(sign*F[4-j]*inv(F[j])*inv(alpha));
   row.push({j,off,terms,s:Number(s),alpha:Number(alpha),unit:Number(unit)});
 }
 const oddDet=mod(6n*648n-216n*6n),evenMinor=mod(72n);
 ck(oddDet!==0n&&evenMinor!==0n,"parity rank");
 const h=[1296n,-72n,1n];ck(mod(h[0]+36n*h[1]+1296n*h[2])===0n&&mod(72n*h[1]+5184n*h[2])===0n&&h.every(v=>mod(v)!==0n),"even kernel");
 const ratio=mod(BigInt(row[0].unit)*inv(BigInt(row[2].unit)));
 const required=mod(1296n*inv(BigInt(den*den)));
 ck(ratio!==required,"Frobenius must contradict filtration");
 result.push({p,tSquared:`${p}/${den}`,tailCutoff:100,oddDeterminantModP:Number(oddDet),evenMinorModP:Number(evenMinor),scaledEvenKernelModP:h.map(x=>Number(mod(x))),frobenius:row,lambda0DivP2Lambda2:Number(ratio),requiredByFiltration:Number(required),mismatch:true});
}
return {status:"PASS",ordinaryOperatorCoefficients:theta.map(String),localCertificates:result}
}
console.log(JSON.stringify(audit(),null,2));

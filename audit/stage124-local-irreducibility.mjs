// Stage 124: exact mod-p witnesses for the rank-one and rank-two crystalline subobject obstructions.
// This does not decide the Betti Hodge line or construct an etale representation.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d);
let F=[1n];for(let i=1;i<=100;i++)F.push(F.at(-1)*BigInt(i));
const rows=[];
for(const [p,den] of [[5,3],[11,2]]){
 const P=BigInt(p),m=x=>(x%P+P)%P,inv=x=>{for(let a=1n;a<P;a++)if(m(x*a)===1n)return a;throw Error("nonunit")};
 const pow=(a,n)=>{let b=1n;if(n<0){a=inv(a);n=-n}while(n--)b=m(b*a);return b};
 const residue=([a,b])=>m(a*inv(b));
 ck(6*p*p<100*(p-1)&&3*(p-1)-10>0,"tail estimates");
 const units=[];
 for(let j=0;j<=4;j++){
   const off=(p*(j+1)-(5-j))/6;ck(Number.isInteger(off)&&off>=0&&off<p,"offset");
   let S=Q(0),poch=Q(1);
   for(let r=0;p*r+off<=100;r++){
      const n=p*r+off;let R=Q(0);
      for(let i=0;i<=r;i++)R=add(R,Q(P**BigInt(r-i),F[n-p*i]*F[i]));
      S=add(S,mul(poch,R));poch=mul(poch,Q(j+1+6*r,6));
   }
   const s=residue(S);ck(s!==0n,"Frobenius sum not unit");
   const sign=(5-j)%2?-1n:1n;
   units.push(m(sign*F[4-j]*inv(F[j])*inv(pow(s,6))));
 }
 const r=units.map((v,j)=>m(v*pow(6n,2*j-4)*pow(BigInt(den),Math.floor((4-j)/2)-Math.floor(j/2))));
 ck(r.every((v,j)=>m(v*r[4-j])===1n),"involution modulo p");
 // In even coordinates (0,2,4), the plane is spanned by (1,1,1),(0,2,4).
 // Its normal covector mod p is (1,-2,1).
 const A=m(r[4]-2n*r[2]+r[0]),B=m(4n*r[4]-4n*r[2]);
 ck(A!==0n||B!==0n,"distinct even planes");
 const a=m(-B),b=A;
 const even=[a,m(a+2n*b),m(a+4n*b)],odd=[m(a+b),m(a+3n*b)];
 ck(even.some(v=>v!==0n)&&odd.some(v=>v!==0n),"nonzero components");
 const oddPhi=[m(r[3]*odd[1]),m(r[1]*odd[0])];
 const det=m(odd[0]*oddPhi[1]-odd[1]*oddPhi[0]);ck(det!==0n,"odd line stable");
 const rank1Ratio=m(units[0]*inv(units[2])),rank1Required=m(1296n*inv(BigInt(den*den)));
 ck(rank1Ratio!==rank1Required,"rank one contradiction");
 rows.push({p,den,normalizedFrobeniusUnits:units.map(Number),scaledFrobenius:r.map(Number),evenPlaneEquation:[Number(A),Number(B)],parameters:[Number(a),Number(b)],evenVector:even.map(Number),oddVector:odd.map(Number),oddFrobenius:oddPhi.map(Number),oddDeterminant:Number(det),rank1Ratio:Number(rank1Ratio),rank1Required:Number(rank1Required)});
}
return {status:"PASS",rows};
}
console.log(JSON.stringify(audit(),null,2));

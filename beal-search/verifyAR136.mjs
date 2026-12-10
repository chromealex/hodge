import {readFileSync} from "node:fs";
function verifyAR136(D){
 const as=(b,m)=>{if(!b)throw Error(m)};
 const p=241,N=242,mp=x=>(x%p+p)%p;
 const inv=a=>{a=mp(a);if(!a)throw Error("zero pivot");let b=1;while(mp(a*b)!==1)b++;return b};
 function rref(A){let B=A.map(a=>a.map(mp)),r=0,pivots=[];for(let j=0;j<B[0].length&&r<B.length;j++){let i=r;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[i],B[r]]=[B[r],B[i]];let u=inv(B[r][j]);B[r]=B[r].map(x=>mp(x*u));for(let k=0;k<B.length;k++)if(k!==r&&B[k][j]){let c=B[k][j];B[k]=B[k].map((x,l)=>mp(x-c*B[r][l]))}pivots.push(j);r++}return {rank:r,pivots,B}}
 function det(A){A=A.map(a=>a.slice());let n=A.length,sign=1n,d=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!A[j][k])j++;if(j===n)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];sign=-sign}let a=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let num=a*A[i][j]-A[i][k]*A[k][j];as(num%d===0n,"Bareiss exact division");A[i][j]=num/d}A[i][k]=0n}d=a}return sign*A[n-1][n-1]}
 const P=BigInt(p),M=P**160n,bmod=x=>(x%M+M)%M;
 function binv(a){let r=M,s=bmod(a),x=0n,y=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}as(r===1n,"unit denominator");return bmod(x)}
 const punit=x=>Number((x%P+P)%P);
 function vp(x){as(x!==0n,"zero valuation");let v=0;while(x%P===0n){x/=P;v++}return [v,punit(x)]}
 const ell=D.logNPDivP,v=D.jets.rows;
 as(D.status==="PASS"&&D.p===p&&D.scalar===N&&ell.length===15&&v.length===8&&v.every(r=>r.length===15),"AR135 input");
 as(ell.join()==="40,133,199,33,143,30,67,106,108,146,188,78,118,51,171","known log");
 const rows=[],annihilators=[];
 for(let m=0;m<=7;m++){
   const basis=[ell,...v.slice(0,m)],scaled=[ell,...v.slice(0,m).map((a,i)=>a.map(x=>mp(x*N*inv(i+1))))],rr=rref(basis),I=rr.pivots;
   as(rr.rank===m+1,"independent jet-log prefix");
   const u=punit(det(scaled.map(r=>I.map(j=>BigInt(r[j])))));
   as(u!==0,"minor unit");
   const free=Array.from({length:15},(_,i)=>i).filter(i=>!I.includes(i));
   const nulls=free.map(j=>{let a=Array(15).fill(0);a[j]=1;I.forEach((col,i)=>a[col]=mp(-rr.B[i][j]));return a});
   as(nulls.every(a=>basis.every(b=>mp(a.reduce((s,x,i)=>s+x*b[i],0))===0))&&rref(nulls).rank===15-m-1,"annihilator");
   annihilators.push({m,basisPivots:I,dimension:nulls.length,rows:nulls});
   let fixtures=[];
   for(let kind=0;kind<3;kind++){
     let hs=Array.from({length:m},(_,i)=>kind===0?P*BigInt(i+1):kind===1?P+P**5n*BigInt(i+1):P**2n*BigInt(i+1)+P**4n*BigInt(i*i+1));
     let fac=P;for(let h of hs)fac*=h;for(let j=0;j<m;j++)for(let i=0;i<j;i++)fac*=hs[j]-hs[i];
     let [expected,fu]=vp(fac);
     let A=[I.map(j=>bmod(P*BigInt(ell[j])))];
     for(let h of hs){let r=I.map(j=>{let z=P*BigInt(ell[j]),hpow=h;for(let n=0;n<8;n++){z=bmod(z+BigInt(N*v[n][j])*bmod(hpow)*binv(BigInt(n+1)));hpow=bmod(hpow*h)}return z});A.push(r)}
     let value=bmod(det(A));let [actual,du]=vp(value);
     as(expected<160&&actual===expected&&du===mp(fu*u),"Vandermonde determinant fixture");
     fixtures.push({kind,expectedValuation:expected,observedValuation:actual,leadingUnit:du});
   }
   rows.push({m,minorColumns:I,minorUnit:u,fixtures});
 }
 return {status:"PASS",p,scalar:N,logRows:ell,jetMinorCertificates:rows,sevenPointAnnihilator:annihilators[6],allAnnihilatorDimensions:annihilators.map(x=>x.dimension),hiddenClassLowerBounds:Array.from({length:7},(_,k)=>({distinctPrimitiveQuadruples:k,rankLower:k+1,cSLower:k,degree66SClass2PartDivisibleBy:String(4n**BigInt(k))})),tracePointUpper:7,primitiveQuadrupleUpper:6,classParityCertified:false};
}
console.log(JSON.stringify(verifyAR136(JSON.parse(readFileSync(new URL('./ar135-result.json',import.meta.url),'utf8'))),null,2));

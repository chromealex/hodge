import {readFileSync} from "node:fs";
function verifyAR129(M){
 const as=(b,m)=>{if(!b)throw Error(m)};
 function rank(A){let B=A.map(a=>a.slice()),r=0;for(let j=0;j<B[0].length&&r<B.length;j++){let i=r;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[i],B[r]]=[B[r],B[i]];for(let k=r+1;k<B.length;k++)if(B[k][j])B[k]=B[k].map((x,l)=>x^B[r][l]);r++}return r}
 as(M.length===32&&M.every(r=>r.length===23&&r.every(x=>x===0||x===1)),"matrix format");
 let U=M.map(r=>r.slice(0,17)),u=rank(U),r=rank(M);as(u===17&&r===22,"rank");
 // Find 17 independent original rows of the unit block.
 let rows=[];for(let j=0;j<U.length;j++){let a=[...rows,j];if(rank(a.map(i=>U[i]))===a.length)rows=a}
 as(rows.length===17,"minor certificate");
 return {status:"PASS",unitBlockRank:u,unitMinorRowsZeroBased:rows,fullRank:r,unitIndexOdd:true,ordinaryClassParityCertified:false,sParityRankNotYetReplayed:true};
}
function parityIntervalCertificate(Hlo,Hhi,Rlo,Rhi,Q,k=1n){
 // Hlo/Q <= hR <= Hhi/Q, Rlo/Q <= R0 <= Rhi/Q.
 // R > 1/5, I=R0/R odd. Strict gap excludes h!=kI.
 if(!(Q>0n&&Hlo>0n&&Hlo<=Hhi&&Rlo>0n&&Rlo<=Rhi&&k>0n&&k%2n===1n))throw Error("bad bounds");
 let B=5n*Rhi/Q;
 if(B<1n)throw Error("inconsistent regulator bound");
 const pass=B*(k*Rhi-Hlo)<Rhi&&B*(Hhi-k*Rlo)<Rlo;
 return {pass,indexBound:B.toString(),oddMultiplier:k.toString()};
}
const M=JSON.parse(readFileSync(new URL("./ar127-matrix.json",import.meta.url),"utf8"));
const r=verifyAR129(M);let t=[parityIntervalCertificate(9999n,10001n,9999n,10001n,10000n),parityIntervalCertificate(7000n,12000n,9999n,10001n,10000n),parityIntervalCertificate(29999n,30001n,9999n,10001n,10000n,3n)];if(!t[0].pass||t[1].pass||!t[2].pass)throw Error("interval tests");r.syntheticIntervalTests=t;r.rigorousAnalyticEnclosureAvailable=false;console.log(JSON.stringify(r,null,2));

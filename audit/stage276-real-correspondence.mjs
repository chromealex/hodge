// Stages 275–276: exact word algebra and Hodge-circle character averaging.
function audit(){
const I=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>BigInt(i===j)));
const C=[[1,-5,15,-20,15],[0,1,0,0,0],[0,1,0,0,-1],[0,1,0,-1,0],[0,1,-1,0,0]].map(r=>r.map(BigInt));
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,i)=>s+v*B[i][j],0n)));
const add=(A,B)=>A.map((r,i)=>r.map((v,j)=>v+B[i][j]));
const scale=(A,k)=>A.map(r=>r.map(v=>k*v));
const lin=(a,b)=>add(scale(I,a),scale(C,b));
const eq=(A,B)=>A.every((r,i)=>r.every((v,j)=>v===B[i][j]));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
ck(eq(mm(C,C),I),'involution');
ck(tr(C)===1n,'trace');
for(let a=-4n;a<=4n;a++)for(let b=-4n;b<=4n;b++){
 const T=lin(a,b);
 ck(tr(T)===5n*a+b,'trace formula');
 ck(eq(mm(T,add(I,C)),scale(add(I,C),a+b)),'plus action');
 ck(eq(mm(T,add(I,scale(C,-1n))),scale(add(I,scale(C,-1n)),a-b)),'minus action');
 for(let c=-2n;c<=2n;c++)for(let d=-2n;d<=2n;d++)
 ck(eq(mm(T,lin(c,d)),lin(a*c+b*d,a*d+b*c)),'word algebra');
}
// Character averaging for the weight-zero Hodge circle.
// Use exact coefficients in the group ring Z[Z/5], not numeric roots of unity.
for(let p=-2;p<=2;p++){
 const coeff=Array(5).fill(0);
 for(let j=0;j<5;j++)coeff[((4*p*j)%5+5)%5]++;
 ck(p===0?coeff[0]===5&&coeff.slice(1).every(v=>v===0):coeff.every(v=>v===1),'character sum');
}
return {status:'PASS',checks}
}
console.log(JSON.stringify(audit(),null,2));

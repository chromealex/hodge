// Stage 174: exact sign, exterior-power and branch-count checks.
// This does not compute a Ceresa Abel-Jacobi class or prove the Hodge conjecture.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0;
const parity=x=>((x&1)+((x>>1)&1)+((x>>2)&1))%2;
for(let mask=0;mask<8;mask++){
 const coeff=parity(mask)?-1:1;
 ck(coeff===([0,3,5,6].includes(mask)?1:-1),"projector sign");checks++;
}
for(const t of [7,3,5,6,1,2,4]){
 let surviving=0;
 for(let g=0;g<8;g++)if((g&t)===0)surviving+=parity(g)?-1:1;
 ck(surviving===(t===7?1:0),"modified diagonal cancellation");checks++;
}
const triple=[],other=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){
 const ids=[i,j,k].map(t=>Math.floor(t/2));
 (new Set(ids).size===3?triple:other).push([i,j,k]);
}
ck(triple.length===8&&other.length===12,"wedge decomposition");checks++;
for(let h=0;h<6;h++)for(let p=0;p<3;p++){
 const ids=[h,2*p,2*p+1];
 ck(new Set(ids.map(t=>Math.floor(t/2))).size<3,"Lefschetz term");checks++;
}
const signs=[[1,-1,-1],[-1,1,-1],[-1,-1,1]];
for(let a=0;a<3;a++){
 ck(signs[a].reduce((x,y)=>x*y,1)===1,"triple character invariant");checks++;
 for(let b=0;b<3;b++){
  const prod=signs[a].map((s,i)=>s*signs[b][i]);
  const want=a===b?[1,1,1]:signs[3-a-b];
  ck(prod.join(",")===want.join(","),"Klein four law");checks++;
 }
}
const inertia=[2,2,2];
for(let a=0;a<3;a++){
 const branch=inertia.reduce((s,n,b)=>s+(a===b?0:n),0);
 ck(-4+branch===0,"elliptic quotient genus");checks++;
}
ck(-8+2*inertia.reduce((a,b)=>a+b,0)===4,"genus-three cover RH");checks++;
return {status:"PASS",checks,tripleOddDimension:triple.length,otherWedgeDimension:other.length,branchPoints:6,ellipticBranchCounts:[4,4,4]};
}
console.log(JSON.stringify(audit(),null,2));

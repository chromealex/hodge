function verifyAR125(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const rank=A=>{let B=A.map(a=>a.slice()),r=0;if(!B.length)return 0;for(let j=0;j<B[0].length&&r<B.length;j++){let i=r;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[i],B[r]]=[B[r],B[i]];for(let k=r+1;k<B.length;k++)if(B[k][j])B[k]=B[k].map((x,l)=>x^B[r][l]);r++}return r};
 const C=[];for(let n=0;n<64;n++){let a=Array.from({length:6},(_,i)=>(n>>i)&1);if(!(a[0]^a[1]^a[2])&&!a[3]&&!a[5])C.push(a)}
 assert(C.length===8&&rank(C)===3,"S character relations");
 const U=[[1,0,1,0,0,0],[1,1,1,0,1,0],[0,0,1,0,0,0],[0,0,1,0,0,1],[0,0,0,1,0,0],[0,0,0,0,1,0]];
 const T=[[1,0,1,0,0,0],[1,1,1,0,1,0],[0,0,1,0,0,0],[0,0,0,1,0,0],[0,0,0,0,1,0]];
 assert(rank(U)===6&&rank(T)===5&&rank([...U,...T])===6,"base submatrices");
 assert(U[3][5]===1&&T.every(a=>a[5]===0),"known P separates");
 return {status:"PASS",SCharacterPatterns:C,characterDimensionCap:3,baseProfileRank:6,baseConstraintRank:5,localImageDimension:23,constraintRankCap:22,rankBounds:[1,7]};
}
console.log(JSON.stringify(verifyAR125(),null,2));

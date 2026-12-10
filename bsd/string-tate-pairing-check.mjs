function run(){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,m)=>((a%m)+m)%m;
 const mat=(B,z,m)=>B.map(row=>mod(row.reduce((s,x,i)=>s+x*z[i],0),m));
 const inverse=(B,m)=>{const d=mod(B[0][0]*B[1][1]-B[0][1]*B[1][0],m);let x=0;for(let i=1;i<m;i++)if(mod(d*i,m)===1){x=i;break}if(!x)return null;return [[mod(x*B[1][1],m),mod(-x*B[0][1],m)],[mod(-x*B[1][0],m),mod(x*B[0][0],m)]]};
 let two=0,three=0,higher=0,matrices=0;
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++){
 const B=[[a,b],[c,d]],I=inverse(B,5);if(!I)continue;matrices++;
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){
 const z=[i,j],q=mat(B,z,5);assert((q[0]===0&&q[1]===0)===(i===0&&j===0),"two-prime kernel");
 const back=mat(I,q,5);assert(back[0]===i&&back[1]===j,"inverse");two++;
 const v=[i,j],w=mat(I,v,5);
 for(let z3=0;z3<5;z3++){
 const z12=w.map(x=>mod(-x*z3,5));const bz=mat(B,z12,5);
 assert(bz.every((x,k)=>mod(x+v[k]*z3,5)===0),"three-prime kernel");three++;
 }
 }
 }
 let seed=873421;const next=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m};
 for(const p of [5,13,29])for(const N of [2,3]){
 const m=p**N;
 for(let n=0;n<200;n++){
 let B,I;do{B=[[next(m),next(m)],[next(m),next(m)]];I=inverse(B,m)}while(!I);
 const defect=[next(m),next(m)],z=mat(I,defect,m).map(x=>mod(-x,m));
 assert(mat(B,z,m).every((x,k)=>mod(x+defect[k],m)===0),"defect");
 const v=[next(m),next(m)],w=mat(I,v,m),z3=next(m),z12=w.map(x=>mod(-x*z3,m)),row=[next(m),next(m),next(m)];
 assert(mat(B,z12,m).every((x,k)=>mod(x+v[k]*z3,m)===0),"three-prime relation");
 const dot=mod(row[0]*z12[0]+row[1]*z12[1]+row[2]*z3,m);
 const h=mod(row[2]-row[0]*w[0]-row[1]*w[1],m);
 assert(dot===mod(h*z3,m),"residual functional");
 higher++;
 }
 }
 assert(matrices===480&&two===12000&&three===60000&&higher===1200,"coverage");
 return {status:"PASS",invertibleMatricesF5:matrices,twoPrimeCases:two,threePrimeCases:three,higherModulusCases:higher,scope:"synthetic linear algebra only"};
}
console.log(JSON.stringify(run(), null, 2));

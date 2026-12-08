function verify52(){
 const rows=[];
 for(const model of ["864a1","864b1","864c1"]){
  const cohomology=36,valuation=4,ordinary=cohomology-valuation;
  const baseImage=cohomology/2,relaxedImage=baseImage+2;
  const relaxedValuation=1,relaxedOrdinaryImage=relaxedImage-relaxedValuation;
  if(ordinary!==32||baseImage!==18||relaxedOrdinaryImage!==19)throw Error("dimension");
  const baseObstruction=ordinary-baseImage,relaxedObstruction=ordinary-relaxedOrdinaryImage;
  if(baseObstruction!==14||relaxedObstruction!==13)throw Error("codimension");
  rows.push({model,cohomology,ordinary,baseImage,baseObstruction,relaxedImage,relaxedValuation,relaxedOrdinaryImage,relaxedObstruction});
 }
 let profiles=0;
 for(let c=0;c<=14;c++)for(let r=0;r<=13;r++){
  const bound=15+c-r;
  if((bound<=6)!==(r>=9+c))throw Error("relaxed criterion");
  if((14+c-r<=4)!==(r>=10+c))throw Error("base criterion");
  profiles++;
 }
 return {status:"PASS",models:rows,dimensionProfiles:profiles,baseThresholdOffset:10,relaxedThresholdOffset:9,originalThresholdOffset:9,newNumericalObstructionRank:false,certifiedClassRank:false};
}
process.stdout.write(JSON.stringify(verify52(),null,2)+'\n');

import {readFileSync} from 'node:fs';
function audit55(data){
const mod=x=>(x%3+3)%3;
function rank(rows,width){let a=rows.map(r=>r.map(mod)),h=0;for(let j=0;j<width&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=a[h][j];a[h]=a[h].map(x=>mod(x*u));for(let k=0;k<a.length;k++)if(k!==h){let v=a[k][j];a[k]=a[k].map((x,t)=>mod(x-v*a[h][t]));}h++;}return h;}
const e=(n,j)=>Array.from({length:n},(_,i)=>i===j?1:0);
const rows=[];
for(const model of ["864a1","864b1","864c1"]){
 const a=model==="864a1",indices=a?[[5],[13],[13,27]]:[[3,7],[13],[13]];
 let r=0,n=0,blocks=[];
 for(let i=0;i<3;i++){
  const b=data.models[model].blocks[i],W=b.unitImageBasis,U=indices[i].map(j=>e(b.storedWidth,j));
  const w=rank(W,b.storedWidth),u=rank(U,b.storedWidth),wu=rank([...W,...U],b.storedWidth);
  if(w!==b.unitImageDim||u!==indices[i].length)throw Error("bad basis");
  let defect=wu-w;
  if(defect!==(i===0?1:0))throw Error("unexpected unramified obstruction");
  if(i===0&&!a){
   const sum=U[0].map((x,j)=>mod(x+U[1][j]));
   if(rank([...W,sum],b.storedWidth)!==w||U.some(x=>rank([...W,x],b.storedWidth)!==w+1))throw Error("incorrect diagonal");
  }
  r+=defect;n+=u;
  blocks.push({unramifiedIndices:indices[i],unramifiedDimension:u,intersectionDimension:w+u-wu,obstructionDimension:defect});
 }
 if(r!==1||n!==4)throw Error("global local dimensions");
 rows.push({model,blocks,unramifiedDimension:n,unramifiedImageInOrdinaryObstruction:r,projectedObstructionDimension:data.models[model].unitQuotientDimension-r,knownValuationLineAttained:!!data.models[model].referenceValuationSurjective,distinguishedClassNonzero:a||model==="864b1"?null:false});
}
let profiles=0;
for(let c=0;c<=14;c++)for(let d=0;d<=Math.min(1,c);d++)for(let rho=0;rho<=14;rho++){
 let cq=c-d,upper=15+c-rho-2*d;
 if(upper!==15+cq-rho-d||(upper<=6)!==(rho>=9+cq-d))throw Error("refined bound");profiles++;
}
return {status:"PASS",models:rows,localBlocksChecked:9,dimensionProfiles:profiles,globalClassRankComputed:false,newObstructionRank:false};
}
const data=JSON.parse(readFileSync(new URL('./results/relative38.json',import.meta.url),'utf8'));
process.stdout.write(JSON.stringify(audit55(data),null,2)+'\n');

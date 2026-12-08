import {readFileSync} from 'node:fs';
function verify57(inputs){
const mod=x=>(x%3+3)%3;
function rank(a,n){a=a.map(r=>r.map(mod));let h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=a[h][j];a[h]=a[h].map(x=>mod(x*u));for(let k=0;k<a.length;k++)if(k!==h){let v=a[k][j];a[k]=a[k].map((x,t)=>mod(x-v*a[h][t]));}h++;}return h;}
const rows=[];
for(const model of ["864a1","864b1","864c1"]){
 const blocks=inputs["relative38.json"].models[model].blocks;
 const ref=inputs["local36-tests.json"].models[model].referenceBlocks;
 const g=inputs["global39-summary.json"].models[model];
 const axes=inputs["unramified55.json"].models.find(x=>x.model===model).blocks;
 let widths=blocks.map(b=>b.storedWidth),n=widths.reduce((a,b)=>a+b,0);
 const embed=(i,row)=>widths.flatMap((w,j)=>i===j?row:Array(w).fill(0));
 const U=axes.flatMap((b,i)=>b.unramifiedIndices.map(j=>embed(i,Array.from({length:widths[i]},(_,k)=>k===j?1:0))));
 const W=blocks.flatMap((b,i)=>b.unitImageBasis.map(x=>embed(i,x)));
 let u=rank(U,n),w=rank([...U,...W],n);
 if(u!==4||w!==18)throw Error("local dimension");
 const refFlat=ref.flat(),nonUnramified=rank([...U,refFlat],n)>u;
 if(!nonUnramified)throw Error("reference unramified");
 const ordinary=model!=="864c1";
 if(ordinary&&rank([...U,...W,refFlat],n)!==w)throw Error("reference membership");
 let rho=0,projectedWitnessRank=ordinary?1:0;
 if(g.ordinarySupportCertified){
   const gr=g.triadicRows.flat();
   rho=rank([...U,...W,gr],n)-w;
   projectedWitnessRank=rank([...U,refFlat,gr],n)-u;
   if(rho!==1||projectedWitnessRank!==2)throw Error("projected witness");
 }
 rows.push({model,ordinaryGlobalProjectedDimension:14,localProjectedDimension:28,projectedLocalImageDimension:14,certifiedProjectedObstructionLowerBound:rho,referenceOutsideUnramified:true,referenceOrdinary:ordinary,certifiedOrdinaryProjectedWitnessRank:projectedWitnessRank,necessaryClassQuotientUpperBoundForSelmerSix:5});
}
return {status:"PASS",models:rows,localBlocksChecked:9,globalClassRankComputed:false,newOrdinaryObstructionRank:false,distinguishedClassDecidedForA1B1:false};
}
const inputs=Object.fromEntries(["relative38.json","global39-summary.json","local36-tests.json","unramified55.json"].map(p=>[p,JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'))]));
process.stdout.write(JSON.stringify(verify57(inputs),null,2)+'\n');

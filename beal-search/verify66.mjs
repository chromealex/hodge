import {readFileSync} from 'node:fs';
const mod=x=>(x%3+3)%3;
function rank(rows,n){let a=rows.map(r=>r.map(mod)),h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=a[h][j];a[h]=a[h].map(x=>mod(x*u));for(let k=h+1;k<a.length;k++){let v=a[k][j];a[k]=a[k].map((x,t)=>mod(x-v*a[h][t]));}h++;}return h;}
const pair=(x,y,H)=>mod(x.reduce((s,t,i)=>s+t*y.reduce((u,v,j)=>u+H[i][j]*v,0),0));
const opposite=(H,s=1)=>Array.from({length:2*H.length},(_,i)=>Array.from({length:2*H.length},(_,j)=>i<H.length&&j<H.length?mod(s*H[i][j]):i>=H.length&&j>=H.length?mod(-s*H[i-H.length][j-H.length]):0));
function analyze(model,inputs,rows){
 const a=model==="864a1",c=model==="864c1";
 const blocks=inputs["relative38.json"].models[model].blocks;
 const widths=blocks.map(b=>b.storedWidth),n=widths.reduce((x,y)=>x+y,0);
 const embed=(i,r)=>widths.flatMap((w,j)=>i===j?r:Array(w).fill(0));
 const W=blocks.flatMap((b,i)=>b.unitImageBasis.map(r=>embed(i,r)));
 const axes=inputs["unramified55.json"].models.find(x=>x.model===model).blocks;
 const U=axes.flatMap((b,i)=>b.unramifiedIndices.map(j=>embed(i,Array.from({length:widths[i]},(_,k)=>Number(k===j)))));
 const big=inputs["hilbert61-matrices.json"].matrices[model],small=inputs["hilbert58.json"].fields;
 const H=[a?small[1].H:opposite(small[0].H),big[0],a?opposite(big[1],2):big[1]];
 const vi=a?[[0],[0],[0,14]]:[[0,4],[0],[0]];
 if(rank(W,n)!==17||rank(U,n)!==4||rank([...W,...U],n)!==18)throw Error("local bases");
 if(!rows.length)throw Error("empty inputs");
 const rwidth=rows[0].residue.length;
 for(const r of rows){
  if(r.blocks.length!==3||r.blocks.some((b,i)=>b.length!==widths[i]||b.some(v=>!Number.isInteger(v)||v<0||v>2)))throw Error("local row");
  if(r.residue.length!==rwidth||r.residue.some(v=>!Number.isInteger(v)||v<0||v>2))throw Error("residue row");
  if(r.blocks.some((b,i)=>vi[i].some(j=>b[j])))throw Error("nonordinary local valuation");
  if(a){const P=inputs["hilbert61-matrices.json"].physicalA1Basis;for(const z of [r.blocks[2].slice(0,14),r.blocks[2].slice(14)])if(rank([...P,z],14)!==8)throw Error("auxiliary-only");}
 }
 for(const x of rows)for(const y of rows)if(mod(H.reduce((s,h,i)=>s+pair(x.blocks[i],y.blocks[i],h),0)))throw Error("reciprocity failure");
 const X=rows.map(r=>r.blocks.flat()),F=rows.map(r=>r.residue);
 const l=rank([...U,...X],n)-4;
 const r0=rank([...W,...X],n)-17;
 const rho=rank([...W,...U,...X],n)-18;
 const epsilon=r0-rho;
 const combined=rank([...U.map(u=>[...u,...Array(rwidth).fill(0)]),...X.map((x,i)=>[...x,...F[i]])],n+rwidth)-4;
 if(epsilon<0||epsilon>1||combined<l||l>14||c&&epsilon)throw Error("rank bounds");
 return {model,ordinaryInputs:rows.length,projectedRank:l,ordinaryObstructionRank:r0,projectedObstructionRank:rho,epsilonLower:epsilon,globalCubeRankLower:combined,unramifiedClassRankLower:combined-l,selmerUpperConstant:15-rho-2*epsilon,gramChecks:rows.length**2};
}
function audit66(inputs){
 const models=[];let rejected=0;
 for(const model of ["864a1","864b1","864c1"]){
  const res=inputs["residue65.json"].models.find(x=>x.model===model);
  const rows=[{blocks:inputs["local36-tests.json"].models[model].referenceBlocks,residue:res.rows.map(x=>x.characters[0])},{blocks:inputs["global39-summary.json"].models[model].triadicRows,residue:res.rows.map(x=>x.characters[1])}];
  if(model==="864c1"){for(const row of rows){try{analyze(model,inputs,[row]);throw Error("accepted nonordinary");}catch(e){if(e.message!=="nonordinary local valuation")throw e;rejected++;}}models.push({model,ordinaryInputs:0,projectedRank:0,ordinaryObstructionRank:0,projectedObstructionRank:0,epsilonLower:0,globalCubeRankLower:0,unramifiedClassRankLower:0,selmerUpperConstant:15,gramChecks:0});continue;}
  if(!inputs["global39-summary.json"].models[model].ordinarySupportCertified)throw Error("missing historical support");
  const x=analyze(model,inputs,rows);if(x.projectedRank!==2||x.ordinaryObstructionRank!==1||x.projectedObstructionRank!==1||x.globalCubeRankLower!==2)throw Error("historical mismatch");models.push(x);
 }
 return {status:"PASS",models,nonordinaryRejected:rejected,newGlobalClasses:0};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
const inputs=Object.fromEntries(["relative38.json","unramified55.json","local36-tests.json","global39-summary.json","residue65.json","hilbert61-matrices.json","hilbert58.json"].map(p=>[p,read(p)]));
process.stdout.write(JSON.stringify(audit66(inputs),null,2)+'\n');
export {analyze};

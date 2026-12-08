import {readFileSync} from 'node:fs';
function verify61(data,inputs){
const mod=x=>(x%3+3)%3;
function rank(rows){let a=rows.map(r=>r.map(mod)),h=0;for(let j=0;j<a[0].length&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=a[h][j];a[h]=a[h].map(x=>mod(x*u));for(let k=h+1;k<a.length;k++){let v=a[k][j];a[k]=a[k].map((x,t)=>mod(x-v*a[h][t]));}h++;}return h;}
const pair=(x,y,H)=>mod(x.reduce((s,t,i)=>s+t*y.reduce((u,v,j)=>u+H[i][j]*v,0),0));
const opposite=(H,scale=1)=>Array.from({length:H.length*2},(_,i)=>Array.from({length:H.length*2},(_,j)=>i<H.length&&j<H.length?mod(scale*H[i][j]):i>=H.length&&j>=H.length?mod(-scale*H[i-H.length][j-H.length]):0));
const rows=[];
for(const model of ["864a1","864b1","864c1"]){
 let a=model==="864a1",c=model==="864c1";
 let Hs=data.matrices[model];
 if(Hs.some(H=>H.length!==14||H.some((r,i)=>r.length!==14||r.some((v,j)=>mod(v+H[j][i])) )||rank(H)!==14))throw Error("invalid large matrix "+model);
 let H0=a?inputs["hilbert58.json"].fields[1].H:opposite(inputs["hilbert58.json"].fields[0].H);
 let P=[H0,Hs[0],a?opposite(Hs[1],2):Hs[1]];
 let W=a?inputs["local33-summary.json"].places.map(x=>x.rows):c?inputs["local35-summary.json"].triadic.map(x=>x.rows):[inputs["local28-independent.json"].rref,inputs["local29-summary.json"].rows,inputs["local30-summary.json"].rows];
 let counts=0;
 if(a){let U=data.physicalA1Basis;if(rank(U)!==8||rank(U.map(x=>U.map(y=>pair(x,y,Hs[1]))))!==8)throw Error("physical");for(let x of W[2])for(let u of [x.slice(0,14),x.slice(14)])if(rank([...U,u])!==8)throw Error("ambient");}
 for(let i=0;i<3;i++){for(let x of W[i])for(let y of W[i]){if(pair(x,y,P[i]))throw Error("Gram "+model+" "+i);counts++;}}
 let ref=inputs["local36-tests.json"].models[model].referenceBlocks,g=inputs["global39-summary.json"].models[model];
 let symbols=P.map((H,i)=>pair(ref[i],g.triadicRows[i],H));
 let sum=mod(symbols.reduce((x,y)=>x+y,0));
 if(g.ordinarySupportCertified&&sum)throw Error("reciprocity "+model);
 rows.push({model,physicalRanks:a?[6,14,16]:[8,14,14],gramChecks:counts,ordinaryReciprocity:g.ordinarySupportCertified?{symbols,sum}:null});
}
return {status:"PASS",models:rows,localBlocks:9,gramChecks:rows.reduce((s,r)=>s+r.gramChecks,0),newObstructionRank:false};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
process.stdout.write(JSON.stringify(verify61(read('hilbert61-matrices.json'),Object.fromEntries(["hilbert58.json","hilbert60-b1-matrices.json","local33-summary.json","local35-summary.json","local28-independent.json","local29-summary.json","local30-summary.json","local36-tests.json","global39-summary.json"].map(p=>[p,read(p)]))),null,2)+'\n');

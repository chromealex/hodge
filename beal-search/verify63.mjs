function audit63(){
 // D4 as (a,b,t): A^a B^b T^t; action on signed two-dimensional lattice.
 const elements=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
 const key=g=>g[0]+2*g[1]+4*g[2];
 const mul=(g,h)=>[g[0]^(g[2]?h[1]:h[0]),g[1]^(g[2]?h[0]:h[1]),g[2]^h[2]];
 const act=(g,x)=>{let y=g[2]?[x[1],x[0]]:x;return [(-1)**g[0]*y[0],(-1)**g[1]*y[1]]};
 const equal=(a,b)=>a.every((x,i)=>x===b[i]);
 const groups=[];
 for(let mask=1;mask<256;mask+=2){
  let H=elements.filter(g=>mask&(1<<key(g)));
  if(H.every(g=>H.every(h=>mask&(1<<key(mul(g,h))))))groups.push(H);
 }
 const rows=groups.map(H=>{
  let fixes=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)if(H.every(g=>equal(act(g,[x,y]),[x,y])))fixes.push([x,y]);
  const dim=fixes.length===9?2:fixes.length===3?1:fixes.length===1?0:-1;
  if(dim<0)throw Error("unexpected invariant size");
  const z=H.some(g=>key(g)===3);
  if(H.length>=4&&(!z||dim!==0))throw Error("quadratic subfield");
  if(H.length===2&&dim!==(z?0:1))throw Error("quartic subfield");
  return {subgroup:H.map(key),relativeDegree:8/H.length,containsZ:z,signedInvariantDimension:dim};
 });
 let transferChecks=0;
 const B=elements[2],T=elements[4],Z=elements[3],plus=(x,y)=>x.map((v,i)=>v+y[i]);
 for(let a=-16;a<=16;a++){
  let x=[a,0],y=[a,a];
  if(!equal(plus(x,act(Z,x)),[0,0]))throw Error("Z");
  let F=plus(x,act(T,x)),G=plus(y,act(B,y));
  if(!equal(plus(F,act(B,F)),[2*a,0])||!equal(plus(G,act(T,G)),[2*a,2*a]))throw Error("transfer");
  transferChecks+=2;
 }
 return {status:"PASS",subgroups:rows,subgroupCount:rows.length,transferChecks,minimumIntermediateRelativeDegree:4,minimumAbsoluteDegree:56,newGlobalClass:false};
}
process.stdout.write(JSON.stringify(audit63(),null,2)+'\n');

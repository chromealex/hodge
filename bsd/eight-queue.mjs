function plan(s11,s14){
 const controls=s14.summary.controlEightDescent.map(r=>r.n),ns=new Set([17,41,...controls]),rows=[];
 if(controls.length!==16||new Set(controls).size!==16||s14.summary.controlEightDescent.some(r=>r.analyticV2!==4||r.provedV2Lower!==4||r.neededSelmerLevel!==8))throw Error("unexpected target queue");
 for(const r of s11.rows){
  if(!ns.has(r.n))continue;
  const kind=r.n===17?"nondegenerate_control":r.n===41?"rank_two_control":"rank_zero_target";
  if(r.covers.length!==2||r.pairingRank!==(r.n===17?2:0))throw Error("invalid basis");
  for(let i=0;i<2;i++){
   const c=r.covers[i],f=c.coefficients.map(BigInt);
   if(f.length!==5||f[4]===0n||f[0]===0n)throw Error("quartic degree or root at zero");
   const [e,d,z,b,a]=f,I=12n*a*e-3n*b*d+z*z,J=72n*a*z*e+9n*b*z*d-27n*a*d*d-27n*b*b*e-2n*z*z*z;
   const [x,y]=c.jacobianScale.map(BigInt);
   if(I<=0n||J!==0n||String(I)!==c.I||27n*I*y**4n!==BigInt(r.n)**2n*x**4n)throw Error("quartic Jacobian mismatch");
   rows.push({n:r.n,basis:i+1,kind,ds:c.ds,coefficients:c.coefficients})
  }
 }
 if(rows.length!==36)throw Error("incomplete quartic queue");
 return {targets:controls,caseCount:rows.length,cases:rows}
}

function magmaInput(queue){
 return "cases := [\n"+queue.cases.map(r=>`<${r.n},${r.basis},[${r.coefficients.join(",")} ]>`).join(",\n")+"\n];\n"
}

function audit(queue,log){
 const rows=new Map(queue.cases.map(r=>[`${r.n}/${r.basis}`,{...r,four:null,eight:[],done:false}]));
 let active=null,ended=false,started=false;
 const integer=s=>{const n=Number(s);if(!Number.isSafeInteger(n)||n<0)throw Error("invalid count");return n};
 for(const raw of log.split(/\r?\n/)){
   const l=raw.trim();
   if(!l.startsWith("BSD8 "))continue;
   if(ended)throw Error("marker after completion");
   if(l==="BSD8 START"){
     if(started||active)throw Error("duplicate start");started=true;continue
   }
   if(!started)throw Error("missing start");
   if(l==="BSD8 COMPLETE"){
     if(active||[...rows.values()].some(r=>!r.done))throw Error("incomplete external run");
     ended=true;continue
   }
   let m;
   if((m=/^BSD8 BEGIN (\d+) (\d+)$/.exec(l))){
     if(active)throw Error("overlapping case");
     active=rows.get(`${m[1]}/${m[2]}`);
     if(!active||active.done||active.four!==null)throw Error("unexpected or repeated case");
   }else if((m=/^BSD8 FOUR (\d+)$/.exec(l))){
     if(!active||active.four!==null)throw Error("unexpected FOUR");
     active.four=integer(m[1]);
   }else if((m=/^BSD8 EIGHT (\d+) (\d+)$/.exec(l))){
     if(!active||active.four===null||integer(m[1])!==active.eight.length+1||active.eight.length>=active.four)throw Error("missing or duplicate child");
     active.eight.push(integer(m[2]));
   }else if((m=/^BSD8 END (\d+) (\d+)$/.exec(l))){
     if(!active||active.n!==integer(m[1])||active.basis!==integer(m[2])||active.four===null||active.eight.length!==active.four)throw Error("incomplete case");
     active.done=true;active=null
   }else throw Error("unrecognized external marker: "+l)
 }
 if(!started||!ended)throw Error("external run has not completed");
 const cases=[...rows.values()].map(({n,basis,kind,four,eight})=>({n,basis,kind,four,eight,totalEight:eight.reduce((a,b)=>a+b,0)}));
 for(const r of cases){
   if(r.kind==="nondegenerate_control"&&r.four!==0)throw Error("E17 control mismatch");
   if(r.kind==="rank_two_control"&&(r.four===0||r.totalEight===0))throw Error("E41 control mismatch");
   if(r.kind==="rank_zero_target"&&r.four===0)throw Error("Stage 10 lifting contradiction for "+r.n);
 }
 const targets=queue.targets.map(n=>{
   const r=cases.filter(x=>x.n===n);
   const zero=r.filter(x=>x.totalEight===0).length;
   // For finite Sha[2] of dimension two the perfect alternating pairing forces equal cyclic exponents.
   // If a nonzero basis class is not in 4Sha[8], e<=2. A second nonzero class surviving would contradict this.
   const status=zero===2?"exact_order_16":zero===0?"order_at_least_64":"inconsistent_requires_review";
   return {n,basisFour:r.map(x=>x.four),basisEight:r.map(x=>x.totalEight),status}
 });
 return {externalCases:cases.length,exactOrder16:targets.filter(x=>x.status==="exact_order_16").length,orderAtLeast64:targets.filter(x=>x.status==="order_at_least_64").length,inconsistent:targets.filter(x=>x.status==="inconsistent_requires_review").map(x=>x.n),targets};
}

function selftest(queue){
 const mock=(mode)=>{
   const lines=["BSD8 START"];
   for(const r of queue.cases){
     const f=r.n===17?0:2;
     lines.push(`BSD8 BEGIN ${r.n} ${r.basis}`,`BSD8 FOUR ${f}`);
     for(let j=1;j<=f;j++)lines.push(`BSD8 EIGHT ${j} ${r.n===41?1:r.n===113&&mode==="survives"?1:r.n===113&&mode==="mixed"&&r.basis===1?1:0}`);
     lines.push(`BSD8 END ${r.n} ${r.basis}`);
   }
   lines.push("BSD8 COMPLETE");return lines.join("\n")
 };
 const a=audit(queue,mock("zero")),b=audit(queue,mock("survives")),c=audit(queue,mock("mixed"));
 if(a.exactOrder16!==16||b.exactOrder16!==15||b.orderAtLeast64!==1||c.inconsistent.join(",")!=="113")throw Error("classification test");
 for(const log of [mock("zero").replace("BSD8 COMPLETE",""),mock("zero").replace("BSD8 EIGHT 1 1\n",""),mock("zero").replace("BSD8 BEGIN 41 1","BSD8 BEGIN 17 1"),mock("zero").replace("BSD8 FOUR 0","BSD8 FOUR 1")]){
   let refused=false;try{audit(queue,log)}catch{refused=true}if(!refused)throw Error("malformed external log accepted")
 }
 return true
}

export {plan,magmaInput,audit,selftest};

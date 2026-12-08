// Integral cyclic group-ring identities and norm decompositions; synthetic regular representations only.
function verify(){
 const ok=(v,m)=>{if(!v)throw Error(m)};
 let rows=[],checks=0;
 for(const p of [3,5,13])for(let n=1;n<=(p===13?2:3);n++){
   const M=p**n,mm=BigInt(M),mod=x=>(x%mm+mm)%mm;
   const shift=(v,k)=>v.map((_,i)=>v[(i-k+M)%M]);
   const sum=v=>v.reduce((a,b)=>a+b,0n);
   const dot=(u,v)=>u.reduce((a,b,i)=>a+b*v[i],0n);
   const D=v=>{let z=Array(M).fill(0n);for(let j=0;j<M;j++){const w=shift(v,j);for(let i=0;i<M;i++)z[i]+=BigInt(j)*w[i]}return z};
   let row={p,n,M,cases:0};
   for(let seed=1;seed<=8;seed++){
     const y=Array.from({length:M},(_,i)=>BigInt(((i*i+17*i*seed+13*seed)%97)-48));
     const z=shift(y,1).map((v,i)=>v-y[i]),trace=sum(y),dz=D(z);
     ok(sum(z)===0n,"trace zero");checks++;
     ok(dz.every((v,i)=>v===mm*y[i]-trace),"group ring identity");checks++;
     ok(dz.every(v=>mod(v)===mod(-trace)),"derived congruence");checks++;
     const q=y.map(v=>mm*v-trace);
     ok(sum(q)===0n,"canonical primitive trace zero");checks++;
     ok(shift(q,1).every((v,i)=>v-q[i]===mm*z[i]),"primitive equation");checks++;
     ok(dot(q,q)+mm*trace*trace===mm*mm*dot(y,y),"orthogonal height decomposition");checks++;
     const t=BigInt(seed),y2=y.map(v=>v+t);
     ok(shift(y2,1).every((v,i)=>v-y2[i]===z[i])&&sum(y2)===trace+mm*t,"invariant ambiguity");checks++;
     // Projection to the preceding quotient: trace sums along fibers.
     if(n>1){let m=M/p,small=Array(m).fill(0n),smallZ=Array(m).fill(0n);for(let i=0;i<M;i++){small[i%m]+=y[i];smallZ[i%m]+=z[i]}
      ok(small.every((v,i)=>small[(i+m-1)%m]-v===smallZ[i])&&sum(small)===trace,"compatible projection");checks++;}
     row.cases++;
   }
   rows.push(row);
 }
 return {status:"PASS",checks,rows,actualHeegnerClassesComputed:false,archimedeanComparisonProved:false};
}
console.log(JSON.stringify(verify(),null,2));

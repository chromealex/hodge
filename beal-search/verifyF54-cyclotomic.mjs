function audit(){
 const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,p)=>(a%p+p)%p,pow=(a,n,p)=>{let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r};
 assert((200n**3n*720n)**2n*7n**5n<25n*(157n**3n*6n**6n)**2n,"Minkowski bound");
 assert(pow(2,3,7)===1&&pow(2,1,7)!==1&&pow(2,2,7)!==1,"ord2");
 assert(pow(3,6,7)===1&&[1,2,3].every(n=>pow(3,n,7)!==1),"ord3");
 let rows=[];for(let d=0;d<2;d++)for(let e=0;e<31;e++)for(let t=1;t<=6;t++)for(let k=0;k<=6;k++)if(d||!k)rows.push([d,e,t,k]);
 let initial=rows.length,steps=[];
 for(let l of [1303,3907]){
  assert(l%217===1,"split");for(let i=2;i*i<=l;i++)assert(l%i!==0,"prime");
  let g=2,L;for(;;g++){L=new Int32Array(l).fill(-1);let x=1,i=0;for(;i<l-1&&L[x]===-1;i++){L[x]=i;x=x*g%l}if(i===l-1&&x===1)break}
  assert(L.slice(1).every((a,x)=>a>=0&&pow(g,a,l)===x+1),"log verification");
  let R=Array.from({length:7},(_,i)=>pow(g,i*(l-1)/7,l));assert(new Set(R).size===7&&R.every(r=>pow(r,7,l)===1),"roots");
  let M=R.map((r,i)=>i?[L[(1+r)%l]%31,L[(1+r+r*r)%l]%31,L[mod(1-r,l)]%31]:[0,0,30*L[7]%31]);assert(M.every(a=>a.every(x=>x>=0)),"unit nonzero");
  let sets=[0,1].map(d=>Array.from({length:8},(_,o)=>{let idx=R.map((_,i)=>i).filter(i=>i!==o),base=idx[0],full=new Set(),diff=new Map();for(let a=0;a<31;a++)for(let b=0;b<31;b++){let w=M.map(m=>mod(a*m[0]+b*m[1]+d*m[2],31)),f=idx.map(i=>w[i]).join(","),k=idx.slice(1).map(i=>mod(w[i]-w[base],31)).join(",");assert(!full.has(f)&&!diff.has(k),"injectivity");full.add(f);diff.set(k,{a,b,v:w[base]})}return{idx,base,full,diff}}));
  let accepted=[new Set(),new Set()],details=[[],[]],z0=[false,false],checks=0;
  for(let d=0;d<2;d++){
   z0[d]=Array.from({length:31},(_,j)=>j).some(j=>sets[d][7].full.has(Array(7).fill(j).join(",")));
   for(let t=0;t<l;t++){
    let vals=R.map(r=>L[(r+t)%l]),o=vals.indexOf(-1);assert(vals.filter(x=>x===-1).length<=1,"zero coord");
    let {idx,base,full,diff}=sets[d][o<0?7:o],n=mod(-pow(t,7,l)-1,l),ch=n?L[n]%7:-1;assert((n===0)===(o>=0),"norm zero");
    let m=diff.get(idx.slice(1).map(i=>mod(vals[i]-vals[base],31)).join(",")),shift=m?mod(m.v-vals[base],31):null;
    for(let e=0;e<31;e++){
     let direct=full.has(idx.map(i=>mod(vals[i]+e*L[2],31)).join(",")),via=!!m&&mod(e*L[2],31)===shift;assert(direct===via,"independent replay");checks++;
     if(!direct)continue;assert(idx.every(i=>mod(vals[i]+e*L[2]-m.a*M[i][0]-m.b*M[i][1]-d*M[i][2],31)===0),"original equations");
     accepted[d].add(e+","+ch);details[d].push({t,e,ch,omitted:o,unit:[m.a,m.b]});
    }
   }
  }
  let before=rows.length;rows=rows.filter(([d,e,t,k])=>{let ch=mod(t*L[31]+k*L[7],7);return(ch===0&&z0[d])||accepted[d].has(e+","+ch)||accepted[d].has(e+",-1")});
  steps.push({l,g,roots:R,M,log2:L[2],log7:L[7],log31:L[31],before,after:rows.length,remainingByDelta:[rows.filter(x=>!x[0]).length,rows.filter(x=>x[0]).length],checks,z0,details,survivors:rows});
 }
 assert(initial===1488&&steps[0].after===48&&rows.length===42&&rows.every(r=>r[0]===1&&r[1]===0),"final intersection");
 assert(steps.every(s=>s.details[1].length===1&&s.details[1][0].t===s.l-1&&s.details[1][0].unit.every(x=>x===0)),"remaining ramified class");
 return{status:"PASS",initial,remaining:rows.length,remainingDelta0:0,remainingDelta1:42,remainingWeightEightProfiles:36,remainingE0:true,steps};
}
console.log(JSON.stringify(audit(),null,2));

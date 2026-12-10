// Finite probability and spectral controls; no interacting Wilson simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 let seed=8101;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const pop=x=>{let n=0;while(x){n++;x&=x-1}return n};
 const chi=(mask,x)=>1-2*(pop(mask&x)%2);
 const partitions=n=>{let a=[[ ] ];for(let i=0;i<n;i++){let b=[];for(const p of a){b.push([...p,[i]]);for(let j=0;j<p.length;j++)b.push(p.map((q,k)=>k===j?[...q,i]:q));}a=b;}return a;};
 const cumulant=(mask,mom)=>{const ids=Array.from({length:pop(mask)},(_,i)=>i),pos=[];for(let i=0;i<32;i++)if(mask&(1<<i))pos.push(i);let v=0;for(const p of partitions(ids.length)){let a=1;for(let j=1;j<p.length;j++)a*=-j;for(const q of p){const s=q.reduce((u,j)=>u|(1<<pos[j]),0);a*=mom[s];}v+=a;}return v;};
 for(let k=2;k<=7;k++){
  const N=2**k,F=N-1,r=.2;
  for(const s of [.5,.9,.99,.9999]){
   const row=Array.from({length:N},(_,x)=>r*(x===0?1:0)+(s-r)*(chi(F,x)===1?2/N:0)+(1-s)/N);
   near(row.reduce((a,b)=>a+b,0),1,"Markov row");for(const v of row)ok(v>0,"strict positivity");
   for(let A=0;A<N;A++)near(row.reduce((a,b,x)=>a+b*chi(A,x),0),A===0?1:A===F?s:r,"Walsh eigenvalue");
   const word=(masks,ts,slow)=>{let state=0,v=1;for(let j=masks.length-1;j>=0;j--){state^=masks[j];if(j)v*=Math.pow(state===0?1:state===F?slow:r,ts[j-1]);}return state===0?v:0;};
   for(let j=0;j<500;j++){let len=1+Math.floor(rng()*(2*k-1)),masks=Array.from({length:len},()=>1<<Math.floor(rng()*k)),ts=Array.from({length:len-1},()=>Math.floor(6*rng()));near(word(masks,ts,s),word(masks,ts,r),"all lower order moments");}
   for(let t=1;t<=20;t++){let masks=[...Array.from({length:k},(_,i)=>1<<i),...Array.from({length:k},(_,i)=>1<<i)],ts=Array(2*k-1).fill(0);ts[k-1]=t;near(word(masks,ts,s),s**t,"parity product correlation");}
   for(let A=1;A<N;A++){let b=0;for(let i=0;i<k-1;i++)b+=((A>>i)^(A>>(i+1)))&1;const e=2*b+2*(1-s)*pop(A)/k;if(A===F)near(e,2*(1-s),"local parity rate");else ok(e>=2,"local proper modes fast");}
  }
 }
 for(let trial=0;trial<40;trial++){
  const n=2+Math.floor(rng()*5),l=1+Math.floor(rng()*(n-1)),all=(1<<n)-1,L=(1<<l)-1,R=all^L,weights=Array.from({length:5},()=>rng()+.1),norm=weights.reduce((a,b)=>a+b,0),samples=Array.from({length:5},()=>Array.from({length:n},()=>2*rng()-1));
  const mom=Array.from({length:1<<n},(_,mask)=>samples.reduce((s,x,j)=>s+weights[j]*x.reduce((p,v,i)=>p*((mask>>i&1)?v:1),1)/norm,0));
  const cs=mom.map((_,m)=>m?cumulant(m,mom):0),p=partitions(n);
  let mixed=0;for(const blocks of p){if(blocks.some(q=>q.some(i=>i<l)&&q.some(i=>i>=l))){mixed+=blocks.reduce((a,q)=>a*cs[q.reduce((s,i)=>s|(1<<i),0)],1);}}
  near(mixed,mom[all]-mom[L]*mom[R],"crossing cumulant formula");
 }
 for(let i=0;i<1000;i++){
  const a=2*rng()-1,b=2*rng()-1,s=2*rng()-1,t=2*rng()-1;
  near(Math.exp(s*a)*Math.exp(t*b),Math.exp(s*a+t*b),"source algebra");
  const x=10*rng();ok(Math.expm1(x)<=x*Math.exp(x)+1e-12,"pressure-to-covariance");
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));

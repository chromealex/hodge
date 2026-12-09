function verifyAR68(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 const pow=(a,n,m)=>{let b=1;a=mod(a,m);while(n){if(n%2)b=mod(b*a,m);a=mod(a*a,m);n=Math.floor(n/2)}return b};
 function charTable(l){const v=Array(l).fill(-1);v[0]=0;for(let i=1;i<l;i++)v[i*i%l]=1;return v}
 function trace(d,a,z,l,v){let a4=mod(-3*d*a*z,l),a6=mod(d*(d*z**3+a**3),l),t=0;for(let x=0;x<l;x++)t-=v[mod(x**3+a4*x+a6,l)];return t}
 function projective(d,l,v){const S=new Set();for(let t=0;t<=l;t++){const a=t===l?1:t,z=t===l?0:1,w=mod(d*z**3-a**3,l);const u=w?trace(d,a,z,l,v):l+1;S.add(mod(u,11));S.add(mod(-u,11));if(S.size===11)break}return [...S].sort((a,b)=>a-b)}
 function exhaustive(d,l,v){const S=new Set();const P=new Set(Array.from({length:l},(_,i)=>pow(i,11,l)));for(let a=0;a<l;a++)for(let z=0;z<l;z++){if(!a&&!z)continue;const w=mod(d*z**3-a**3,l);if(!P.has(w))continue;const u=w?trace(d,a,z,l,v):l+1;S.add(mod(u,11));S.add(mod(-u,11));}return [...S].sort((a,b)=>a-b)}
 let endpointChecks=0,projectiveChecks=0,cmTraceChecks=0,crtChecks=0,scaleChecks=0,heckeToyChecks=0;
 const informative=[],samples=[];
 for(let l=7;l<=1000;l++)if(l!==11&&prime(l)){
   const v=charTable(l),sets=[5,25].map(d=>projective(d,l,v));
   assert(sets[0].join(",")===sets[1].join(","),"different projective sets");
   if(sets[0].length<11)informative.push(l);
   if(l<=43)for(const d of [5,25]){assert(projective(d,l,v).join(",")===exhaustive(d,l,v).join(","),"projective vs full");projectiveChecks++}
   const tr=[];
   for(let i=0;i<2;i++){const d=[5,25][i],a=trace(d,-1,0,l,v);tr.push(a);assert(sets[i].includes(mod(a,11)),"boundary survives");endpointChecks++;if(l%3===2){assert(a===0,"CM inert trace");cmTraceChecks++}}
   if([7,13,17,19,23,67].includes(l))samples.push({l,E5:tr[0],E25:tr[1]});
 }
 assert(informative.join(",")==="7,13,17,19,23","informative primes through 1000");
 assert(samples[0].E5===-1&&samples[0].E25===-5,"distinct residual traces");
 for(let l=1;l<33;l++)if(gcd(l,33)===1){const possible=l%3===1?l%11===1:l%11===10;assert(possible===(l===1||l===32),"CRT");crtChecks++}
 const charts={1:[[2,4],[10,10],[30,4],[108,10]],2:[[61,10],[63,4],[101,4],[102,10]]};
 const rows=[];
 for(let r=1;r<=330;r++)if(gcd(r,330)===1||r===5){
  const s=r%3,k=(r-s)/3,counts={4:0,10:0},special=[];
  for(const [t,j] of charts[s])for(let c=1;c<121;c++)if(c%11){
    const F=mod(pow(c,r,121)*pow(5,k,121),121),n=mod(pow(F,3,121)*(pow(5,s,121)-pow(t,3,121)),121);
    if(n===1||n===120){counts[j]++;if(r===5)special.push([t,c,j,n===1?1:-1])}scaleChecks++;
  }
  if(r===5)assert(counts[4]===10&&counts[10]===0,"r=5 CM restriction");else assert(counts[4]===4&&counts[10]===4,"unit exponent residue counts");
  rows.push({r,counts,...(r===5?{special}:{})});
 }
 // Toy simultaneous diagonal Hecke data; zero root multiplicity counts matches or cancellations.
 for(const table of [[[0,0],[1,0],[0,2]],[[0,0],[1,1],[1,10]],[[1,0],[0,1],[2,2]]]){
  const common=table.filter(a=>a.every(x=>x===0)).length;
  for(let w=0;w<11;w++){const mult=table.filter(([a,b])=>mod(a+w*b,11)===0).length;assert(mult>=common,"Hecke bound");heckeToyChecks++}
 }
 return {status:"PASS_EXACT_AR68",endpointChecks,projectiveChecks,cmTraceChecks,crtChecks,scaleChecks,heckeToyChecks,informative,samples,exponentResidues:rows.length,r5:rows.find(x=>x.r===5),otherExponentCounts:[4,4]};
}
console.log(JSON.stringify(verifyAR68(),null,2));

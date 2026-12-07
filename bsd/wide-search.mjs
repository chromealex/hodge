import {gcd,kernels,sqrtInt,trianglePoint,reducePoint} from "./triangle.mjs";

function support(n){
 if(!Number.isSafeInteger(n)||n<1||n>100000)throw Error("n outside range");
 const out=[2];let v=n;if(v%2===0){v/=2;if(v%2===0)throw Error("not squarefree")}
 for(let p=3;p*p<=v;p+=2)if(v%p===0){out.push(p);v/=p;if(v%p===0)throw Error("not squarefree")}
 if(v>1)out.push(v);return out
}

function mask(v,ps){
 if(v===0n)throw Error("zero squareclass");
 let bits=v<0n?1n:0n;if(v<0n)v=-v;
 for(let i=0;i<ps.length;i++){const p=BigInt(ps[i]);while(v%p===0n){bits^=1n<<BigInt(i+1);v/=p}}
 const r=sqrtInt(v);if(r*r!==v)throw Error("unexpected prime support");return bits
}

function pointMask(n,ps,p){
 const [a,b,c]=p.map(BigInt),N=BigInt(n);
 if(b<=0n||c*c!==a*a*a-N*N*a*b**4n)throw Error("invalid curve point");
 const t=a===0n?-N*N:a,u=a===N*b*b?2n*N*N:a-N*b*b;
 return mask(t,ps)|(mask(u,ps)<<BigInt(ps.length+1))
}

function insert(basis,x){
 while(x){const j=x.toString(2).length-1;if(basis[j]===undefined){basis[j]=x;return 1}x^=basis[j]}return 0
}

function rankOf(n,points){
 const ps=support(n),basis=[];
 let rank=0;
 for(const p of [[0,1,0],[n,1,0],...points])rank+=insert(basis,pointMask(n,ps,p));
 return rank-2
}

function census(s6,s3,s4,limit=8000){
 if(!Number.isInteger(limit)||limit<2||limit>8000)throw Error("limit outside range");
 const ns=s6.selmerTwoCentralZero,known=new Map([...s3.witnesses,...s4.curves].map(r=>[r.n,r.points]));
 if(known.size!==53||ns.length!==3453||[...known.keys()].some(n=>!ns.includes(n)))throw Error("source census mismatch");
 const map=new Map(ns.map(n=>{
   const points=(known.get(n)||[]).map(p=>p.slice()),rank=rankOf(n,points);
   if(known.has(n)&&rank!==2)throw Error("old witness mismatch");
   return [n,{n,points,rank,uv:[],seed:known.has(n)}]
 }));
 const k=kernels(2*limit);let visited=0,matched=0,newRankTwo=0;
 for(let u=2;u<=limit;u++)for(let v=1;v<u;v++){
   // The kernel product is <=u^4<2^53; reject irrelevant n before gcd.
   const a=k[u-v],b=k[u+v],n=k[u]*k[v]*a*b/(a%2===0&&b%2===0?4:1);
   const item=map.get(n);
   if(!item||item.rank===2)continue;
   if(gcd(u,v)!==1)continue;
   matched++;
   const p=reducePoint(trianglePoint(n,u,v)),rank=rankOf(n,[...item.points,p]);
   if(rank>item.rank){if(rank!==item.rank+1||rank>2)throw Error("invalid rank jump");item.rank=rank;item.points.push(p);item.uv.push([u,v]);if(rank===2)newRankTwo++}
 }
 // Number of coprime pairs, computed separately by Euler's totient sieve.
 const phi=Uint32Array.from({length:limit+1},(_,i)=>i);
 for(let p=2;p<=limit;p++)if(phi[p]===p)for(let j=p;j<=limit;j+=p)phi[j]-=phi[j]/p;
 for(let j=2;j<=limit;j++)visited+=phi[j];
 const rows=[...map.values()],dist={0:0,1:0,2:0};
 for(const r of rows){dist[r.rank]++;if(rankOf(r.n,r.points)!==r.rank)throw Error("stored rank mismatch");for(let i=0;i<r.uv.length;i++)if(JSON.stringify(reducePoint(trianglePoint(r.n,...r.uv[i])))!==JSON.stringify(r.points[i]))throw Error("triangle replay")}
 if(dist[2]!==known.size+newRankTwo)throw Error("census mismatch");
 return {summary:{limit,candidates:ns.length,coprimePairs:visited,matchedUnresolvedPairs:matched,previousRankTwo:known.size,newRankTwo,totalRankTwo:dist[2],rankAtLeastOneOnly:dist[1],noIndependentPointYet:dist[0]},rows};
}

function selftest(){
 const a=rankOf(34,[["153","2","867"],["289","2","4335"]]);if(a!==2||rankOf(34,[])!==0)throw Error("rank regression");
 const k=kernels(100);for(let n=1;n<=100;n++){let d=1;for(let j=1;j*j<=n;j++)if(n%(j*j)===0)d=j;if(k[n]!==n/(d*d))throw Error("kernel oracle")}
 if(rankOf(6,[reducePoint(trianglePoint(6,2,1))])!==1)throw Error("triangle regression");
 let refused=false;try{rankOf(34,[["1","1","1"]])}catch{refused=true}if(!refused)throw Error("invalid point accepted");
 return true
}

export {census,rankOf,selftest};

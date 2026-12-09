// AR45 exact finite certificate replay.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m,abs=x=>x<0n?-x:x;
 const digits=(n,m,d)=>Array.from({length:d},()=>{const v=n%m;n=Math.floor(n/m);return v});
 function norm(a){const n=a.length,M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(a[(i-j+n)%n])*(i<j?2n:1n)));let prev=1n,sgn=1n;for(let k=0;k<n-1;k++){if(M[k][k]===0n){const j=M.findIndex((r,i)=>i>k&&r[k]!==0n);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}const p=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let v=p*M[i][j]-M[i][k]*M[k][j];assert(v%prev===0n,"exact division");M[i][j]=v/prev}M[i][k]=0n}prev=p}return sgn*M[n-1][n-1]}
 const fact=n=>{let v=1n;for(let i=2n;i<=n;i++)v*=i;return v};
 const D=7n**7n*2n**6n;assert(D===52706752n&&7260n**2n>D&&200n**3n*fact(7n)*7260n<92n*157n**3n*7n**7n,"Minkowski bound");
 const witnesses=[[2,[0,-1,0,0,0,0,0]],[3,[1,0,-1,0,0,0,0]],[5,[-1,0,-1,0,0,0,0]],[7,[1,0,0,-1,0,0,0]],[11,[1,0,-1,0,0,0,-1]],[13,[-1,0,0,-1,0,-1,0]],[17,[-1,0,0,0,-1,0,0]],[19,[1,0,0,0,-1,-1,0]],[23,[-1,0,-1,0,0,-1,0]],[31,[1,0,0,0,0,-1,0]],[37,[1,0,0,-1,-1,0,0]],[41,[-1,0,0,0,0,-1,-1]],[47,[1,0,0,0,-1,1,-1]],[53,[-1,-1,0,0,0,0,-1]],[59,[1,1,-1,0,-1,0,0]],[61,[1,-1,-1,0,0,0,0]],[67,[-1,-1,0,-1,0,0,0]],[73,[-1,0,0,-1,0,0,-1]],[79,[1,-1,0,0,0,0,-1]],[83,[-1,0,-1,-1,0,0,0]],[89,[-1,1,-1,0,-1,0,0]]];
 const poly=d=>[-2,...Array(d-1).fill(0),1];
 function rem(a,f,l){a=a.map(x=>mod(x,l));const d=f.length-1;while(a.length>d){const x=a.pop(),i=a.length-d;for(let j=0;j<d;j++)a[i+j]=mod(a[i+j]-x*f[j],l)}return a}
 const ideals=[];let factorTests=0;
 for(let l=2;l<=91;l++){if(Array.from({length:l-2},(_,i)=>i+2).some(p=>p*p<=l&&l%p===0))continue;for(let d=1;l**d<=91;d++)for(let n=0;n<l**d;n++){const f=[...digits(n,l,d),1];factorTests++;if(!rem(poly(7),f,l).every(x=>x===0))continue;let ok=true;for(let e=1;e<=Math.floor(d/2)&&ok;e++)for(let k=0;k<l**e;k++)if(rem(f,[...digits(k,l,e),1],l).every(x=>x===0)){ok=false;break}if(ok)ideals.push({l,d,f,norm:l**d})}}
 assert(ideals.length===21&&witnesses.length===21,"complete small ideal list");for(const [l,a] of witnesses){const I=ideals.filter(I=>I.norm===l);assert(I.length===1&&abs(norm(a))===BigInt(l)&&rem(a,I[0].f,l).every(x=>x===0),"principal witness "+l)}
 const EPS=[[-1,1,0]],US=[[1,1,0,0,-1,0,0],[-1,0,0,0,-1,-1,-1],[-1,1,0,-1,0,0,-1]];assert([...EPS,...US].every(a=>abs(norm(a))===1n),"unit norms");
 function ring(m,f){const d=f.length-1,one=[1,...Array(d-1).fill(0)],key=a=>a.join(",");function red(a){a=a.map(v=>mod(v,m));while(a.length>d){const c=a.pop(),i=a.length-d;for(let j=0;j<d;j++)a[i+j]=mod(a[i+j]-c*f[j],m)}while(a.length<d)a.push(0);return a}function mul(a,b){const r=Array(2*d-1).fill(0);for(let i=0;i<d;i++)for(let j=0;j<d;j++)r[i+j]+=a[i]*b[j];return red(r)}function pow(a,e){e=BigInt(e);let r=one;while(e){if(e&1n)r=mul(r,a);e>>=1n;if(e)a=mul(a,a)}return r}return{m,d,key,one,red,mul,pow,t:red([0,1])}}
 const es=Array.from({length:7},(_,e)=>[e]),ab=Array.from({length:27},(_,i)=>[Math.floor(i/9),Math.floor(i/3)%3,i%3]),twist=(R,U,e)=>U.reduce((v,u,i)=>R.mul(v,R.pow(R.red(u),e[i])),R.one);
 let powerBases=0,liftChecks=0,unitChecks=0,scalarPairs=0,labelTests=0;
 function full(q,d,U,labels){const R=ring(q*q,poly(d)),ps=new Map();for(let i=0;i<q**d;i++){const a=digits(i,q,d),x=R.pow(a,q);ps.set(R.key(x),x);powerBases++;assert(R.key(x)===R.key(R.pow(a.map((x,j)=>x+q*(j+1)),q)),"lift invariance");liftChecks++}return {R,sets:labels.map((e,i)=>{const u=twist(R,U,e);if(i){assert(!ps.has(R.key(u)),"unit independence");unitChecks++}return new Set([...ps.values()].map(v=>R.key(R.mul(u,v))))})}}
 const D3=full(3,7,US,ab),D7=full(7,3,EPS,es);
 function allowed(D,s,x,j){const a=D.R.pow(D.R.t,s);a[0]=mod(a[0]-x,D.R.m);return D.sets[j].has(D.R.key(a))}
 const rows=[];for(let s=1;s<21;s++){if(s%3===0||s%7===0)continue;let labels=es.flatMap(([e])=>ab.map((a,j)=>[e,j]));const steps=[];for(const m of [9,49]){const admitted=new Set();for(let x=0;x<m;x++)for(let y=0;y<m;y++){if(mod(Number(BigInt(x)**3n%BigInt(m))+Number(BigInt(y)**7n%BigInt(m))-Number(2n**BigInt(s)%BigInt(m)),m))continue;scalarPairs++;for(let e=0;e<7;e++)if(m===9||allowed(D7,s,x,e))for(let j=0;j<27;j++)if(m===49||allowed(D3,s,y,j)){admitted.add(e*27+j);labelTests++}}labels=labels.filter(([e,j])=>admitted.has(e*27+j));steps.push(labels.length)}rows.push({s,steps,labels:labels.map(([e,j])=>[e,...ab[j]])})}
 assert(rows.map(r=>r.steps.join(",")).join(";")==="7,1;0,0;0,0;0,0;0,0;0,0;7,1;0,0;0,0;7,0;0,0;0,0","joint table");
 assert(rows.filter(r=>r.labels.length).map(r=>r.s).join(",")==="1,11","two surviving residues");
 assert(rows.find(r=>r.s===11).labels[0].join(",")==="2,1,2,1","s11 label");
 // Independent exact test in all three linear factors of T^3-2 modulo 43.
 const l=43,roots=Array.from({length:l},(_,i)=>i).filter(i=>i**3%l===2);
 assert(roots.length===3&&new Set(roots).size===3,"split cubic");
 const powers=new Set(Array.from({length:l},(_,i)=>Number(BigInt(i)**7n%43n)));
 let x43=[];for(let x=0;x<43;x++){if(roots.every(t=>{const target=mod(Number(BigInt(t)**11n%43n)-x,43),unit=mod((t-1)**2,43);return [...powers].some(b=>unit*b%43===target)}))x43.push(x)}
 assert(x43.length===0,"s11 excluded at43");
 const row1=rows.find(r=>r.s===1);assert(row1.labels[0].join(",")==="1,1,2,0","surviving label");
 // The trivial point satisfies the surviving label in the tested local rings.
 assert(allowed(D3,1,1,15)&&allowed(D7,1,1,1),"trivial point persists");
 const d=7,p=3;assert((p-1)*(d-1)/2===6,"genus");
 return {status:"PASS",minkowskiBound:92,primeIdeals:ideals.length,factorTests,principalWitnesses:witnesses.length,unitNorms:[...EPS,...US].map(a=>String(norm(a))),unitChecks,powerBases,liftChecks,scalarPairs,labelTests,rows,roots43:roots,x43,surviving:[1],genus:6};
}
console.log(JSON.stringify(verify(),null,2));

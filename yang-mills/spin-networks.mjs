export function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

export function Q(n,d=1n){if(typeof n!=="bigint"||typeof d!=="bigint"||d===0n)throw Error("invalid rational");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}

export function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

export function neg(a){return [-a[0],a[1]]}

export function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}

export function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}

export function eq(a,b){return a[0]*b[1]===b[0]*a[1]}

export function labels(ns){if(!Array.isArray(ns)||ns.length>64||ns.some(n=>!Number.isSafeInteger(n)||n<0||n>4096)||ns.reduce((s,n)=>s+n,0)>4096)throw Error("invalid representation labels");return ns}

export function fusion(ns){labels(ns);let m=new Map([[0,1n]]);for(const n of ns){const next=new Map();for(const [a,d] of m)for(let b=Math.abs(a-n);b<=a+n;b+=2)next.set(b,(next.get(b)||0n)+d);m=next}return m}

export function invariantDimension(ns){return fusion(ns).get(0)||0n}

export function binomial(n,k){if(!Number.isInteger(n)||!Number.isInteger(k)||n<0||k<0||k>n)throw Error("invalid binomial");let b=1n;for(let i=1;i<=Math.min(k,n-k);i++)b=b*BigInt(n-i+1)/BigInt(i);return b}

export function weightBasis(ns,target,budget=128){const out=[],suffix=Array(ns.length+1).fill(0);for(let i=ns.length-1;i>=0;i--)suffix[i]=suffix[i+1]+ns[i];function visit(i,left,ks){if(left<0||left>suffix[i])return;if(i===ns.length){out.push(ks);if(out.length>budget)throw Error("projector basis budget exceeded");return}for(let k=Math.max(0,left-suffix[i+1]);k<=Math.min(ns[i],left);k++)visit(i+1,left-k,[...ks,k])}visit(0,target,[]);return out}

export function zeroMatrix(m,n){return Array.from({length:m},()=>Array.from({length:n},()=>Q(0n)))}

export function identity(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1n:0n)))}

export function rref(rows,cols){const A=rows.map(r=>r.map(x=>Q(...x))),pivots=[];let k=0;for(let j=0;j<cols&&k<A.length;j++){let i=k;while(i<A.length&&A[i][j][0]===0n)i++;if(i===A.length)continue;[A[k],A[i]]=[A[i],A[k]];const p=A[k][j];A[k]=A[k].map(a=>div(a,p));for(i=0;i<A.length;i++){if(i===k||A[i][j][0]===0n)continue;const c=A[i][j];A[i]=A[i].map((a,l)=>add(a,neg(mul(c,A[k][l]))))}pivots.push(j);k++}return {A,pivots}}

export function transpose(A){return A.length?Array.from({length:A[0].length},(_,i)=>A.map(r=>r[i])):[]}

export function matmul(A,B){if(!A.length)return [];const k=A[0].length;if(B.length!==k||!B.length)throw Error("incompatible matrix shape");const n=B[0].length;return A.map(row=>Array.from({length:n},(_,j)=>row.reduce((s,a,i)=>add(s,mul(a,B[i][j])),Q(0n))))}

export function inverse(A){const n=A.length;if(!n||A.some(r=>r.length!==n))throw Error("invalid inverse shape");const I=identity(n),r=rref(A.map((row,i)=>[...row,...I[i]]),n);if(r.pivots.length!==n)throw Error("singular matrix");return r.A.map(row=>row.slice(n))}

export function projector(ns){labels(ns);const total=ns.reduce((a,b)=>a+b,0);if(total%2)return {labels:[...ns],basis:[],metric:[],raising:[],invariantBasis:[],matrix:[],dimension:0n};const basis=weightBasis(ns,total/2),up=weightBasis(ns,total/2-1),index=new Map(up.map((k,i)=>[k.join(","),i])),E=zeroMatrix(up.length,basis.length);for(let j=0;j<basis.length;j++)for(let i=0;i<ns.length;i++){const k=basis[j];if(k[i]===0)continue;const next=[...k];next[i]--;const row=index.get(next.join(","));if(row===undefined)throw Error("raising basis incomplete");E[row][j]=add(E[row][j],Q(BigInt(k[i])))}const metric=basis.map(k=>Q(1n,k.reduce((d,ki,i)=>d*binomial(ns[i],ki),1n)));const {A,pivots}=rref(E,basis.length),ps=new Set(pivots),free=Array.from({length:basis.length},(_,i)=>i).filter(i=>!ps.has(i)),vectors=free.map(j=>{const v=Array.from({length:basis.length},()=>Q(0n));v[j]=Q(1n);pivots.forEach((p,i)=>{v[p]=neg(A[i][j])});return v});let P=zeroMatrix(basis.length,basis.length);if(vectors.length){const B=transpose(vectors),BtG=vectors.map(v=>v.map((a,i)=>mul(a,metric[i]))),G=matmul(BtG,B);P=matmul(matmul(B,inverse(G)),BtG)}return {labels:[...ns],basis,metric,raising:E,invariantBasis:vectors,matrix:P,dimension:BigInt(vectors.length)}}

export function graph(vertices,edges){if(!Number.isSafeInteger(vertices)||vertices<1||vertices>10000||!Array.isArray(edges)||edges.length>10000||edges.some(e=>!Array.isArray(e)||e.length!==2||e.some(v=>!Number.isSafeInteger(v)||v<0||v>=vertices)||e[0]===e[1]))throw Error("invalid loop-free graph");const incidence=Array.from({length:vertices},()=>[]);edges.forEach(([u,v],i)=>{incidence[u].push(i);incidence[v].push(i)});return {vertices,edges:edges.map(e=>[...e]),incidence}}

export function sectorDimension(G,ns){if(!Array.isArray(ns)||ns.length!==G.edges.length)throw Error("wrong label count");if(ns.some(n=>!Number.isSafeInteger(n)||n<0||n>4096))throw Error("invalid edge label");let dim=1n;for(const ids of G.incidence){dim*=invariantDimension(ids.map(i=>ns[i]));if(dim===0n)return 0n}return dim}

export function countSectors(G,cutoff){if(!Number.isSafeInteger(cutoff)||cutoff<0||cutoff>32||BigInt(cutoff+1)**BigInt(G.edges.length)>100000n)throw Error("enumeration budget exceeded");let dimension=0n,sectors=0,visited=0;const ns=Array(G.edges.length).fill(0);function visit(i){if(i===ns.length){visited++;const d=sectorDimension(G,ns);if(d){dimension+=d;sectors++}return}for(let n=0;n<=cutoff;n++){ns[i]=n;visit(i+1)}}visit(0);return {cutoff,visited,sectors,dimension}}

export function cycleCheck(G,ids){if(!Array.isArray(ids)||ids.length<2||new Set(ids).size!==ids.length||ids.some(i=>!Number.isSafeInteger(i)||i<0||i>=G.edges.length))throw Error("invalid cycle edges");const adj=new Map();for(const i of ids){const [u,v]=G.edges[i];if(!adj.has(u))adj.set(u,[]);if(!adj.has(v))adj.set(v,[]);adj.get(u).push(v);adj.get(v).push(u)}if([...adj.values()].some(a=>a.length!==2))throw Error("not a simple cycle");const seen=new Set(),stack=[[...adj.keys()][0]];while(stack.length){const v=stack.pop();if(seen.has(v))continue;seen.add(v);stack.push(...adj.get(v))}if(seen.size!==adj.size)throw Error("disconnected cycles")}

export function insertionCandidates(G,ns,ids){if(sectorDimension(G,ns)===0n)throw Error("initial sector is not physical");cycleCheck(G,ids);if(ids.length>16)throw Error("insertion enumeration budget exceeded");const next=[...ns],out=[];function visit(i){if(i===ids.length){const dimension=sectorDimension(G,next);if(dimension)out.push({labels:[...next],dimension});return}const e=ids[i],n=ns[e];for(const k of [n-1,n+1])if(k>=0){next[e]=k;visit(i+1)}next[e]=n}visit(0);return out}

export function loopInsertion(n){labels([n]);return (n===0?[1]:[n-1,n+1]).map(label=>({label,coefficient:Q(1n,2n)}))}

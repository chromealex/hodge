function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("invalid integer count");return n}

function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

function dyadic(e){count(e,0n);return Q(1n,1n<<(e>4096n?4096n:e))}

function cutBudget(beta,u,k=1n){beta=nn(beta);u=nn(u);count(k);if(!u[0])throw Error("strict positive cut threshold");const t=mul(mul(Q(2n),beta),u),d=t[0]/t[1],cap=d>4096n?4096n:d,one=Q(1n),p=Q(1n,(1n<<cap)+1n),joint=k<=4096n?pow(p,k):pow(p,4096n);return {beta,u,k,charge:t,dyadicExponent:d,materializedExponent:cap,oneCutProbabilityUpper:p,disjointCutJointProbabilityUpper:joint,relativePhysicalEnergyUpper:joint,scope:"specified positive-gain cut events on temporal bonds, with pairwise disjoint crossing-face sets",fullPhysicalGapCertified:false}}

function domainBudget(beta,kappa,m,roots=1n,B=1n){beta=nn(beta);kappa=nn(kappa);count(m);count(roots);count(B);if(!kappa[0])throw Error("positive gain density");const o=Q(1n),z=Q(0n),charge=mul(mul(Q(2n),beta),kappa),d=charge[0]/charge[1];if(d<=6n)return {beta,kappa,m,roots,B,charge,perSizeDyadicExponent:d,relativeEnergyUpper:o,retainedEnergyLower:z,informative:false,fullPhysicalGapCertified:false};const r=dyadic(d-6n),exponent=(d-6n)*m,raw=div(mul(Q(roots*B),dyadic(exponent)),sub(o,r)),p=min(o,raw);return {beta,kappa,m,roots,B,charge,perSizeDyadicExponent:d,decayExponent:exponent,ratioUpper:r,relativeEnergyUpper:p,retainedEnergyLower:sub(o,p),informative:cmp(p,o)<0,fullPhysicalGapCertified:false}}

function excessBudget(beta,V,x,B=1n){beta=nn(beta);x=nn(x);count(V);count(B);const t=mul(beta,x),d=t[0]/t[1],e=d-(V-1n)-ceilLog2(B),p=dyadic(e>0n?e:0n);return {beta,V,x,B,charge:t,dyadicExponent:e,relativeEnergyUpper:p,retainedEnergyLower:sub(Q(1n),p),scope:"excess over maximum temporal sign orbit trace on at least one bond; includes all cuts, entropy V-1",fullPhysicalGapCertified:false}}

function crossing(edges,N){const a=new Set(N);return edges.map(([x,y],i)=>a.has(x)!==a.has(y)?i:-1).filter(i=>i>=0)}

function flip(s,N){const a=new Set(N);return s.map((x,i)=>a.has(i)?-x:x)}

function weight(edges,b,s){return edges.reduce((p,[x,y],i)=>mul(p,s[x]===s[y]?b[i]:div(Q(1n),b[i])),Q(1n))}

function orbitAudit(){const edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]],b=[Q(2n),Q(3n),Q(5n),Q(7n),Q(11n),Q(13n)],cuts=[[0],[2],[4]],base=[1,1,1,1,1,1],w0=weight(edges,b,base),one=Q(1n),z=Q(0n),ratios=cuts.map(N=>div(weight(edges,b,flip(base,N)),w0)),rows=[];let total=z;for(let mask=0;mask<8;mask++){let s=base,expected=w0;for(let i=0;i<3;i++)if(mask&(1<<i)){s=flip(s,cuts[i]);expected=mul(expected,ratios[i])}const w=weight(edges,b,s);if(cmp(w,expected))throw Error("factorization");rows.push({mask,w});total=add(total,w)}
const expectedTotal=ratios.reduce((s,x)=>mul(s,add(one,x)),w0),joint=div(rows[7].w,total),prod=ratios.reduce((s,x)=>mul(s,div(x,add(one,x))),one);
const overlaps=[crossing(edges,[0]),crossing(edges,[1])],wA=weight(edges,b,flip(base,[0])),wB=weight(edges,b,flip(base,[1])),wAB=weight(edges,b,flip(flip(base,[0]),[1]));
return {disjoint:new Set(cuts.flatMap(N=>crossing(edges,N))).size===6,partitionExact:cmp(total,expectedTotal)===0,jointExact:cmp(joint,prod)===0,conditionalBadJoint:joint,overlapping:overlaps[0].some(i=>overlaps[1].includes(i)),overlapNotProduct:cmp(mul(w0,wAB),mul(wA,wB))!==0}}

function geometry(shape){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<3)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("three extents >=3, small geometry");const V=shape.reduce((a,b)=>a*b,1),str=[1,shape[0],shape[0]*shape[1]],edges=[];for(let v=0;v<V;v++)for(let i=0;i<3;i++){const c=Math.floor(v/str[i])%shape[i],w=v+(c===shape[i]-1?1-shape[i]:1)*str[i];edges.push([v,w])}const deg=Array(V).fill(0);for(const [v,w] of edges){deg[v]++;deg[w]++}
const N=[0,1],M=[V-2,V-1],A=crossing(edges,N),B=crossing(edges,M),all=crossing(edges,Array.from({length:V},(_,i)=>i));return {shape,V,edgeCount:edges.length,maxDegree:Math.max(...deg),fullSetCut:all.length,twoVertexCut:A.length,disjointExample:!A.some(i=>B.includes(i)),verified:edges.length===3*V&&deg.every(x=>x===6)&&all.length===0&&A.length===10}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n);T("zero coupling logistic",()=>eq(cutBudget(z,o).oneCutProbabilityUpper,Q(1n,2n)));T("single logistic",()=>eq(cutBudget(Q(2n),o).oneCutProbabilityUpper,Q(1n,17n)));T("disjoint product",()=>eq(cutBudget(Q(2n),o,3n).relativePhysicalEnergyUpper,Q(1n,4913n)));T("cut cap",()=>cutBudget(Q(10000n),o).materializedExponent===4096n);T("low gain honest",()=>!domainBudget(Q(3n),o,1n).informative);T("domain ratio",()=>eq(domainBudget(Q(4n),o,2n).ratioUpper,Q(1n,4n)));T("root bound",()=>eq(domainBudget(Q(4n),o,2n).relativeEnergyUpper,Q(1n,12n)));T("root and time count",()=>eq(domainBudget(Q(4n),o,2n,2n,2n).relativeEnergyUpper,Q(1n,3n)));T("domain tail",()=>cmp(domainBudget(Q(4n),o,3n).relativeEnergyUpper,domainBudget(Q(4n),o,2n).relativeEnergyUpper)<0);T("global clamp",()=>eq(domainBudget(Q(4n),o,2n,100n).relativeEnergyUpper,o));T("complement",()=>eq(domainBudget(Q(4n),o,2n).retainedEnergyLower,Q(11n,12n)));T("large regime",()=>domainBudget(Q(100n),Q(1n,2n),10n,1000000000n,100n).informative);T("entropy",()=>eq(excessBudget(Q(10n),10n,Q(2n),2n).relativeEnergyUpper,Q(1n,1024n)));T("entropy trivial",()=>eq(excessBudget(o,100n,o).relativeEnergyUpper,o));T("orbit exact",()=>{const x=orbitAudit();return x.disjoint&&x.partitionExact&&x.jointExact});T("overlap warning",()=>{const x=orbitAudit();return x.overlapping&&x.overlapNotProduct});T("geometry",()=>[[3,3,3],[3,4,5],[4,5,6]].every(x=>geometry(x).verified));T("scope flags",()=>!domainBudget(o,o,1n).fullPhysicalGapCertified&&!cutBudget(o,o).fullPhysicalGapCertified);T("invalid",()=>[()=>cutBudget(o,z),()=>cutBudget(Q(-1n),o),()=>domainBudget(o,z,1n),()=>domainBudget(o,o,0n),()=>domainBudget(o,o,1n,0n),()=>excessBudget(o,0n,o),()=>geometry([2,3,3])].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {cutBudget,domainBudget,excessBudget,orbitAudit,geometry,audit};

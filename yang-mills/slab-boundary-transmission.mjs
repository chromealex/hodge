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

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

function budget(beta,shape,axis,b){beta=nn(beta);count(b,15n);if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<4n)||!Number.isSafeInteger(axis)||axis<0||axis>2)throw Error("three extents >=4, axis 0..2");const o=Q(1n),z=Q(0n),V=shape.reduce((a,x)=>a*x,1n),L=shape[axis],area=V/L,M=4n*V*b,threshold=Q(area,L),trialUpper=mul(threshold,Q(8n,b+1n)),radius=min(o,div(threshold,Q(24n*M))),capLower=div(pow(radius,3n),Q(32n)),rate=div(threshold,Q(4n)),entropyBits=M*ceilLog2(ceil(div(o,capLower))),x=mul(beta,rate),decayBits=x[0]/x[1]-entropyBits,cap=decayBits>4096n?4096n:decayBits<0n?0n:decayBits,p=Q(1n,1n<<cap),influenceLower=max(z,sub(o,mul(Q(2n),p))),rowLower=mul(Q(2n),influenceLower);
return {beta,shape,axis,b,V,L,area,M,threshold,trialUpper,radius,capLower,rate,entropyBits,decayBits,materializedDecayBits:cap,errorProbabilityUpper:p,oneNeighborInvariantTVLower:influenceLower,twoNeighborRowLower:rowLower,strictlyAboveOne:cmp(rowLower,o)>0,sufficientBetaForRowAboveOne:div(Q(entropyBits+3n),rate),scope:"original stationary Wilson time slabs, full spatial torus, fixed exteriors; not the retained marginal",fullPhysicalGapCertified:false}}

function geometry(shape,axis,b){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<4||x>8)||!Number.isSafeInteger(b)||b<1||b>24||!Number.isSafeInteger(axis)||axis<0||axis>2)throw Error("small geometry");const V=shape.reduce((a,x)=>a*x,1),str=[1,shape[0],shape[0]*shape[1]],coord=(v,i)=>Math.floor(v/str[i])%shape[i],step=(v,i)=>v+(coord(v,i)===shape[i]-1?1-shape[i]:1)*str[i],loops=[],used=new Set();
for(let v=0;v<V;v++)if(coord(v,axis)===0){const line=[];let u=v;for(let j=0;j<shape[axis];j++){const id=3*u+axis;if(used.has(id))throw Error("duplicate loop");used.add(id);line.push(id);u=step(u,axis)}if(u!==v)throw Error("not closed");loops.push(line)}
const free=(t,dir)=>t>=1&&t<=b&&dir>=0&&dir<=3;let temporalFaces=0,spatialFaces=0,variableOccurrences=0;
for(let t=0;t<=b+1;t++)for(let v=0;v<V;v++)for(let i=0;i<3;i++){for(let j=i+1;j<3;j++){const f=[[t,i],[t,j],[t,i],[t,j]],n=f.filter(([a,d])=>free(a,d)).length;if(n){spatialFaces++;variableOccurrences+=n}}if(t<=b){const f=[[t,i],[t,3],[t+1,i],[t,3]],n=f.filter(([a,d])=>free(a,d)).length;if(n){temporalFaces++;variableOccurrences+=n}}}
const M=4*V*b;if(variableOccurrences!==6*M||temporalFaces!==3*V*(b+1)||spatialFaces!==3*V*b||used.size!==V)throw Error("incidence count");return {shape,axis,b,V,loops,temporalFaces,spatialFaces,variableOccurrences,M,verified:true}}

function quaternionMul(a,b){const [w,x,y,z]=a,[v,i,j,k]=b;return [sub(mul(w,v),add(add(mul(x,i),mul(y,j)),mul(z,k))),add(add(mul(w,i),mul(x,v)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,v)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,v)),sub(mul(x,j),mul(y,i)))]}

function chord2(a,b){return a.reduce((s,x,i)=>add(s,pow(sub(x,b[i]),2n)),Q(0n))}

function loopAudit(){const o=Q(1n),z=Q(0n),I=[o,z,z,z],minus=[Q(-1n),z,z,z],i=[z,o,z,z],j=[z,z,o,z],A=[i,i,I,I],B=[[Q(3n,5n),Q(4n,5n),z,z],i,j,j],prod=xs=>xs.reduce(quaternionMul,I),ap=prod(A),bp=prod(B),total=A.reduce((s,q,k)=>add(s,chord2(q,B[k])),z);
return {leftCentral:cmp(chord2(ap,minus),z)===0,productChordSquared:chord2(ap,bp),sumLinkChordSquared:total,telescopeVerified:cmp(chord2(ap,bp),mul(Q(4n),total))<=0,traceIdentityVerified:cmp(chord2(ap,bp),mul(Q(2n),add(o,bp[0])))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),shape=[4n,5n,6n],b=15n;T("spatial area",()=>budget(z,shape,0,b).area===30n);T("free block count",()=>budget(z,shape,0,b).M===7200n);T("threshold",()=>eq(budget(z,shape,0,b).threshold,Q(15n,2n)));T("trial half threshold",()=>{const x=budget(z,shape,0,b);return eq(x.trialUpper,div(x.threshold,Q(2n)))});T("larger slab trial improves",()=>cmp(budget(z,shape,0,20n).trialUpper,budget(z,shape,0,b).trialUpper)<0);T("cap action budget",()=>{const x=budget(z,shape,0,b);return cmp(mul(Q(6n*x.M),x.radius),div(x.threshold,Q(4n)))<=0});T("cap lower positive",()=>budget(z,shape,0,b).capLower[0]>0n);T("exponential rate",()=>eq(budget(z,shape,0,b).rate,Q(15n,8n)));T("zero beta trivial",()=>eq(budget(z,shape,0,b).twoNeighborRowLower,z));T("finite sufficient beta",()=>{const x=budget(z,shape,0,b),y=budget(x.sufficientBetaForRowAboveOne,shape,0,b);return y.strictlyAboveOne&&eq(y.twoNeighborRowLower,Q(3n,2n))});T("asymptotic lower",()=>{const x=budget(Q(10n**20n),shape,0,b);return cmp(x.twoNeighborRowLower,Q(199n,100n))>0&&x.materializedDecayBits===4096n});T("geometry odd",()=>geometry([4,5,6],0,15).verified);T("geometry all directions",()=>[0,1,2].every(i=>geometry([4,5,6],i,2).verified));T("geometry one slice",()=>geometry([4,4,4],2,1).verified);T("loop exact quaternion",()=>{const x=loopAudit();return x.leftCentral&&x.telescopeVerified&&x.traceIdentityVerified});T("scope flags",()=>!budget(z,shape,0,b).fullPhysicalGapCertified);T("validation",()=>[()=>budget(Q(-1n),shape,0,b),()=>budget(z,shape,3,b),()=>budget(z,shape,0,14n),()=>budget(z,[3n,4n,5n],0,b),()=>geometry([4,4,4],0,0)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,geometry,loopAudit,audit};

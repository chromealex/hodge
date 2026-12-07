import { Q, add, sub, mul, div, cmp, pow, min, max, besselSeries, serialize } from "./two-plaquettes.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair with positive denominator required");return Q(x[0],x[1])}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function count(n,zero=false){if(typeof n!=="bigint"||n<(zero?0n:1n))throw Error("invalid BigInt count");return n}

export function ceilQ(x){if(x[0]<0n)throw Error("nonnegative ceiling required");return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function signedDyadic(k){if(typeof k!=="bigint")throw Error("integer dyadic exponent required");if(k>4096n||k< -4096n)return null;return k>=0n?Q(1n<<k):Q(1n,1n<<(-k))}

export function geometry(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt spatial extents >=2 required");
 const V=shape.reduce((a,b)=>a*b,1n),M=3n*V,P=3n*V,D=M-V+1n;
 return {shape:[...shape],sites:V,links:M,plaquettes:P,treeLinks:V-1n,cycleRank:D,disjointPlaquettes:(shape[0]/2n)*(shape[1]/2n)*shape[2],plaquettesPerLink:4};
}

export function damping(beta,n){
 beta=positive(beta);count(n,true);
 return div(Q(n*(n+2n)),add(mul(Q(2n),beta),Q(2n*n+1n)));
}

export function localCutoff(beta,shape,N){
 beta=positive(beta);count(N,true);const G=geometry(shape),n=N+1n,rate=damping(beta,n),cost=mul(Q(8n),beta),margin=sub(rate,cost),e=margin[0]>0n?margin[0]/margin[1]:0n,union=ceilLog2(G.links),all=e>union?e-union:0n;
 return {beta,geometry:G,N,firstOmittedLabel:n,kineticExponentLower:rate,localRemovalLogCost:cost,localRateLower:margin,oneLinkDyadicExponent:e,allLinksUnionLog2Upper:union,complementDyadicExponent:all,oneLinkCompressionUpper:signedDyadic(-e),complementCompressionUpper:signedDyadic(-all),physicalGapCertified:false,continuumCertified:false,scope:"actual normalized positive Wilson transfer S/lambda0; complement of simultaneous representation cutoff, valid also for time powers without exponentiating the compression"};
}

export function verifyLocal(beta,shape,N,c){try{return serialize(c)===serialize(localCutoff(beta,shape,N))}catch{return false}}

export function requiredCutoff(beta,shape,target){
 beta=positive(beta);count(target);const G=geometry(shape),goal=add(mul(Q(8n),beta),Q(ceilLog2(G.links)+target));
 let lo=0n,hi=1n,iterations=0;
 while(cmp(damping(beta,hi),goal)<0){hi*=2n;if(++iterations>4096)throw Error("cutoff search budget");}
 while(hi-lo>1n){const m=(hi+lo)/2n;if(cmp(damping(beta,m),goal)>=0)hi=m;else lo=m;if(++iterations>8192)throw Error("cutoff search budget")}
 const c=localCutoff(beta,shape,hi-1n);
 if(c.complementDyadicExponent<target)throw Error("cutoff witness failed");
 return {target,minimumSufficientCutoff:hi-1n,iterations,certificate:c,scope:"minimum for the displayed rational sufficient bound, not optimal actual cutoff"};
}

export function rankBudget(shape,N){
 const G=geometry(shape);count(N,true);const d=(N+1n)*(N+2n)*(2n*N+3n)/6n,H=G.cycleRank*ceilLog2(d);
 return {N,oneLinkDimension:d,exponent:G.cycleRank,dyadicLog2RankUpper:H,rankUpper:H<=4096n?d**G.cycleRank:null,scope:"restriction to tree gauge injects physical cutoff into product of non-tree Peter-Weyl spaces"};
}

export function roundDyadic(x,bits,upper){
 if(x[0]<0n)throw Error("nonnegative interval required");
 const D=1n<<BigInt(bits),n=x[0]*D+(upper?x[1]-1n:0n);
 return Q(n/x[1],D);
}

export function ratioIntervals(beta,N,K=24,bits=40){
 beta=positive(beta);
 if(!Number.isSafeInteger(N)||N<1||N>64||!Number.isSafeInteger(K)||K<0||K>256||!Number.isSafeInteger(bits)||bits<16||bits>128)throw Error("representation, Taylor, or precision budget");
 const x=div(beta,Q(2n)),rho=div(pow(x,2),Q(BigInt((K+2)*(K+3))));
 if(cmp(rho,Q(1n))>=0)return {certified:false,reason:"increase Bessel Taylor order"};
 const z=besselSeries(x,0,K),out=[[Q(1n),Q(1n)]];
 for(let n=1;n<=N;n++){
  const a=besselSeries(x,n,K);
  out.push([roundDyadic(div(a[0],z[1]),bits,false),min(Q(1n),roundDyadic(div(a[1],z[0]),bits,true))]);
 }
 return {certified:true,intervals:out};
}

export function kineticTrace(beta,shape,B,N=12,K=32,bits=40){
 beta=positive(beta);const G=geometry(shape);
 if(!Number.isSafeInteger(B)||B<1||B>128)throw Error("materialized time power in [1,128]");
 const c=ratioIntervals(beta,N,K,bits),base={beta,geometry:G,B,N,K,bits,kineticOnly:true,physicalGapCertified:false,continuumCertified:false};
 if(!c.certified)return {...base,certified:false,reason:c.reason};
 const a=c.intervals;
 const n=N+1,x=div(beta,Q(2n)),firstRatio=min(Q(1n),div(x,Q(BigInt(n+1)))),rFirst=mul(a[N][1],firstRatio);
 const tailRatio=mul(Q(BigInt((n+2)*(n+2)),BigInt((n+1)*(n+1))),pow(div(x,Q(BigInt(n+2))),B));
 if(cmp(tailRatio,Q(1n))>=0)return {...base,certified:false,reason:"increase representation cutoff for kinetic trace tail",tailRatio};
 const first=mul(Q(BigInt((n+1)*(n+1))),pow(rFirst,B)),tail=div(first,sub(Q(1n),tailRatio));
 let lo=Q(0n),hi=Q(0n);
 for(let j=0;j<=N;j++){const d=Q(BigInt((j+1)*(j+1)));lo=add(lo,mul(d,pow(a[j][0],B)));hi=add(hi,mul(d,pow(a[j][1],B)))}
 hi=add(hi,tail);
 // Outward-round the bases once more before taking volume powers. Preserve
 // the independent-cycle lower base exactly when it is below dyadic precision.
 const cycleBase=add(Q(1n),pow(a[1][0],4*B)),upperBase=roundDyadic(hi,bits,true),upperLog2=ceilLog2(max(Q(1n),Q(ceilQ(upperBase)))[0]);
 const upper=G.cycleRank<=128n?pow(upperBase,Number(G.cycleRank)):null;
 const lower=G.disjointPlaquettes<=128n&&BigInt(4*B*bits)*G.disjointPlaquettes<=65536n?pow(cycleBase,Number(G.disjointPlaquettes)):null;
 return {...base,certified:true,ratioIntervals:a,oneLinkTraceInterval:[lo,hi],firstOmittedTermUpper:first,tailRatio,oneLinkTailUpper:tail,physicalUpperBase:upperBase,physicalUpperExponent:G.cycleRank,physicalTraceUpper:upper,physicalUpperDyadicExponent:upperLog2*G.cycleRank,physicalLowerBase:cycleBase,physicalLowerExponent:G.disjointPlaquettes,physicalTraceLower:lower,scope:"actual physical kinetic trace; not normalized full interacting Wilson trace"};
}

export function verifyKinetic(beta,shape,B,c){try{return serialize(c)===serialize(kineticTrace(beta,shape,B,c.N,c.K,c.bits))}catch{return false}}

export function fullTraceBudget(beta,shape){
 beta=positive(beta);const G=geometry(shape),b=ceilQ(beta)>1n?ceilQ(beta):1n,linkExponent=4n+2n*ceilLog2(b),actionExponent=ceilQ(mul(Q(2n*G.plaquettes),beta)),H=actionExponent+G.cycleRank*linkExponent,g=ceilQ(mul(Q(4n*G.links),beta));
 return {beta,geometry:G,oneLinkTraceDyadicExponent:linkExponent,actionDyadicExponent:actionExponent,fullTraceDyadicExponent:H,finiteVolumeGapDyadicExponent:g,fullTraceUpper:signedDyadic(H),finiteVolumeRatioUpper:g<=4096n?sub(Q(1n),signedDyadic(-g)):null,physicalGapCertified:false,continuumCertified:false,scope:"full normalized positive Wilson transfer trace <=2^H and Stage 01 ratio <=1-2^-g; finite volume only"};
}

export function floorShift(n,k){
 count(n,true);count(k,true);
 if(n===0n||k>=BigInt(n.toString(2).length))return 0n;
 return n>>k;
}

export function excitedTrace(beta,shape,B,N=null){
 count(B);const c=fullTraceBudget(beta,shape),H=c.fullTraceDyadicExponent,g=c.finiteVolumeGapDyadicExponent,exponent=H-floorShift(B-1n,g),base={reference:c,B,globalExcitedTraceExponent:exponent,globalExcitedTraceUpper:signedDyadic(exponent),physicalGapCertified:false,continuumCertified:false,scope:"actual finite-volume excited trace of normalized Wilson transfer to power B"};
 if(N===null)return {...base,excitedTraceUpper:signedDyadic(exponent),excitedTraceStrictlyBelowOne:exponent<0n};
 const cutoff=localCutoff(beta,shape,N),rank=rankBudget(shape,N),s=cutoff.complementDyadicExponent,low=rank.dyadicLog2RankUpper-floorShift(B,g),high=H-(B-1n)*s,split=(low>high?low:high)+1n,best=split<exponent?split:exponent;
 return {...base,cutoff,rank,lowEigenvalueSumDyadicExponent:low,highEigenvalueSumDyadicExponent:high,splitExcitedTraceDyadicExponent:split,bestDyadicExponent:best,excitedTraceUpper:signedDyadic(best),excitedTraceStrictlyBelowOne:best<0n,scope:"min-max eigenvalue tail after physical cutoff rank; not the trace of the noninvariant compression raised to B"};
}

export function requiredPower(beta,shape,target){
 count(target);const c=fullTraceBudget(beta,shape),m=c.fullTraceDyadicExponent+target,g=c.finiteVolumeGapDyadicExponent;
 return {reference:c,target,coefficient:m,dyadicExponent:g,additiveOne:true,B:g+BigInt(m.toString(2).length)<=4096n?1n+(m<<g):null,scope:"sufficient time power B=1+(H+target)*2^g; no assertion of bounded physical time"};
}

export function verifyTrace(beta,shape,B,N,c){try{return serialize(c)===serialize(excitedTrace(beta,shape,B,N))}catch{return false}}

export function compressionBridge(r,tail,L){
 r=nonnegative(r);tail=nonnegative(tail);L=positive(L);if(cmp(r,Q(1n))>0||cmp(tail,Q(1n))>0)throw Error("ratios in [0,1]");
 const sum=add(r,tail),ok=cmp(sum,Q(1n))<0;
 return {r,tail,L,fullRatioUpper:min(Q(1n),sum),certified:ok,physicalGapLower:ok?div(sub(Q(1n),sum),L):null,conditional:true,physicalGapCertified:false,continuumCertified:false,scope:"requires actual second eigenvalue bound on retained compression of normalized time power; local cutoff supplies only omitted norm"};
}

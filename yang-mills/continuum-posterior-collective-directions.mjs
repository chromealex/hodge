function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function isqrt(n){if(n<0n)throw Error("nonnegative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function sqrtUpper(x){x=nn(x);const s=1n<<48n;const n=ceil(mul(x,Q(s*s))),r=isqrt(n);return Q(r*r===n?r:r+1n,s)}

function dyadic(e){const n=e<0n?0n:e,used=n>4096n?4096n:n;return {exponent:n,materializedExponent:used,upper:Q(1n,2n**used)}}

function budget(beta,eta,r,aE){beta=nn(beta);eta=nn(eta);aE=nn(aE);if(!beta[0]||!eta[0]||typeof r!=="bigint"||r<1n)throw Error("beta,eta positive; integer rank>=1");const h=mul(beta,eta),noise=dyadic(h[0]/(8n*h[1])-(r+1n)/2n),vac=dyadic(h[0]/(2n*h[1])-(r+1n)/2n),q=min(Q(1n),aE),noiseSqrt=dyadic(noise.materializedExponent/2n).upper,latent=min(Q(1n),mul(div(Q(256n*r),eta),add(noiseSqrt,sqrtUpper(q)))),endpoint=min(Q(1n),mul(Q(2n),add(latent,q)));return {beta,eta,r,aE,vacuumEventUpper:vac.upper,noiseTail:noise,conditionalFourthMomentConstant:92928n,latentBandMassUpper:latent,endpointBandMassUpper:endpoint,scope:"deterministic rank-r ambient subspace; arbitrary spatial extent of its vectors; invariant physical states; not adaptive full covariance norm",actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function signAudit(){// Graph with adjacent edges and a disjoint matching. Exact fourth moments under vertex signs.
const E=[[0,1],[1,2],[2,3],[3,0],[0,2]],a=[2n,-3n,1n,4n,-2n],groups=[[0,2],[1,3],[4]];let total=0n;for(let mask=0;mask<16;mask++){const sign=i=>(mask>>i)&1?-1n:1n;const s=E.reduce((v,[u,w],i)=>v+a[i]*sign(u)*sign(w),0n);total+=s**4n}const ss=a.reduce((s,x)=>s+x*x,0n),bound=Q(3n*BigInt(groups.length)**2n*ss**2n);return {fourth:Q(total,16n),bound,verified:cmp(Q(total,16n),bound)<=0}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>12)throw Error("diagnostic L=4..12");const V=L**3,coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)%L],idx=x=>((x[2]%L*L+x[1]%L)*L+x[0]%L),used=Array.from({length:V},()=>new Set());let k=0,edges=0;for(let i=0;i<V;i++)for(let d=0;d<3;d++){const j=idx(coord(i).map((v,n)=>v+(n===d?1:0)));if(i===j)throw Error("self-loop");let c=0;while(used[i].has(c)||used[j].has(c))c++;used[i].add(c);used[j].add(c);k=Math.max(k,c+1);edges++}return {L,V,edges,matchingColors:k,verified:edges===3*V&&k<=11&&used.every(x=>x.size===6)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("matching fourth moment",()=>signAudit().verified);T("constant",()=>3n*11n**2n*16n**2n===92928n&&92928n<320n**2n&&2n*160n**2n<256n**2n);for(const L of [4,5,6,8])T("matching geometry "+L,()=>geometry(L).verified);T("outward square root",()=>[Q(0n),Q(1n,3n),Q(100n,3n)].every(x=>cmp(mul(sqrtUpper(x),sqrtUpper(x)),x)>=0));const z=budget(Q(10000n),Q(1n),2n,Q(1n,1000000000000n));T("rank tail",()=>z.noiseTail.exponent===1249n);T("small band",()=>cmp(z.endpointBandMassUpper,Q(1n,100n))<0);T("trivial weak threshold",()=>cmp(budget(Q(1n),Q(1n),2n,Q(1n)).latentBandMassUpper,Q(1n))===0);T("scope flags",()=>!z.actualCollectiveGapCertified&&!z.physicalGapCertified&&!z.continuumCertified);T("invalid",()=>[()=>budget(Q(0n),Q(1n),1n,Q(0n)),()=>budget(Q(1n),Q(0n),1n,Q(0n)),()=>budget(Q(1n),Q(1n),0n,Q(0n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,signAudit,geometry,audit};

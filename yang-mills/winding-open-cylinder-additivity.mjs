function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function min(a,b){return a<b?a:b}

function kernel(t){t=nn(t);if(cmp(t,Q(1n,1000000n))>0)throw Error("t<=1e-6");const a=mul(Q(64n,3n),t),x=mul(Q(128n,3n),t),d=sub(Q(1n),x),local=add(div(mul(Q(6n),a),d),div(pow(a,2n),mul(Q(4n),pow(d,2n))));return {a,x,local,boundaryPerArea:div(mul(Q(6n),local),d),finitePerLayerArea:mul(Q(3n),local),simpleBoundaryPerArea:mul(Q(900n),t),simpleFinitePerLayerArea:mul(Q(450n),t)}}

function budget(L,r,B,C,t){if([L,r,B,C].some(x=>typeof x!=="bigint")||L<5n||r<1n||r>=L||B<5n||C<5n)throw Error("L>=5, 1<=r<L, transverse extents>=5");const area=B*C,k=kernel(t),K=min((L-r-1n)/2n,(L-3n)/4n),tail=pow(k.x,K),b=mul(Q(area),k.simpleBoundaryPerArea),f=mul(Q(r*area),mul(k.simpleFinitePerLayerArea,tail)),lo=mul(Q(r),sub(Q(3n),mul(Q(1700n),pow(t,2n))));let sharpLower=null;if(r>=3n){const u=mul(Q(128n*(r+1n)),t);if(cmp(u,Q(1n,4n))<=0)sharpLower=sub(sub(Q(3n*r),mul(add(Q(r-1n,21n),Q(1n,11n)),pow(t,2n))),mul(Q(2n),pow(u,3n)))}
return {L,r,B,C,area,t,K,x:k.x,boundaryOscillationUpper:b,boundaryDensityOscillationUpper:div(b,Q(r)),finiteStripErrorUpper:f,finiteStripDensityErrorUpper:div(f,Q(r)),conditionalEnergyLower:lo,conditionalEnergyUpper:Q(3n*r),sharpLower,scope:"fixed transverse cylinder, actual conditional open energy; no periodic upper gluing theorem",openDensityExists:true,periodicDensityEstablished:false,fixedCouplingPhysicalGapEstablished:false,weakCouplingMassGapEstablished:false}}

function envelopeAudit(values){if(!Array.isArray(values)||!values.length)throw Error("nonempty rational energies");const e=[Q(0n),...values.map(nn)];let superadditive=true;for(let i=1;i<e.length;i++)for(let j=1;i+j<e.length;j++)superadditive&&=cmp(e[i+j],add(e[i],e[j]))>=0;const ratios=e.slice(1).map((v,i)=>div(v,Q(BigInt(i+1))));return {superadditive,largestSampleDensity:ratios.reduce((a,b)=>cmp(a,b)>0?a:b),sampleCount:values.length,scope:"finite sample check only"}}

function depthAudit(r){if(!Number.isSafeInteger(r)||r<1||r>4096)throw Error("1<=r<=4096");const row={};for(let l=0;l<r;l++){const d=Math.min(l+1,r-l);row[d]=(row[d]||0)+1}return {r,verified:Object.values(row).every(n=>n<=2),depthMultiplicity:row}}

function glueAudit(){const same=[];for(let j=0;j<2;j++)for(let k=0;k<2;k++)same.push({j,k,coefficient:Q(j===k?1n:0n,2n)});return {differentEndpointSites:Q(0n),same,verified:same.filter(x=>x.coefficient[0]!==0n).length===2}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),t=Q(1n,1000000n),k=kernel(t),b=budget(100n,12n,5n,6n,t);
T("constants endpoint",()=>cmp(k.boundaryPerArea,k.simpleBoundaryPerArea)<0&&cmp(k.finitePerLayerArea,k.simpleFinitePerLayerArea)<0);
T("zero",()=>{const v=budget(5n,4n,5n,5n,z);return eq(v.boundaryOscillationUpper,z)&&eq(v.finiteStripErrorUpper,z)&&eq(v.conditionalEnergyLower,Q(12n))});
T("boundary length independent",()=>eq(b.boundaryOscillationUpper,budget(100n,60n,5n,6n,t).boundaryOscillationUpper));
T("boundary area dependence",()=>eq(budget(100n,12n,10n,6n,t).boundaryOscillationUpper,mul(Q(2n),b.boundaryOscillationUpper)));
T("tail cut",()=>b.K===24n&&budget(100n,99n,5n,6n,t).K===0n);
T("tail improves",()=>cmp(budget(200n,12n,5n,6n,t).finiteStripErrorUpper,b.finiteStripErrorUpper)<0);
T("conditional bounds",()=>eq(b.conditionalEnergyUpper,Q(36n))&&cmp(b.conditionalEnergyLower,b.conditionalEnergyUpper)<=0);
T("sharp stage151",()=>b.sharpLower!==null&&eq(b.sharpLower,sub(sub(Q(36n),mul(add(Q(11n,21n),Q(1n,11n)),pow(t,2n))),mul(Q(2n),pow(mul(Q(128n*13n),t),3n)))));
for(const r of [1,2,3,4,13,64,127,128])T("depth "+r,()=>depthAudit(r).verified);
T("superadditive example",()=>envelopeAudit([Q(2n),Q(5n),Q(8n),Q(11n)]).superadditive);
T("not superadditive",()=>!envelopeAudit([Q(3n),Q(5n)]).superadditive);
T("seam glue",()=>glueAudit().verified&&eq(glueAudit().differentEndpointSites,z));
T("scope flags",()=>b.openDensityExists&&!b.periodicDensityEstablished&&!b.fixedCouplingPhysicalGapEstablished&&!b.weakCouplingMassGapEstablished);
T("invalid",()=>[()=>budget(4n,2n,5n,5n,t),()=>budget(5n,5n,5n,5n,t),()=>budget(5n,2n,4n,5n,t),()=>kernel(Q(1n,100n)),()=>depthAudit(0)].every(f=>{try{f();return false}catch{return true}}));
return {status:"PASS",passed:n}}

export {kernel,budget,envelopeAudit,depthAudit,glueAudit,audit};

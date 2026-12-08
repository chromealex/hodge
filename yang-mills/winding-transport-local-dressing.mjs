function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function max(x,y){return cmp(x,y)>=0?x:y}

function incidence(sx,sy,jx,jy){if([sx,sy,jx,jy].some(x=>typeof x!=="bigint"||x<1n))throw Error("positive integer majorants");return {support:sx+sy,row:2n*(sx+sy)*jx*jy}}

function constants(lambda,M){if(typeof lambda!=="bigint"||typeof M!=="bigint"||lambda<1n||M<1n)throw Error("positive integer proven majorants");return {lambda,M,C1:Q(16n,3n),C2:1000000n*lambda**2n,C3:10000n*lambda**7n+1000n*M**3n,flowInterval:Q(1n,16n*lambda**2n),scope:"conditional calculator: lambda and M must be verified majorants of the local families and metric derivative bounds; no numeric values inferred"}}

function budget(L,area,t,lambda,M,kappa=Q(1n)){if(typeof L!=="bigint"||L<32n||typeof area!=="bigint"||area<25n)throw Error("L>=32, area>=25");t=nn(t);kappa=nn(kappa);if(!kappa[0])throw Error("positive kappa");const c=constants(lambda,M);if(cmp(t,Q(1n,1000000n))>0||cmp(t,c.flowInterval)>0)throw Error("t outside certified flow interval");const t2=pow(t,2n),t3=pow(t,3n),alpha=sub(sub(sub(Q(1n),mul(c.C1,t)),mul(Q(c.C2),t2)),mul(Q(c.C3),t3)),center=sub(Q(3n*L),mul(Q(L,21n),t2)),err=mul(Q(3n*L*c.C3),t3),valid=cmp(alpha,Q(0n))>0,gap=valid?max(Q(0n),sub(mul(Q(6n),alpha),mul(Q(2n),err))):null;
return {L,area,t,kappa,...c,rank:area,center,alpha,backgroundRemainderUpper:err,bandLower:valid?sub(center,err):null,bandUpper:valid?add(center,err):null,nextEnergyLower:valid?sub(add(center,mul(Q(6n),alpha)),err):null,dimensionlessBandSeparationLower:gap,physicalBandSeparationLower:gap?div(gap,mul(Q(2n),kappa)):null,isolatedRankCertified:!!gap&&cmp(gap,Q(0n))>0,fixedCouplingLengthUniformGap:false,weakCouplingMassGapEstablished:false}}

function fusion(){const d0=6n,d2=14n;const source=[{delta:d0,weight:Q(1n,16n),drift:Q(-1n)},{delta:d2,weight:Q(3n,16n),drift:Q(1n,3n)}];return {channels:source.map(c=>({...c,transportCorrection:mul(Q(-1n,12n),c.drift),originalLift:div(mul(Q(-1n),c.drift),Q(c.delta)),transportedLift:add(div(mul(Q(-1n),c.drift),Q(c.delta)),mul(Q(-1n,12n),c.drift))})),vacuum:Q(-1n,12n),incident:sub(Q(-1n,24n),Q(3n,56n)),lineCorrection:Q(-1n,21n)}}

function matrixAudit(){const A=[0n,3n,9n,17n],V=[[0n,0n,0n,0n],[0n,0n,2n,3n],[0n,2n,0n,4n],[0n,3n,4n,0n]],clean=[true,true,false,false];const S=V.map((r,i)=>r.map((v,j)=>i!==j&&(clean[i]||clean[j])?Q(-v,A[i]-A[j]):Q(0n)));const W=V.map((r,i)=>r.map((v,j)=>add(Q(v),mul(Q(A[i]-A[j]),S[i][j]))));return {verified:S.every((r,i)=>r.every((v,j)=>cmp(add(v,S[j][i]),Q(0n))===0))&&W.every((r,i)=>r.every((v,j)=>cmp(v,Q(clean[i]||clean[j]?0n:V[i][j]))===0))}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),t=Q(1n,10n**15n),b=budget(64n,30n,t,2n,3n);T("commutator incidence",()=>incidence(4n,4n,8n,16n).row===2048n);T("nested support",()=>incidence(incidence(4n,4n,8n,16n).support,4n,1n,1n).support===12n);T("skew clean removal",()=>matrixAudit().verified);T("transported first lift",()=>eq(fusion().channels[0].transportedLift,Q(1n,4n))&&eq(fusion().channels[1].transportedLift,Q(-13n,252n)));T("line coefficient",()=>eq(mul(Q(4n),sub(fusion().incident,fusion().vacuum)),fusion().lineCorrection));T("free rank",()=>b.rank===30n);T("free gap",()=>eq(budget(64n,30n,z,2n,3n).dimensionlessBandSeparationLower,Q(6n)));T("center",()=>eq(b.center,sub(Q(192n),Q(64n,21n*10n**30n))));T("positive gap",()=>b.isolatedRankCertified);T("area independent",()=>eq(b.dimensionlessBandSeparationLower,budget(64n,10n**12n,t,2n,3n).dimensionlessBandSeparationLower));T("cubic loss",()=>eq(b.backgroundRemainderUpper,mul(Q(8n),budget(64n,30n,div(t,Q(2n)),2n,3n).backgroundRemainderUpper)));T("physical",()=>eq(budget(64n,30n,t,2n,3n,Q(2n)).physicalBandSeparationLower,div(b.physicalBandSeparationLower,Q(2n))));T("honest large L",()=>!budget(10n**45n,30n,t,2n,3n).isolatedRankCertified);T("scope flags",()=>!b.fixedCouplingLengthUniformGap&&!b.weakCouplingMassGapEstablished);T("validation",()=>[()=>budget(31n,30n,z,2n,3n),()=>budget(64n,24n,z,2n,3n),()=>budget(64n,30n,z,0n,3n),()=>budget(64n,30n,Q(1n,100n),2n,3n),()=>budget(64n,30n,z,2n,3n,z)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {incidence,constants,budget,fusion,matrixAudit,audit};

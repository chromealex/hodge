function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function face(Cp,deltas){const weights=[Q(1n,16n),Q(3n,16n)];const channels=deltas.map((d,i)=>{const first=Q(d-Cp,6n),back=Q(-d-Cp,6n),lift=div(mul(Q(-1n),first),Q(d));return {d,weight:weights[i],first,back,lift,second:mul(weights[i],mul(back,lift))}});return {Cp,channels,coefficient:channels.reduce((s,c)=>add(s,c.second),Q(0n))}}

function coefficients(r){if(typeof r!=="bigint"||r<3n)throw Error("r>=3");const interior=face(12n,[6n,14n]),boundary=face(9n,[3n,11n]),total=mul(Q(4n),add(mul(Q(r-1n),interior.coefficient),boundary.coefficient));return {r,interior,boundary,total,density:div(total,Q(r)),boundaryExcess:sub(mul(Q(-1n),div(total,Q(r))),Q(1n,21n))}}

function rootFloorRatio(t){t=nn(t);if(!t[0])throw Error("positive t");let lo=0n,hi=1n;while(hi**3n*t[0]<=t[1])hi*=2n;while(hi-lo>1n){const m=(lo+hi)/2n;if(m**3n*t[0]<=t[1])lo=m;else hi=m}return lo}

function budget(L,r,t,area=25n){if(typeof L!=="bigint"||L<5n||typeof r!=="bigint"||r<3n||r>=L||typeof area!=="bigint"||area<25n)throw Error("L>=5, 3<=r<L, area>=25");t=nn(t);const R=Q(1n,128n*(r+1n)),u=div(t,R);if(cmp(u,Q(1n,4n))>0)throw Error("t<=R/4");const c=coefficients(r),t2=pow(t,2n),err=mul(Q(2n),pow(u,3n)),center=add(Q(3n*r),mul(c.total,t2)),lower=div(sub(center,err),Q(r)),upper=add(sub(Q(3n),div(t2,Q(21n))),mul(Q(2000000000n),pow(t,3n)));return {L,r,area,t,R,u,conditionalRank:4n*area,center,conditionalRemainder:err,conditionalLower:sub(center,err),conditionalUpper:add(center,err),energyDensityLower:lower,energyDensityUpper:cmp(t,Q(1n,10000n))<=0?upper:null,boundaryDensityError:mul(c.boundaryExcess,t2),remainderDensityError:div(err,Q(r)),scope:"actual finite-volume odd-sector bottom, conditional open-segment lower; no excited-band gap",fixedCouplingLengthUniformGap:false,weakCouplingMassGapEstablished:false}}

function optimized(L,t,area=25n){t=nn(t);if(cmp(t,Q(1n,1000000n))>0)throw Error("t<=1e-6");const root=t[0]?rootFloorRatio(t):L-1n,r=root<L-1n?root:L-1n;return budget(L,r,t,area)}

function constants(){const o=Q(1n),u=Q(1n,4n),G=Q(2n,3n),scaled=div(G,sub(o,u)),cubic=add(scaled,mul(Q(2n),u));const ratio=mul(Q(2n*128n**3n),Q(64n,27n));return {schurMax:G,scaled,cubic,ratio,verified:cmp(scaled,o)<0&&cmp(cubic,Q(2n))<0&&cmp(ratio,Q(10000000n))<0&&cmp(Q(128n*101n,1000000n),u)<0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),t=Q(1n,1000000n),c=coefficients(3n),b=optimized(1000n,t);T("constants",()=>constants().verified);T("interior",()=>eq(c.interior.coefficient,Q(-1n,84n)));T("boundary",()=>eq(c.boundary.coefficient,Q(-1n,44n)));T("boundary fusion",()=>eq(c.boundary.channels[0].lift,Q(1n,3n))&&eq(c.boundary.channels[1].lift,Q(-1n,33n)));T("total",()=>eq(c.total,sub(Q(-2n,21n),Q(1n,11n))));for(const r of [3n,4n,16n,100n,10000n])T("density "+r,()=>eq(coefficients(r).boundaryExcess,Q(10n,231n*r)));T("optimal root",()=>b.r===100n&&rootFloorRatio(Q(2n,1000000n))===79n);T("short lattice",()=>optimized(16n,t).r===15n);T("zero",()=>eq(optimized(16n,z).energyDensityLower,Q(3n)));T("area independent",()=>eq(b.energyDensityLower,optimized(1000n,t,10n**12n).energyDensityLower));T("rank",()=>b.conditionalRank===100n);T("cubic remainder",()=>eq(b.conditionalRemainder,mul(Q(2n),pow(b.u,3n))));T("window sum",()=>eq(b.energyDensityLower,sub(sub(sub(Q(3n),div(pow(t,2n),Q(21n))),b.boundaryDensityError),b.remainderDensityError)));T("scope flags",()=>!b.fixedCouplingLengthUniformGap&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(5n,2n,t),()=>budget(5n,5n,t),()=>optimized(5n,Q(1n,100n)),()=>budget(1000n,999n,Q(1n,1000n)),()=>budget(5n,3n,t,24n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {face,coefficients,budget,optimized,constants,audit};

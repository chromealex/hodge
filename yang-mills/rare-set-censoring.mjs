function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function censor(p,gamma,a,B=1n,eps=Q(1n,2n)){p=unit(p);gamma=unit(gamma);a=nn(a);eps=unit(eps);count(B);const o=Q(1n),z=Q(0n);if(!a[0]||!eps[0]||cmp(eps,o)>=0)throw Error("a>0, 0<eps<1");
 const good=sub(gamma,mul(sub(div(o,eps),o),p)),bad=mul(sub(o,eps),sub(o,p)),lower=max(z,min(good,bad)),upper=min(o,add(gamma,p));return {p,gamma,a,B,eps,goodCoefficient:good,badCoefficient:bad,fullDeficitGapLower:lower,fullDeficitGapUpper:upper,physicalEnergyGapLower:div(lower,mul(a,Q(B))),physicalDeficitScaleErrorUpper:div(p,mul(a,Q(B))),symmetricGapErrorCertified:cmp(gamma,bad)<=0&&cmp(eps,Q(1n,2n))===0,conditionalOnCertifiedGoodGap:true,weakCouplingMassGapEstablished:false}}

function eventBudget(p,B,interiorCount=1n){p=unit(p);count(B);count(interiorCount,0n);if(interiorCount>B-1n)throw Error("interior count <= B-1");const o=Q(1n);return {p,B,interiorCount,interiorUnionRelativeEnergyUpper:min(o,mul(Q(interiorCount),p)),bothEndpointsRelativeEnergyUpper:B>=2n?min(o,mul(Q(4n),p)):null,singleEndpointRelativeEnergyUpper:o}}

function bandUnion(p,r,a,B=1n){p=unit(p);r=unit(r);a=nn(a);count(B);if(!r[0]||!a[0])throw Error("positive spectral ratio and spacing");const o=Q(1n),mass=min(o,div(p,r)),e=mul(Q(2n),add(mass,p));return {p,r,a,B,sliceBandMassUpper:mass,endpointUnionAbsoluteEnergyUpper:min(o,e),physicalDeficitErrorUpper:div(min(o,e),mul(a,Q(B))),relativeToUnknownUnshiftedGap:false}}

function center(beta,shape,axis){beta=nn(beta);if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<4n)||!Number.isSafeInteger(axis)||axis<0||axis>2)throw Error("extents>=4 axis 0..2");const L=shape[axis],k=shape.reduce((a,x,i)=>i===axis?a:a*x,1n),m=L/3n,x=div(Q(m),add(mul(Q(4n),beta),Q(2n))),bits=x[0]/x[1],valid=!beta[0]||bits>=6n,decayBits=valid?k/8n:0n,cap=decayBits>4096n?4096n:decayBits;return {beta,shape,axis,L,k,m,bits,informative:valid,decayBits,materializedDecayBits:cap,p:Q(1n,1n<<cap),scope:"all parallel bare winding traces |s|>=1/2, uniform entry conditional on other slices"}}

function model(){// Uniform three-state reversible positive transition; C is state 2.
 const o=Q(1n),z=Q(0n),p=Q(1n,10n),P=[[Q(3n,4n),Q(1n,5n),Q(1n,20n)],[Q(1n,5n),Q(3n,4n),Q(1n,20n)],[Q(1n,20n),Q(1n,20n),Q(9n,10n)]];
 // Use a nonuniform stationary law with an independent rare coordinate instead, yielding a genuinely small entry including from C.
 const u=[Q(9n,20n),Q(9n,20n),p],r=Q(4n,5n),T=u.map((_,i)=>u.map((v,j)=>i<2&&j<2?add(v,mul(r,Q(i===j?1n:-1n,2n))):v));
 // This matrix has eigenvalues 1,r,0 (the difference of the two good states and the good/bad contrast).
 const gamma=sub(sub(o,r),p),full=sub(o,r),b=censor(p,gamma,o),v=[o,Q(-1n),z];
 const q=(f)=>T.reduce((s,row,i)=>row.reduce((t,Pij,j)=>add(t,mul(Q(1n,2n),mul(mul(u[i],Pij),pow(sub(f[i],f[j]),2n)))),s),z);
 const goodQ=(f)=>T.slice(0,2).reduce((s,row,i)=>row.slice(0,2).reduce((t,Pij,j)=>add(t,mul(Q(1n,2n),mul(mul(u[i],Pij),pow(sub(f[i],f[j]),2n)))),s),z);
 const norm=mul(Q(2n),u[0]),f=[z,z,o];
 return {p,gamma,full,uniformEntry:T.every(row=>cmp(row[2],p)===0),rowsNormalized:T.every(row=>cmp(row.reduce(add,z),o)===0),nonnegative:T.every(row=>row.every(x=>x[0]>=0n)),reversible:T.every((row,i)=>row.every((x,j)=>cmp(mul(u[i],x),mul(u[j],T[j][i]))===0)),gapExact:cmp(div(q(v),norm),full)===0&&cmp(div(goodQ(v),norm),gamma)===0,comparison:cmp(b.fullDeficitGapLower,full)<=0&&cmp(full,b.fullDeficitGapUpper)<=0,singleEndpointAllEnergy:q(f)}
}

function switchObstruction(p){p=unit(p);if(!p[0]||cmp(p,Q(1n,2n))>0)throw Error("0<p<=1/2");return {p,positiveTransferRatio:sub(Q(1n),mul(Q(2n),p)),repeatedEventBase:p,fullDeficit:mul(Q(2n),p),exceptionalDeficit:mul(Q(2n),p),relativeFraction:Q(1n)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),p=Q(1n,100n),g=Q(1n,10n),a=Q(1n,1000n);T("censor lower",()=>eq(censor(p,g,a).fullDeficitGapLower,Q(9n,100n)));T("censor upper",()=>eq(censor(p,g,a).fullDeficitGapUpper,Q(11n,100n)));T("physical units",()=>eq(censor(p,g,a,2n).physicalEnergyGapLower,Q(45n)));T("zero p small gap exact",()=>eq(censor(z,g,a).fullDeficitGapLower,g)&&eq(censor(z,g,a).fullDeficitGapUpper,g));T("bad fiber cap",()=>eq(censor(p,o,a).fullDeficitGapLower,Q(99n,200n)));T("uninformative lower",()=>eq(censor(Q(1n,2n),g,a).fullDeficitGapLower,z));T("variable epsilon",()=>eq(censor(p,g,a,1n,Q(3n,4n)).goodCoefficient,Q(29n,300n)));T("two endpoints",()=>eq(eventBudget(p,2n).bothEndpointsRelativeEnergyUpper,Q(1n,25n)));T("one step honest",()=>eventBudget(p,1n,0n).bothEndpointsRelativeEnergyUpper===null);T("interior union",()=>eq(eventBudget(p,5n,3n).interiorUnionRelativeEnergyUpper,Q(3n,100n)));T("band mass",()=>eq(bandUnion(p,Q(1n,2n),a).sliceBandMassUpper,Q(1n,50n)));T("band energy",()=>eq(bandUnion(p,Q(1n,2n),a).endpointUnionAbsoluteEnergyUpper,Q(3n,50n)));T("center long",()=>{const x=center(Q(100n),[100000n,100000n,100000n],0);return x.informative&&x.decayBits===1250000000n&&x.materializedDecayBits===4096n});T("center short",()=>!center(Q(100n),[4n,4n,4n],0).informative);T("center zero beta",()=>center(z,[4n,4n,4n],0).informative);T("model",()=>{const m=model();return m.uniformEntry&&m.rowsNormalized&&m.nonnegative&&m.reversible&&m.gapExact&&m.comparison});T("switch obstruction",()=>{const x=switchObstruction(Q(1n,1000000n));return eq(x.fullDeficit,x.exceptionalDeficit)&&eq(x.relativeFraction,o)});T("scope flags",()=>!censor(p,g,a).weakCouplingMassGapEstablished&&!bandUnion(p,g,a).relativeToUnknownUnshiftedGap);T("invalid",()=>[()=>censor(Q(2n),g,a),()=>censor(p,g,z),()=>censor(p,g,a,1n,o),()=>eventBudget(p,2n,2n),()=>bandUnion(p,z,a),()=>center(z,[4n,4n,4n],3),()=>switchObstruction(z)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {censor,eventBudget,bandUnion,center,model,switchObstruction,audit};

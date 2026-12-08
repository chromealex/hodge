function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(b,M,kappa,ell=Q(1n)){if(typeof b!=="bigint"||b<8n||b%2n||typeof M!=="bigint"||M<5n)throw Error("even b>=8, M>=5");kappa=nn(kappa);ell=nn(ell);if(!ell[0]||!kappa[0]||cmp(kappa,Q(1n,8n))>0)throw Error("0<kappa<=1/8, ell>0");const meanLower=sub(div(kappa,Q(2n)),div(sq(kappa),Q(4n))),varianceLower=sub(Q(1n,2n),kappa),cUpper=mul(Q(4n),kappa),constant=add(mul(Q(16384n),sq(kappa)),Q(40n,M*M));return {b,M,kappa,ell,meanLower,meanUpper:kappa,cosineSquareLower:varianceLower,adjustmentUpper:cUpper,profileLower:sub(Q(1n),cUpper),plaquetteDefectUpper:Q(128n,b**4n),derivativeNormUpper:Q(7n*b*b),coarseRescaledHessianRayleighUpper:constant,hessianRayleighUpper:div(constant,Q(b*b)),physicalRescaledHessianRayleighUpper:div(constant,sq(ell)),scope:"actual nonflat background, full mean modulo coarse gauge, commuting physical tangent; bare action Hessian only",actualPosteriorBoundCertified:false,physicalGapCertified:false,continuumCertified:false}}

function cancelMoments(cosines,sines){if(!Array.isArray(cosines)||cosines.length<2||!Array.isArray(sines)||sines.length!==cosines.length)throw Error("matching arrays");const n=Q(BigInt(cosines.length)),z=Q(0n),o=Q(1n),avg=xs=>div(xs.reduce(add,z),n);for(let i=0;i<cosines.length;i++)if(cmp(add(sq(cosines[i]),sq(sines[i])),o)!==0)throw Error("unit circle");const m=avg(cosines),a=avg(cosines.map(sq)),s=avg(sines),cross=avg(cosines.map((x,i)=>mul(x,sines[i])));if(!a[0]||s[0]||cross[0])throw Error("symmetric phases with nonzero cosine square");const c=div(m,a),v=cosines.map(x=>sub(o,mul(c,x))),real=avg(cosines.map((x,i)=>mul(x,v[i]))),imag=avg(sines.map((x,i)=>mul(x,v[i])));return {m,a,c,v,real,imag,verified:!real[0]&&!imag[0]}}

function monotonicity(oldErr,newErr,energy,D){oldErr=nn(oldErr);newErr=nn(newErr);energy=nn(energy);D=nn(D);if(cmp(newErr,oldErr)>0)throw Error("nested observation must reduce residual");return {oldSufficient:cmp(oldErr,mul(D,energy))<=0,newSufficient:cmp(newErr,mul(D,energy))<=0,actualWilsonBoundCertified:false}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n);const c=[o,Q(3n,5n),Q(-4n,5n),Q(-4n,5n),Q(3n,5n),Q(-1n)],s=[z,Q(4n,5n),Q(3n,5n),Q(-3n,5n),Q(-4n,5n),z];const w=cancelMoments(c,s);T("symmetric moment cancellation",()=>w.verified);T("nonzero mean example",()=>eq(w.m,Q(-1n,15n)));T("nonzero positive mean example",()=>{const v=cancelMoments(c.map(x=>Q(-x[0],x[1])),s);return v.verified&&eq(v.m,Q(1n,15n))});for(const b of [8n,16n,128n,10000n]){const v=budget(b,5n,Q(1n,8n));T("positive chart radius "+b,()=>cmp(v.meanLower,z)>0&&cmp(v.profileLower,Q(1n,2n))>=0&&cmp(v.cosineSquareLower,Q(1n,4n))>=0);T("physical rescaling "+b,()=>eq(mul(Q(b*b),v.hessianRayleighUpper),v.physicalRescaledHessianRayleighUpper))}T("vanishing coefficient",()=>cmp(budget(8n,1000000n,Q(1n,1000000n)).coarseRescaledHessianRayleighUpper,Q(1n,1000n))<0);T("monotonicity",()=>monotonicity(Q(1n,2n),Q(1n,4n),Q(1n,8n),Q(4n)).newSufficient);T("no converse",()=>{const v=monotonicity(Q(1n,2n),Q(1n,4n),Q(1n,8n),Q(2n));return !v.oldSufficient&&v.newSufficient});T("scope flags",()=>{const v=budget(8n,5n,Q(1n,8n));return !v.actualPosteriorBoundCertified&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(7n,5n,Q(1n,8n)),()=>budget(8n,4n,Q(1n,8n)),()=>budget(8n,5n,z),()=>budget(8n,5n,Q(1n,4n)),()=>cancelMoments([o,o],[o,z]),()=>monotonicity(z,o,o,o)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,cancelMoments,monotonicity,audit};

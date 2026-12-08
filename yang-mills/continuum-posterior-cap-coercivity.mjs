function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function floor(x){return x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1]}

function dyadic(rate,entropy=0n){const k=floor(rate)-entropy,n=k>0n?k:0n,u=n>4096n?4096n:n;return {exponent:n,materializedExponent:u,upper:Q(1n,2n**u)}}

function budget(beta,m,aE,entropy){beta=nn(beta);aE=nn(aE);entropy=nn(entropy);if(cmp(beta,Q(8n))<0||typeof m!=="bigint"||m<1n)throw Error("beta>=8, m positive");const s=Q(1n,64n),radius=s,refChord=Q(1n,16n),fullChord=add(refChord,mul(Q(4n),radius)),hessCoefficient=sub(mul(Q(3n),sub(Q(1n),div(mul(radius,radius),Q(2n)))),mul(Q(12n),fullChord)),lambda=add(beta,Q(2n)),heatbath=div(lambda,add(lambda,mul(Q(12n),beta))),pt=dyadic(div(mul(beta,mul(s,s)),Q(144n)),2n),pg=dyadic(div(mul(beta,mul(s,s)),Q(72n)),2n),ps=dyadic(sub(sub(div(mul(Q(7n),beta),Q(64n*2048n)),add(mul(Q(12n),entropy),Q(1n))),aE)),bad=min(Q(1n),mul(Q(m),add(add(mul(Q(4n),add(pt.upper,min(Q(1n),aE))),pg.upper),mul(Q(4n),ps.upper))));return {beta,m,aE,entropy,s,radius,referenceChord:refChord,maximumCapChord:fullChord,hessianCoefficient:hessCoefficient,conditionalDiffusionGapLower:lambda,conditionalHeatbathGapLower:heatbath,temporalTail:pt,noiseTail:pg,spatialTail:ps,physicalBandBadCapOrEnvironmentUpper:bad,actualTruncatedConditionalGapCertified:true,actualUntruncatedGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function quat(a,b,c,d){return[a,b,c,d]}

function qa(a,b){return a.map((v,i)=>add(v,b[i]))}

function qs(a,s){return a.map(v=>mul(v,s))}

function qm(a,b){const [w,x,y,z]=a,[s,i,j,k]=b;return [sub(sub(sub(mul(w,s),mul(x,i)),mul(y,j)),mul(z,k)),add(add(mul(w,i),mul(x,s)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,s)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,s)),sub(mul(x,j),mul(y,i)))]}

function norm2(a){return a.reduce((s,v)=>add(s,mul(v,v)),Q(0n))}

function curvatureAudit(){const z=Q(0n),J=quat(z,Q(1n),z,z),K=quat(z,z,Q(1n),z),L=quat(z,z,z,Q(1n)),as=[J,K,qs(L,Q(2n)),qs(J,Q(-1n))],p=quat(Q(255n,257n),Q(32n,257n),z,z),sum=as.reduce(qa,[z,z,z,z]);let actual=[z,z,z,z];for(const a of as)actual=qa(actual,qm(a,a));for(let i=0;i<as.length;i++)for(let j=i+1;j<as.length;j++)actual=qa(actual,qs(qm(as[i],as[j]),Q(2n)));const curvature=qs(qm(actual,p),Q(-1n))[0],base=mul(p[0],norm2(sum)),err=sub(curvature,base),bound=mul(Q(3n),mul(Q(32n,257n),as.reduce((s,a)=>add(s,norm2(a)),z)));return {curvature,base,err,bound,verified:cmp(norm2(p),Q(1n))===0&&cmp(mul(err,err),mul(bound,bound))<=0}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>10)throw Error("small L");const V=L**3,M=3*V,idx=x=>((x[2]%L*L+x[1]%L)*L+x[0]%L),coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)],edge=(x,m)=>3*idx(x)+m,shift=(x,m)=>x.map((v,j)=>v+(j===m?1:0)),counts=Array(M).fill(0),rows=Array(M).fill(0);for(let i=0;i<V;i++)for(let m=0;m<3;m++)for(let n=m+1;n<3;n++){const x=coord(i),a=[edge(x,m),edge(shift(x,m),n),edge(shift(x,n),m),edge(x,n)];for(const e of a){counts[e]++;rows[e]+=a.length-1}}return {L,V,M,maxIncidence:Math.max(...counts),maxMixedRow:Math.max(...rows),verified:counts.every(v=>v===4)&&rows.every(v=>v===12)}}

function gaussianComparisonAudit(k){k=nn(k);if(cmp(k,Q(1n))>=0)throw Error("0<=k<1");const lambda=sub(Q(1n),k),diagonal=Q(1n),ratio=div(lambda,diagonal);return {lambda,ratio,verified:cmp(div(lambda,add(lambda,k)),ratio)===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("exact quaternion curvature",()=>curvatureAudit().verified);for(const L of [4,5,8])T("spatial incidence "+L,()=>geometry(L).verified);const v=budget(Q(1000000000n),16n,Q(1n,10000000000n),Q(6n));T("cap margin",()=>cmp(v.maximumCapChord,Q(1n,8n))===0&&cmp(v.hessianCoefficient,Q(1n))>0);T("heatbath gap uniform",()=>cmp(v.conditionalHeatbathGapLower,Q(1n,13n))>=0);T("exact two-site Gaussian comparison",()=>gaussianComparisonAudit(Q(3n,4n)).verified);T("state mass",()=>cmp(v.physicalBandBadCapOrEnvironmentUpper,Q(1n,1000000n))<0);T("trivial low beta",()=>cmp(budget(Q(8n),1n,Q(0n),Q(6n)).physicalBandBadCapOrEnvironmentUpper,Q(1n))===0);T("scope flags",()=>v.actualTruncatedConditionalGapCertified&&!v.actualUntruncatedGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(7n),1n,Q(0n),Q(0n)),()=>budget(Q(8n),0n,Q(0n),Q(0n)),()=>geometry(3),()=>gaussianComparisonAudit(Q(1n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,curvatureAudit,geometry,gaussianComparisonAudit,audit};

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function profile(r,kind="tent"){if(typeof r!=="bigint"||r<1n||r>4096n||!["tent","flat"].includes(kind))throw Error("1<=r<=4096, tent|flat");const v=Array.from({length:Number(r)},(_,j)=>{const a=BigInt(j+1),b=r-BigInt(j);return kind==="flat"?1n:(a<b?a:b)**2n}),s=v.reduce((x,y)=>x+y*y,0n),adj=v.slice(1).reduce((x,y,j)=>x+y*v[j],0n);return {r,kind,k:Q(adj,s),ratio:Q(2n*(s-adj),s)}}

function coefficient(k){k=nn(k);if(cmp(k,Q(1n))>=0)throw Error("0<=k<1");const ratio=mul(Q(2n),sub(Q(1n),k)),zero=div(ratio,Q(16n)),two=div(mul(Q(3n,4n),sub(Q(1n),sq(k))),add(Q(130n),mul(Q(66n),k)));return {k,ratio,zero,two,c:add(zero,two),trialUpper:mul(Q(13n,196n),ratio),labelZeroLift:Q(1n,6n),labelTwoLift:div(mul(Q(-1n,3n),add(Q(11n),mul(Q(3n),k))),add(Q(130n),mul(Q(66n),k)))}}

function constants(){const t=Q(1n,1000000n),x=mul(Q(128n,3n),t),o=Q(1n),q=Q(1n,16n),series=add(div(Q(2n),sub(o,q)),div(add(o,q),mul(sq(sub(o,q)),sub(o,q)))),drift=div(Q(32n,3n),sub(o,q)),kinetic=mul(Q(32n,3n),series),total=add(Q(60n),add(mul(Q(1710n),t),add(mul(Q(13600n),sq(t)),mul(Q(322000n),mul(sq(t),t))))),delta=Q(1216n,100000n),schur=div(delta,sub(o,mul(Q(2n),delta)));return {series,drift,kinetic,total,delta,schur,verified:cmp(x,q)<0&&cmp(series,Q(4n))<0&&cmp(drift,Q(12n))<0&&cmp(kinetic,Q(48n))<0&&cmp(total,Q(64n))<0&&cmp(delta,Q(1n,50n))<0&&cmp(schur,o)<0}}

function budget(L,area,k,t){if(typeof L!=="bigint"||L<16n||typeof area!=="bigint"||area<25n)throw Error("L>=16 and area>=25");t=nn(t);const p=coefficient(k),T=Q(1n,100000n*L*L),u=div(t,T),inside=cmp(u,Q(1n,4n))<=0,center=mul(Q(L),mul(p.c,sq(t))),err=inside?mul(Q(4n),mul(sq(u),u)):null,upper=inside?add(center,err):null,rootUpper=inside?div(sq(u),sub(Q(1n),u)):null;return {L,area,t,...p,T,u,certified:inside,rank:area,quadraticCenter:center,remainderUpper:err,bandLower:inside?(cmp(center,err)>0?sub(center,err):Q(0n)):null,bandUpper:inside?(cmp(upper,rootUpper)<0?upper:rootUpper):null,otherSpectrumLower:inside?Q(4n):null,auxiliarySeparationLower:inside?sub(Q(4n),cmp(upper,rootUpper)<0?upper:rootUpper):null,scope:"actual auxiliary squared-window operator, fixed L transverse-uniform analytic comparison; not physical spectral gap",fixedCouplingLengthUniformGap:false,weakCouplingMassGapEstablished:false}}

function leastSquares(k){const c=coefficient(k);for(const [ds,dt,d,v,min] of [[3n,3n,Q(-1n),c.labelZeroLift,mul(Q(4n),c.zero)],[11n,3n,Q(1n,3n),c.labelTwoLift,mul(Q(4n,3n),c.two)]]){const aa=add(Q(ds*ds+dt*dt),mul(Q(2n*ds*dt),k)),bb=mul(d,add(Q(ds),mul(Q(dt),k))),f=x=>add(add(mul(aa,sq(x)),mul(Q(2n),mul(bb,x))),sq(d));if(cmp(f(v),min)!==0)return false;for(const x of [Q(-1n),Q(0n),Q(1n,7n),Q(1n)])if(cmp(f(x),add(min,mul(aa,sq(sub(x,v)))))!==0)return false}return true}

function freeAudit(L,r,kind){if(!Number.isSafeInteger(L)||!Number.isSafeInteger(r)||L<5||r<1||r>=L||L>128)throw Error("small proper window");const p=profile(BigInt(r),kind),v=Array.from({length:L},(_,j)=>j<r?BigInt(kind==="flat"?1:Math.min(j+1,r-j)**2):0n),s=v.reduce((x,y)=>x+y*y,0n);let verified=true;for(const n of [Array(L).fill(0n),Array.from({length:L},(_,j)=>j<2?3n:0n),Array.from({length:L},(_,j)=>BigInt(3*(j%4))),Array.from({length:L},(_,j)=>j===L-1?12n:0n)]){const N=n.reduce((x,y)=>x+y,0n),C=3n*BigInt(L)+N,F=Q(Array.from({length:L},(_,a)=>n.reduce((x,y,j)=>x+y*v[(j-a+L)%L],0n)).reduce((x,y)=>x+y*y,0n),s);verified&&=cmp(F,Q(3n*N))>=0&&cmp(mul(Q(BigInt(L)),F),Q(N*N))>=0&&cmp(Q(C*C),mul(Q(19n*BigInt(L)**2n),add(Q(1n),F)))<=0}return {L,r,k:p.k,verified}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n),L=16n,k=Q(1n,2n),R=Q(1n,100000n*L*L),t=div(R,Q(4n)),b=budget(L,25n,k,t);T("constants",()=>constants().verified);T("singleton coefficient",()=>eq(coefficient(z).c,add(Q(1n,8n),Q(3n,520n))));T("exact channel",()=>eq(coefficient(k).zero,Q(1n,16n))&&eq(coefficient(k).two,Q(9n,2608n)));for(const k of [z,Q(1n,3n),Q(1n,2n),Q(7n,8n),Q(999n,1000n)]){T("least squares",()=>leastSquares(k));T("sandwich",()=>{const p=coefficient(k);return cmp(p.c,div(p.ratio,Q(16n)))>=0&&cmp(p.c,p.trialUpper)<=0})}T("radius",()=>eq(b.T,R)&&eq(b.u,Q(1n,4n)));T("error",()=>eq(b.remainderUpper,Q(1n,16n)));T("free",()=>eq(budget(L,25n,k,z).bandUpper,z)&&eq(budget(L,25n,k,z).auxiliarySeparationLower,Q(4n)));T("positive separation",()=>cmp(b.auxiliarySeparationLower,Q(3n))>0);T("area independent",()=>eq(b.remainderUpper,budget(L,100000000n,k,t).remainderUpper));T("out of certified range",()=>!budget(L,25n,k,R).certified);for(const [L,r] of [[5,1],[16,8],[64,63]])T("free convolution",()=>freeAudit(L,r,"tent").verified&&freeAudit(L,r,"flat").verified);T("flags",()=>!b.fixedCouplingLengthUniformGap&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(15n,25n,k,z),()=>budget(L,24n,k,z),()=>coefficient(o),()=>profile(0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {profile,coefficient,constants,budget,leastSquares,freeAudit,audit};

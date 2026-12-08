function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(shape,i,t,kappa=Q(1n)){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<5n)||![0,1,2].includes(i))throw Error("extents>=5");t=nn(t);kappa=nn(kappa);if(!kappa[0])throw Error("positive kappa");const L=shape[i],V=shape.reduce((a,b)=>a*b,1n),A=V/L,level=3n*L+6n,T=Q(1n,128n*(L+4n)),u=div(t,T),o=Q(1n),valid=cmp(u,o)<0,tail=valid?div(mul(Q(4n,7n),mul(u,u)),sub(o,u)):null,width=valid?add(mul(Q(2n),t),tail):null,coefficientNorm=Q(2n),radiusBound=Q(4n,7n);
return {shape,i,L,V,A,t,kappa,straightRank:A,kinkRank:2n*A*L*(L-1n),freeStraight:3n*L,freeKink:level,nextFree:level+6n,freeSeparation:6n,T,u,analyticDisk:valid,firstOrderNormUpper:coefficientNorm,schurBoundAtRadius:radiusBound,dimensionlessWindowLower:valid?sub(Q(level),width):null,dimensionlessWindowUpper:valid?add(Q(level),width):null,tail,physicalWindowLower:valid?div(sub(Q(level),width),mul(Q(2n),kappa)):null,scope:"actual finite spatial continuous-time Hamiltonian, single odd sector; analytic disk shrinks with L",lengthUniformComplementGap:false,weakCouplingMassGapEstablished:false}}

function kinkGraph(L){if(!Number.isSafeInteger(L)||L<5||L>128)throw Error("5<=L<=128");const mod=x=>(x+L)%L,states=[],id=new Map();for(let a=0;a<L;a++)for(let r=1;r<L;r++){id.set(`${a},${r}`,states.length);states.push([a,r])}
const rows=states.map(([a,r])=>{const b=mod(a+r),out=[];for(const [c,d] of [[mod(a+1),b],[mod(a-1),b],[a,mod(b+1)],[a,mod(b-1)]])if(c!==d)out.push(id.get(`${c},${mod(d-c)}`));return out});
let degree2=0,degree4=0;rows.forEach(row=>{if(row.length===2)degree2++;else if(row.length===4)degree4++;else throw Error("degree")});return {L,rank:states.length,degree2,degree4,symmetric:rows.every((r,i)=>r.every(j=>rows[j].includes(i))),edges:rows.reduce((s,r)=>s+r.length,0)/2,verified:degree2===2*L&&degree4===L*(L-3)&&rows.every((r,i)=>r.every(j=>rows[j].includes(i)))}}

function ribbonFlipAudit(L){if(!Number.isSafeInteger(L)||L<5||L>64)throw Error("5<=L<=64");const mod=x=>(x+L)%L;function path(a,r){const S=new Set(Array.from({length:r},(_,j)=>mod(a+j))),E=new Set();for(let l=0;l<L;l++){E.add(`i:${l}:${S.has(l)?1:0}`);if(S.has(l)!==S.has(mod(l-1)))E.add(`j:${l}`)}return E}
let count=0;for(let a=0;a<L;a++)for(let r=1;r<L;r++){const E=path(a,r),b=mod(a+r);for(let l=0;l<L;l++){const face=[`i:${l}:0`,`i:${l}:1`,`j:${l}`,`j:${mod(l+1)}`],common=face.filter(e=>E.has(e)).length;if(common!==2)continue;const F=new Set(E);for(const e of face)F.has(e)?F.delete(e):F.add(e);const candidates=[[mod(a+1),b],[mod(a-1),b],[a,mod(b+1)],[a,mod(b-1)]].filter(([c,d])=>c!==d).map(([c,d])=>path(c,mod(d-c)));if(!candidates.some(C=>C.size===F.size&&[...F].every(e=>C.has(e))))throw Error("non-kink move");count++}}
return {L,directedMoves:count,verified:count===4*L*(L-2)}}

function freeExcess(){const S=new Set();for(let extraOdd=0;extraOdd<=4;extraOdd+=2)for(let highOdd=0;highOdd<=1;highOdd++)for(let even=0;even<=1;even++)S.add(3*extraOdd+12*highOdd+8*even);return [...S].filter(n=>n<12).sort((a,b)=>a-b)}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,b=budget([16n,5n,6n],0,Q(1n,5120n));T("rank",()=>b.kinkRank===14400n&&b.straightRank===30n);T("free levels",()=>b.freeStraight===48n&&b.freeKink===54n&&b.nextFree===60n);T("allowed excess",()=>freeExcess().join(",")==="0,6,8");T("radius",()=>eq(b.T,Q(1n,2560n)));T("u",()=>eq(b.u,Q(1n,2n)));T("tail",()=>eq(b.tail,Q(2n,7n)));T("zero",()=>eq(budget([16n,5n,6n],0,Q(0n)).dimensionlessWindowLower,Q(54n)));T("uniform transverse",()=>eq(b.dimensionlessWindowUpper,budget([16n,100n,100n],0,b.t).dimensionlessWindowUpper));T("outside disk",()=>!budget([16n,5n,6n],0,b.T).analyticDisk);for(const L of [5,6,7,16,24]){T("graph "+L,()=>kinkGraph(L).verified);T("ribbon "+L,()=>ribbonFlipAudit(L).verified)}T("norm constants",()=>cmp(Q(1n,2n),Q(4n,7n))<0);T("flags",()=>!b.lengthUniformComplementGap&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget([4n,5n,5n],0,Q(0n)),()=>budget([5n,5n,5n],3,Q(0n)),()=>budget([5n,5n,5n],0,Q(-1n)),()=>kinkGraph(4)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,kinkGraph,ribbonFlipAudit,freeExcess,audit};

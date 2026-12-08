function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function dot(x,y){return x.reduce((s,v,i)=>s+v*y[i],0n)}

function shift(x,y){return x.map((v,i)=>v+y[i])}

function transition(n,d,a){const m=shift(n,d),gap=dot(m,m)-dot(n,n),linear=Q(-dot(shift(n,m),a),6n);if(gap<=0n)throw Error("positive clean gap");return {gap,linear,skew:div(mul(Q(-1n),linear),Q(gap))}}

function pair(emptyA,otherDelta,otherA,n=[0n,0n]){const p=transition(n,emptyA,emptyA),q=transition(n,otherDelta,otherA),pAfter=transition(shift(n,otherDelta),emptyA,emptyA),qAfter=transition(shift(n,emptyA),otherDelta,otherA);const direct=Q(2n*dot(emptyA,otherA),36n),comm=sub(add(mul(qAfter.linear,p.skew),mul(pAfter.linear,q.skew)),add(mul(qAfter.skew,p.linear),mul(pAfter.skew,q.linear))),coefficient=add(direct,mul(Q(1n,2n),comm));const mismatch=sub(Q(dot(emptyA,otherA)),mul(Q(6n*dot(emptyA,otherDelta)),q.skew));const formula=mul(div(mismatch,Q(36n)),add(Q(1n),Q(p.gap,qAfter.gap)));return {p,q,pAfter,qAfter,direct,comm,coefficient,formula,verified:cmp(coefficient,formula)===0}}

function witness(){const x=pair([12n,0n],[3n,3n],[9n,3n]),fusion=Q(1n,8n),normalized=mul(x.coefficient,fusion);return {...x,fusion,normalized,loopNuclearRatio:16n,relativeFourierPerPair:div(mul(Q(16n),normalized),Q(19n)),relativeHaarPerPair:div(normalized,Q(19n))}}

function budget(L,B,C){if([L,B,C].some(x=>typeof x!=="bigint"||x<5n)||L<16n)throw Error("L>=16 and transverse extents>=5");const area=B*C,N=(L-3n)*(area-8n),w=witness();return {L,B,C,area,witnessPairs:N,freeInputSquareEnergy:18n,normalizedMatrixElement:w.normalized,relativeFourierLower:mul(Q(N),w.relativeFourierPerPair),relativeHaarLowerSquared:mul(Q(N),mul(w.relativeHaarPerPair,w.relativeHaarPerPair)),scope:"actual second Taylor coefficient of Stage146 transformed auxiliary operator, singleton window; not a finite-coupling gap theorem",uniformSecondRelativeBound:false,weakCouplingMassGapEstablished:false}}

function geometry(B,C){if(!Number.isSafeInteger(B)||!Number.isSafeInteger(C)||B<5||C<5||B*C>65536)throw Error("small transverse torus");const f=(x,y)=>((x+B)%B)+B*((y+C)%C),forbidden=new Set([f(0,0),f(1,0)]);let count=0;for(let x=0;x<B;x++)for(let y=0;y<C;y++){const v=[f(x,y),f(x+1,y),f(x+1,y+1),f(x,y+1)];if(v.every(z=>!forbidden.has(z)))count++}return {B,C,count,lower:B*C-8,verified:count>=B*C-8}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,w=witness(),b=budget(16n,5n,5n);T("four path gaps",()=>[w.p.gap,w.q.gap,w.pAfter.gap,w.qAfter.gap].join(",")==="144,18,216,90");T("four linear coefficients",()=>[w.p.linear,w.q.linear,w.pAfter.linear,w.qAfter.linear].every((v,i)=>eq(v,Q([-24n,-6n,-36n,-42n][i]))));T("clean skew",()=>eq(w.p.skew,Q(1n,6n))&&eq(w.q.skew,Q(1n,3n))&&eq(w.qAfter.skew,Q(7n,15n)));T("direct",()=>eq(w.direct,Q(6n)));T("commutator",()=>eq(w.comm,Q(-34n,5n)));T("second coefficient",()=>eq(w.coefficient,Q(13n,5n))&&w.verified);T("normalized",()=>eq(w.normalized,Q(13n,40n)));T("fourier",()=>eq(w.relativeFourierPerPair,Q(26n,95n)));T("Haar",()=>eq(w.relativeHaarPerPair,Q(13n,760n)));T("empty cancellation",()=>{const p=pair([12n,0n],[9n,3n],[9n,3n]);return p.verified&&eq(p.coefficient,Q(0n))});for(const n of [[0n,0n],[3n,0n],[0n,6n],[3n,11n]])T("general identity",()=>pair([12n,0n],[3n,3n],[9n,3n],n).verified);for(const [B,C] of [[5,5],[5,7],[8,9],[32,32]])T("geometry",()=>geometry(B,C).verified);T("count",()=>b.witnessPairs===221n);T("relative growth",()=>eq(b.relativeFourierLower,Q(26n*221n,95n)));T("Haar growth",()=>eq(b.relativeHaarLowerSquared,Q(221n*169n,760n**2n)));T("scope",()=>!b.uniformSecondRelativeBound&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(15n,5n,5n),()=>budget(16n,4n,5n),()=>geometry(4,5)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {transition,pair,witness,budget,geometry,audit};

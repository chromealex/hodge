function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function profile(L,r){if(!Number.isSafeInteger(L)||!Number.isSafeInteger(r)||L<5||L>128||r<1||r>=L)throw Error("5<=L<=128, proper window");const w=Array.from({length:L},(_,j)=>j<r?BigInt(Math.min(j+1,r-j))**2n:0n),s=w.reduce((x,y)=>x+y*y,0n);return Array.from({length:L},(_,d)=>Q(w.reduce((x,y,j)=>x+y*w[(j+d)%L],0n),s))}

function bilinear(n,m,c){const L=n.length;if(m.length!==L||c.length!==L)throw Error("size");let s=Q(0n);for(let i=0;i<L;i++)for(let j=0;j<L;j++)if(n[i]&&m[j])s=add(s,mul(Q(n[i]*m[j]),c[(j-i+L)%L]));return s}

function cleanTransition(n,a,delta,c){if(!Array.isArray(n)||n.some(x=>typeof x!=="bigint"||x<0n)||a.length!==n.length||delta.length!==n.length||a.some((x,i)=>typeof x!=="bigint"||x<0n||typeof delta[i]!=="bigint"||delta[i]<0n||x>3n*delta[i]))throw Error("clean transition");const m=n.map((x,i)=>x+delta[i]),sum=n.map((x,i)=>x+m[i]),F=bilinear(n,n,c),Fp=bilinear(m,m,c),gap=sub(Fp,F),num=bilinear(sum,a,c);if(cmp(gap,Q(0n))<=0)throw Error("positive gap");const T1=div(mul(Q(-1n),num),Q(6n)),S=div(mul(Q(-1n),T1),gap);return {F,Fp,gap,T1,S,canceled:add(T1,mul(gap,S)),verified:cmp(S,Q(1n,2n))<=0&&cmp(S,Q(0n))>=0}}

function constants(){const main=96n,delta=480n,deltaRelative=Q(delta,3n),sum=add(Q(main),deltaRelative),fourier=mul(Q(8n,6n),sum),hilbert=mul(Q(16n,6n),sum);return {main,delta,deltaRelative,sum,fourier,hilbert,bound:Q(1024n),verified:cmp(fourier,Q(1024n))<0&&cmp(hilbert,Q(1024n))<0}}

function budget(L,V,t){if(typeof L!=="bigint"||L<16n||typeof V!=="bigint"||V<25n*L||V%L)throw Error("L>=16 and V/L>=25 integer");t=nn(t);const alpha=sub(Q(1n),mul(Q(1024n),t)),valid=cmp(alpha,Q(0n))>0;return {L,V,t,rank:V/L,referenceRelativeBound:Q(1024n),referenceComplementLower:valid?mul(Q(18n),alpha):Q(0n),referencePositive:valid,firstDerivativeUniform:true,actualHigherOrderUniform:false,scope:"first-order transformed auxiliary squared operator reference ONLY; fixed-volume graph remainder; no physical gap",weakCouplingMassGapEstablished:false}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n);T("constants",()=>constants().verified);for(const L of [5,16,32])for(const r of [1,Math.floor(L/2),L-1]){const c=profile(L,r),n0=Array(L).fill(0n),ns=Array.from({length:L},(_,j)=>BigInt(3*(j%3)));for(const [a,d] of [[[9n,3n],[3n,3n]],[[9n,3n],[11n,3n]],[[9n,3n],[9n,3n]],[[12n,0n],[12n,0n]]]){const A=Array(L).fill(0n),D=Array(L).fill(0n);A[0]=a[0];A[1]=a[1];D[0]=d[0];D[1]=d[1];T("clean cancellation "+L+"/"+r,()=>[n0,ns].every(x=>{const b=cleanTransition(x,A,D,c);return b.verified&&eq(b.canceled,z)}))}T("shift Cauchy "+L+"/"+r,()=>[1,L-1].every(s=>cmp(bilinear(ns,ns.map((_,j)=>ns[(j+s)%L]),c),bilinear(ns,ns,c))<=0))}
T("free rank",()=>budget(64n,1920n,z).rank===30n);T("reference free",()=>eq(budget(64n,1920n,z).referenceComplementLower,Q(18n)));T("reference scale",()=>eq(budget(64n,1920n,Q(1n,2048n)).referenceComplementLower,Q(9n)));T("volume uniform",()=>eq(budget(64n,1920n,Q(1n,2048n)).referenceComplementLower,budget(64000n,192000000n,Q(1n,2048n)).referenceComplementLower));T("scope flags",()=>!budget(64n,1920n,z).actualHigherOrderUniform&&!budget(64n,1920n,z).weakCouplingMassGapEstablished);return {status:"PASS",passed:n}}

export {profile,bilinear,cleanTransition,constants,budget,audit};

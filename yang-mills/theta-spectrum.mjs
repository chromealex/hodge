import { Q, add, neg, sub, mul, div, cmp, pow, max, min, abs, J, moment, tiltedMoment, besselSeries, expUpper, isqrt, sqrtUpper, intAdd, intScale, positiveMul, serialize } from "./two-plaquettes.mjs";

export function sectors(N){if(!Number.isSafeInteger(N)||N<0||N>5)throw Error("cutoff in [0,5]");const out=[];for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++)for(let k=0;k<=N-Math.max(i,j);k++)out.push({i,j,k,a:i+j,b:i+k,c:j+k});return out.sort((a,b)=>a.i+a.j+a.k-b.i-b.j-b.k||a.i-b.i||a.j-b.j||a.k-b.k)}

export function floorScaled(a,D){let n=a[0]*D,d=a[1];return n>=0n?n/d:-((-n+d-1n)/d)}

export function ceilScaled(a,D){return -floorScaled(neg(a),D)}

export function intervalProduct(a,b){const vals=a.flatMap(x=>b.map(y=>mul(x,y)));return [vals.reduce(min),vals.reduce(max)]}

export function momentProvider(beta=null,K=32,bits=64){const cache=new Map(),mc=new Map(),D=1n<<BigInt(bits);const m=(a,h)=>{const key=a+","+h;if(!cache.has(key)){const v=beta===null?[J(a,h),J(a,h)]:tiltedMoment(a,h,beta,K);cache.set(key,v)}return cache.get(key)};return (i,j,k)=>{const key=[i,j,k].join(",");if(!mc.has(key)){let v=moment(i,j,k,m);if(beta!==null)v=[Q(floorScaled(v[0],D),D),Q(ceilScaled(v[1],D),D)];mc.set(key,v)}return mc.get(key)}}

export function polynomialBasis(N){const S=sectors(N),M=momentProvider(),G=S.map((a,i)=>S.slice(0,i+1).map(b=>M(a.i+b.i,a.j+b.j,a.k+b.k)[0])),gram=(i,j)=>i>=j?G[i][j]:G[j][i],out=[];for(let i=0;i<S.length;i++){const v=Array.from({length:i+1},(_,j)=>Q(i===j?1n:0n));for(const b of out){const h=div(b.coeff.reduce((s,[j,c])=>add(s,mul(c,gram(i,j))),Q(0n)),b.norm);if(h[0])for(const [j,c] of b.coeff)v[j]=sub(v[j],mul(h,c))}const coeff=v.flatMap((c,j)=>c[0]?[[j,c]]:[]),norm=coeff.reduce((s,[j,c])=>add(s,mul(c,gram(i,j))),Q(0n));if(norm[0]<=0n)throw Error("nonpositive Gram pivot");out.push({...S[i],coeff,norm})}return out}

export function innerInterval(B,i,j,M){const a=B[i],b=B[j];let s=[Q(0n),Q(0n)];for(const [u,c] of a.coeff)for(const [v,d] of b.coeff){const x=B[u],y=B[v];s=intAdd(s,intScale(M(x.i+y.i,x.j+y.j,x.k+y.k),mul(c,d)))}return s}

export function ratioIntervals(beta,N,K){const x=div(beta,Q(2n)),z=besselSeries(x,0,K);return Array.from({length:N+1},(_,n)=>{if(n===0)return [Q(1n),Q(1n)];const s=besselSeries(x,n,K);return [div(s[0],z[1]),min(Q(1n),div(s[1],z[0]))]})}

export function kineticInterval(r,{a,b,c}){return [0,1].map(i=>mul(r[a][i],mul(pow(r[b][i],3),pow(r[c][i],3))))}

export function tailUpper(r,N){const m=N+1;let upper=Q(0n);for(let i=0;i<=m;i++)for(const [a,b,c] of [[m,i,m-i],[i,m,m-i],[i,m-i,m]])upper=max(upper,kineticInterval(r,{a,b,c})[1]);return upper}

export function sqrtLower(a,bits){const D=1n<<BigInt(bits);return Q(isqrt(a[0]*D*D/a[1]),D)}

export function compression(B,r,beta,K,bits){const D=1n<<BigInt(bits),M=momentProvider(beta,K,bits+40),d=B.map(b=>kineticInterval(r,b)),l=B.map(()=>Array(B.length).fill(0n)),u=l.map(row=>[...row]);for(let i=0;i<B.length;i++)for(let j=0;j<=i;j++){const v=innerInterval(B,i,j,M),den=mul(B[i].norm,B[j].norm),s=[sqrtLower(div(mul(d[i][0],d[j][0]),den),bits+24),sqrtUpper(div(mul(d[i][1],d[j][1]),den),bits+24)],z=intervalProduct(v,s);l[i][j]=l[j][i]=floorScaled(z[0],D);u[i][j]=u[j][i]=ceilScaled(z[1],D)}const mid=l.map((row,i)=>row.map((v,j)=>{const w=v+u[i][j];return w>=0n?w/2n:-((-w+1n)/2n)}));let error=0n;for(let i=0;i<B.length;i++){let row=0n;for(let j=0;j<B.length;j++){const a=mid[i][j]-l[i][j],b=u[i][j]-mid[i][j];row+=a>b?a:b}if(row>error)error=row}return {D,lower:l,upper:u,mid,error}}

export function positiveCount(matrix,t){const n=matrix.length,A=matrix.map((row,i)=>row.map((x,j)=>x-(i===j?t:0n)));let prev=1n,count=0;const swap=(i,j)=>{if(i===j)return;[A[i],A[j]]=[A[j],A[i]];for(let r=0;r<n;r++)[A[r][i],A[r][j]]=[A[r][j],A[r][i]]};for(let k=0;k<n;k++){let i=k;while(i<n&&A[i][i]===0n)i++;if(i===n){let pair=null;for(let p=k;p<n&&!pair;p++)for(let q=p+1;q<n;q++)if(A[p][q]!==0n){pair=[p,q];break}if(!pair)break;swap(k,pair[0]);const j=pair[1];const diag=A[k][k]+2n*A[k][j]+A[j][j];for(let q=k+1;q<n;q++){A[k][q]+=A[j][q];A[q][k]=A[k][q]}A[k][k]=diag}else swap(k,i);const p=A[k][k];if((p>0n)===(prev>0n))count++;for(i=k+1;i<n;i++)for(let j=i;j<n;j++){const v=p*A[i][j]-A[i][k]*A[k][j];if(v%prev!==0n)throw Error("non-exact Bareiss division");A[i][j]=A[j][i]=v/prev}prev=p}return count}

export function eigenBracket(matrix,k){if(!Number.isSafeInteger(k)||k<0||k>=matrix.length)throw Error("invalid eigenvalue index");let R=0n;for(const row of matrix){const s=row.reduce((a,b)=>a+(b<0n?-b:b),0n);if(s>R)R=s}let lo=-R-1n,hi=R+1n;while(hi-lo>1n){const t=lo+(hi-lo)/2n;if(positiveCount(matrix,t)>k)lo=t;else hi=t}return [lo,hi]}

export function certificate(p,q,N=3,K=24,bits=32){const beta=Q(p,q);if(p<=0n||q<=0n||!Number.isSafeInteger(N)||N<1||N>5||!Number.isSafeInteger(K)||K<0||K>128||!Number.isSafeInteger(bits)||bits<16||bits>64)throw Error("invalid certificate inputs");const B=polynomialBasis(N),r=ratioIntervals(beta,N+1,K),C=compression(B,r,beta,K,bits),a=eigenBracket(C.mid,0),b=eigenBracket(C.mid,1),ground=max(Q(C.lower[0][0],C.D),Q(a[0]-C.error,C.D)),lambda1=max(Q(0n),Q(b[1]+C.error,C.D)),tail=tailUpper(r,N),omitted=mul(expUpper(mul(Q(2n),beta),K),tail),fullUpper=add(lambda1,omitted),ratio=div(fullUpper,ground),certified=cmp(ground,Q(0n))>0&&cmp(ratio,Q(1n))<0;return {graph:"isolated open theta graph 1,3,3",beta,N,K,bits,dimension:B.length,sectors:B.map(({a,b,c,norm})=>({a,b,c,norm})),kineticRatioIntervals:r,compression:C,brackets:[a,b],groundLower:ground,retainedExcitedUpper:lambda1,omittedKineticUpper:tail,omittedOperatorUpper:omitted,fullExcitedUpper:fullUpper,ratioUpper:ratio,certified,dimensionlessGapLower:certified?sub(Q(1n),ratio):Q(0n),continuumCertified:false}}

export function verifyCertificate(p,q,c){try{return serialize(c)===serialize(certificate(p,q,c.N,c.K,c.bits))}catch{return false}}

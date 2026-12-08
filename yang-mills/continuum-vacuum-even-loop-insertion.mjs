function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function floor(x){return x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1]}

function dyadic(rate){const k=floor(rate),e=k>0n?k:0n,u=e>4096n?4096n:e;return {exponent:e,materializedExponent:u,upper:Q(1n,2n**u)}}

function lower(beta,ell,m,r,delta2){beta=nn(beta);r=nn(r);delta2=nn(delta2);if(cmp(beta,Q(1n))<0||typeof ell!=="bigint"||ell<3n||ell>4096n||typeof m!=="bigint"||m<ell||m>6n*ell||!r[0]||cmp(r,Q(1n))>0)throw Error("beta>=1, cycle length 3..4096, ell<=m<=6ell, 0<r<=1");const N=ceil(mul(Q(5n*m),beta)),tail=dyadic(sub(Q(N+1n),mul(Q(2n*m),beta))),c=Q(8n,67n**(2n*ell)),check=cmp(add(tail.upper,delta2),div(r,Q(8n)))<=0,lower=check?mul(div(c,add(Q(1n),c)),div(r,Q(4n))):Q(0n);return {beta,ell,m,r,delta2,N,tail,evenInsertionRatioLower:c,positiveEvenCountMassLower:lower,normalizedSquaredAmplitudePresenceLower:check?div(c,mul(Q(4n),add(Q(1n),c))):Q(0n),sufficientSmallErrorCondition:check,actualAmplitudeInsertionCertified:true,actualPhysicalGapCertified:false,continuumCertified:false}}

function plaquette(beta,aE,entropy,u,m=24n){beta=nn(beta);aE=nn(aE);entropy=nn(entropy);u=nn(u);if(cmp(beta,Q(8n))<0||!u[0]||cmp(u,Q(1n,2n))>0||cmp(aE,Q(1n,2n))>0)throw Error("beta>=8, 0<u<=1/2, aE<=1/2");const C=add(mul(Q(12n),entropy),Q(1n)),p=dyadic(sub(sub(mul(mul(Q(7n,64n),beta),u),C),aE)),delta2=min(Q(1n),add(mul(Q(4n),mul(u,u)),p.upper)),v=lower(beta,4n,m,Q(1n,2n),delta2);return {...v,aE,entropy,u,spatialTail:p,entropyInputVerified:false,spatialBandAssumptions:"Stage61 beta>=8 and spatial periods divisible by four"}}

function insertionRatio(beta,degrees,k){beta=nn(beta);if(!Array.isArray(degrees)||degrees.length<3||degrees.some(d=>typeof d!=="bigint"||d<0n||d%2n)||typeof k!=="bigint"||k<0n)throw Error("even degrees and count");const l=BigInt(degrees.length),den=degrees.reduce((a,d)=>a*(4n+d+2n*k),1n);return div(Q(4n*beta[0]**l,beta[1]**l),Q((k+1n)*den))}

function exactAudit(){const b=Q(3n),d=[0n,2n,6n,4n],r0=insertionRatio(b,d,0n),r1=insertionRatio(b,d,1n),r2=mul(r0,r1),den=d.reduce((a,x)=>a*(4n+x)*(6n+x),1n);return {r2,verified:cmp(r2,Q(8n*3n**8n,den))===0}}

function amplitudeAudit(){
 // Four-edge cycle with no residual strands. At each vertex pair its four labelled ends
 // in every possible way; the two incident edges each carry two strands.
 // Count actual components, keep only the two once-around circuits.
 const pairings=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
 let accepted=0,all=0,direct=Q(0n);
 const s=[Q(-1n,2n),Q(3n,4n)],f=[Q(2n),Q(-3n)],b=[Q(1n,3n),Q(2n,3n)],res=[Q(-1n),Q(1n)];
 const amplitude=k=>s.reduce((sum,z,i)=>{let p=Q(1n);for(let t=0;t<k;t++)p=mul(p,z);return add(sum,mul(mul(mul(b[i],res[i]),f[i]),p))},Q(0n));
 // beta=2, n_e=2 on four edges: product beta^2/2!=16.
 // degree=4 at each vertex: denominator 4*6, two loops: factor 4^2.
 for(let code=0;code<81;code++){let n=code;const adj=Array.from({length:16},()=>[]);const connect=(i,j)=>{adj[i].push(j);adj[j].push(i)};
 for(let v=0;v<4;v++)for(let r=0;r<2;r++)connect(4*v+2+r,4*((v+1)%4)+r);
 for(let v=0;v<4;v++){for(const [i,j] of pairings[n%3])connect(4*v+i,4*v+j);n=Math.floor(n/3);}
 const seen=new Set(),sizes=[];for(let i=0;i<16;i++)if(!seen.has(i)){let stack=[i],size=0;seen.add(i);while(stack.length){const j=stack.pop();size++;for(const k of adj[j])if(!seen.has(k)){seen.add(k);stack.push(k)}}sizes.push(size)}
 all++;if(sizes.length===2&&sizes.every(v=>v===8)&&Array.from({length:4},(_,v)=>pairings[Math.floor(code/3**v)%3]).every(p=>p.every(([i,j])=>i<2&&j>=2))){accepted++;direct=add(direct,mul(Q(16n*16n,24n**4n),mul(amplitude(2),amplitude(2))))}
 }
 const analytic=mul(Q(8n*2n**8n,24n**4n),mul(amplitude(2),amplitude(2)));
 return {all,accepted,direct,analytic,verified:all===81&&accepted===8&&cmp(direct,analytic)===0&&cmp(amplitude(0),amplitude(2))!==0};
}

function inequalityAudit(){let checked=0;for(let i=0n;i<=8n;i++)for(let j=0n;j<=8n;j++)for(let k=0n;k<=8n;k++){const a=Q(i,8n),b=Q(j,8n),d=Q(k,8n),lhs=mul(add(add(a,b),d),add(add(a,b),d)),rhs=mul(Q(3n),add(add(mul(a,a),mul(b,b)),mul(d,d)));if(cmp(lhs,rhs)>0)throw Error("CS");checked++}return checked}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("exact double insertion ratio",()=>exactAudit().verified);T("signed amplitude model",()=>amplitudeAudit().verified);T("Cauchy-Schwarz diagnostic",()=>inequalityAudit()===729);for(const b of [Q(1n),Q(10n),Q(1000n)])T("uniform ratio budget "+b[0],()=>{const v=lower(b,4n,24n,Q(1n,2n),Q(0n)),d=2n*v.N;return cmp(add(Q(6n),Q(d,4n)),mul(Q(67n),b))<=0});T("weak coupling actual band certificate",()=>plaquette(Q(100000000n),Q(1n,1000000000n),Q(6n),Q(1n,1000n)).sufficientSmallErrorCondition);T("uncontrolled error no certificate",()=>lower(Q(10n),4n,24n,Q(1n,2n),Q(1n)).positiveEvenCountMassLower[0]===0n);T("probability lower independent of beta",()=>cmp(lower(Q(100n),4n,24n,Q(1n,2n),Q(0n)).normalizedSquaredAmplitudePresenceLower,lower(Q(1000n),4n,24n,Q(1n,2n),Q(0n)).normalizedSquaredAmplitudePresenceLower)===0);T("scope flags",()=>{const v=lower(Q(10n),4n,24n,Q(1n,2n),Q(0n));return v.actualAmplitudeInsertionCertified&&!v.actualPhysicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>lower(Q(0n),4n,24n,Q(1n),Q(0n)),()=>lower(Q(1n),4n,25n,Q(1n),Q(0n)),()=>plaquette(Q(7n),Q(0n),Q(0n),Q(1n,10n)),()=>insertionRatio(Q(1n),[1n,2n,0n],0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualPhysicalGapCertified:false}}

export {lower,plaquette,insertionRatio,audit};

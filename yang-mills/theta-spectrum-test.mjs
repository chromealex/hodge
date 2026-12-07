import { Q, add, neg, sub, mul, div, cmp, pow, max, min, abs, J, moment, tiltedMoment, besselSeries, expUpper, isqrt, sqrtUpper, intAdd, intScale, positiveMul, serialize } from "./two-plaquettes.mjs";
import { sectors, floorScaled, ceilScaled, intervalProduct, momentProvider, polynomialBasis, innerInterval, ratioIntervals, kineticInterval, tailUpper, sqrtLower, compression, positiveCount, eigenBracket, certificate, verifyCertificate } from "./theta-spectrum.mjs";

function runTests(){let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000n/a[1])/1e9;
t("sector count via independent triangle enumeration",()=>[0,1,2,3,4,5].every(N=>{let count=0;for(let a=0;a<=N;a++)for(let b=0;b<=N;b++)for(let c=0;c<=N;c++)if(a>=Math.abs(b-c)&&a<=b+c&&(a+b+c)%2===0)count++;return sectors(N).length===count}));
t("basis orthogonal with exact positive norms",()=>{const B=polynomialBasis(3),M=momentProvider();return B.every((a,i)=>B.slice(0,i+1).every((b,j)=>eq(innerInterval(B,i,j,M)[0],i===j?a.norm:Q(0n))))});
t("Stage 06 D recovered",()=>{const B=polynomialBasis(2),d=B.find(x=>x.a===2&&x.b===1&&x.c===1);return eq(d.norm,Q(3n,64n))&&d.coeff.length===2&&d.coeff.some(([j,c])=>B[j].k===1&&eq(c,Q(-1n,4n)))});
t("exact moments dyadic rounding contains zero-beta Haar",()=>{const M=momentProvider(Q(0n),8,16),z=M(2,2,2),x=momentProvider()(2,2,2)[0];return cmp(z[0],x)<=0&&cmp(z[1],x)>=0});
t("signed interval and outward rounding",()=>{const p=intervalProduct([Q(-2n),Q(1n)],[Q(2n),Q(3n)]);return eq(p[0],Q(-6n))&&eq(p[1],Q(3n))&&floorScaled(Q(-1n,3n),8n)===-3n&&ceilScaled(Q(-1n,3n),8n)===-2n});
t("inertia exact diagonal and zero pivots",()=>positiveCount([[2n,0n],[0n,-1n]],0n)===1&&positiveCount([[0n,1n],[1n,0n]],0n)===1&&positiveCount([[0n,0n,0n],[0n,0n,1n],[0n,1n,0n]],0n)===1);
t("inertia shifted and singular",()=>{const M=[[2n,1n,0n],[1n,2n,0n],[0n,0n,1n]];return positiveCount(M,0n)===3&&positiveCount(M,1n)===1&&positiveCount(M,3n)===0&&eigenBracket(M,1).join(",")==="0,1"});
t("inertia congruence stress",()=>{let seed=123;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%7)-3n};for(let iter=0;iter<20;iter++){const n=5,M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:i<j?rand():0n)),d=[-2n,0n,1n,-1n,3n],A=M.map(r=>M.map(s=>r.reduce((v,a,k)=>v+a*d[k]*s[k],0n)));if(positiveCount(A,0n)!==2)return false}return true});
t("tail covers enumerated omitted labels",()=>{const r=ratioIntervals(Q(3n),9,24),N=2,tail=tailUpper(r,N);for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)for(let c=0;c<=9;c++)if(Math.max(a,b,c)>N&&a>=Math.abs(b-c)&&a<=b+c&&(a+b+c)%2===0&&cmp(kineticInterval(r,{a,b,c})[1],tail)>0)return false;return true});
t("tail decreases with cutoff",()=>{const r=ratioIntervals(Q(3n),5,24);return cmp(tailUpper(r,3),tailUpper(r,2))<0});
t("full interacting block beta=3",()=>{const c=certificate(3n,1n,2,24,28);return c.certified&&num(c.ratioUpper)<1&&verifyCertificate(3n,1n,c)});
t("compression intervals and error replay",()=>{const c=certificate(1n,1n,1,16,24),C=c.compression;return C.lower.every((row,i)=>row.every((a,j)=>a<=C.mid[i][j]&&C.mid[i][j]<=C.upper[i][j]&&a===C.lower[j][i]))&&C.mid.every((row,i)=>row.reduce((s,x,j)=>{const a=x-C.lower[i][j],b=C.upper[i][j]-x;return s+(a>b?a:b)},0n)<=C.error)});
t("forged continuum rejected",()=>{const c=certificate(1n,1n,1,16,24);c.continuumCertified=true;return !verifyCertificate(1n,1n,c)});
t("invalid inputs",()=>[()=>certificate(0n,1n),()=>certificate(1n,1n,6),()=>certificate(100n,1n,1,0),()=>sectors(-1)].every(f=>{try{f();return false}catch{return true}}));
return {status:"PASS",passed}}
console.log(JSON.stringify(runTests(),null,2));

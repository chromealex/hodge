import { gcd, Q, add, neg, sub, mul, div, cmp, pow, max, min, abs, fact, choose, J, intAdd, intScale, positiveMul, expTail, expUpper, tiltedMoment, moment, basis, product, intervalMatrix, rawMatrix, besselSeries, ratios, isqrt, sqrtUpper, spectralCertificate, serialize, verify } from "./two-plaquettes.mjs";

function runTests(){let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000000n/a[1])/1e12;
t("Haar even moments",()=>eq(J(0),Q(1n))&&eq(J(2),Q(1n,4n))&&eq(J(4),Q(1n,8n))&&eq(J(6),Q(5n,64n))&&eq(J(3),Q(0n)));
t("mixed moments",()=>eq(J(0,1),Q(3n,4n))&&eq(J(2,1),Q(1n,8n))&&eq(J(0,2),Q(5n,8n)));
t("five-state Gram diagonal",()=>{const G=rawMatrix("identity"),n=[Q(1n),Q(1n,4n),Q(1n,4n),Q(1n,4n),Q(3n,64n)];return G.every((r,i)=>r.every((a,j)=>eq(a,i===j?n[i]:Q(0n))))});
t("shared link decomposition",()=>eq(rawMatrix("AB")[0][3],Q(1n,16n))&&eq(rawMatrix("AB")[0][4],Q(3n,64n)));
t("Wilson multiplication exact",()=>{const A=rawMatrix("A"),B=rawMatrix("B");return eq(A[0][1],Q(1n,4n))&&eq(B[0][2],Q(1n,4n))&&eq(A[2][3],Q(1n,16n))&&eq(A[2][4],Q(3n,64n))});
t("matrices symmetric and V additive",()=>{const A=rawMatrix("A"),B=rawMatrix("B"),V=rawMatrix("V");return V.every((r,i)=>r.every((a,j)=>eq(a,V[j][i])&&eq(a,add(A[i][j],B[i][j]))))});
t("Taylor intervals shrink",()=>{const x=Q(1n),a=tiltedMoment(2,1,x,4),b=tiltedMoment(2,1,x,12);return cmp(a[0],b[0])<=0&&cmp(b[1],a[1])<=0});
t("exp(0) exact Gram",()=>{const M=intervalMatrix(basis()[0],Q(0n),8),G=rawMatrix("identity");return M.every((r,i)=>r.every((a,j)=>eq(a[0],G[i][j])&&eq(a[1],G[i][j])))});
t("tilted symmetry and AB factorization",()=>{const M=intervalMatrix(basis()[0],Q(1n),16);return M.every((r,i)=>r.every((a,j)=>serialize(a)===serialize(M[j][i])))&&serialize(M[0][1])===serialize(M[0][2])});
t("rational Bessel references",()=>{const [a,b]=ratios(Q(1n),24);return Math.abs(num(a[0])-.240193723870)<2e-12&&Math.abs(num(b[0])-.039225848078)<2e-5});
t("sqrt bounds",()=>eq(sqrtUpper(Q(9n,16n)),Q(3n,4n))&&cmp(pow(sqrtUpper(Q(2n),16),2),Q(2n))>=0);
t("certified beta=1 full block",()=>{const c=spectralCertificate(1n,1n,24);return c.certified&&verify(1n,1n,c)&&num(c.ratioUpper)<.1});
t("certified beyond strong coupling",()=>spectralCertificate(2n,1n,32).certified);
t("omitted bound enumerated sectors",()=>{const c=spectralCertificate(1n,1n,16),[r,s]=c.kineticRatioIntervals.map(x=>x[1]),excluded=new Set(["0,0,0","1,1,0","1,0,1","0,1,1","2,1,1"]);for(let a=0;a<=5;a++)for(let b=0;b<=5;b++)for(let d=0;d<=5;d++){if(a<Math.abs(b-d)||a>b+d||(a+b+d)%2||excluded.has([a,b,d].join(",")))continue;const upper=n=>n===0?Q(1n):n===1?r:s;if(cmp(mul(upper(a),mul(pow(upper(b),3),pow(upper(d),3))),c.omittedKineticUpper)>0)return false}return true});
t("reject forged claim",()=>{const c=spectralCertificate(1n,1n,12);c.continuumCertified=true;return !verify(1n,1n,c)});
t("failed certificate honest",()=>{const c=spectralCertificate(10n,1n,64);return !c.certified&&eq(c.dimensionlessGapLower,Q(0n))});
t("invalid inputs",()=>[()=>spectralCertificate(0n,1n),()=>spectralCertificate(10n,1n,0),()=>rawMatrix("invalid")].every(f=>{try{f();return false}catch{return true}}));
return {status:"PASS",passed}}
console.log(JSON.stringify(runTests(),null,2));

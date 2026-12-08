function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

function sqrtUpper(v,bits=40n){v=unit(v);if(typeof bits!=="bigint"||bits<1n||bits>128n)throw Error("precision 1..128");if(!v[0])return Q(0n);let lo=0n,hi=1n<<bits;const D=hi;while(hi-lo>1n){const m=(lo+hi)/2n;if(m*m*v[1]>=v[0]*D*D)hi=m;else lo=m}return min(Q(hi,D),div(add(Q(1n),v),Q(2n)))}

function budget(v,a,d,z,bits=40n){v=unit(v);a=nn(a);d=unit(d);z=nn(z);if(!a[0]||!z[0]||cmp(d,Q(1n))>=0)throw Error("a,z>0; d<1");const one=Q(1n),sigma=sqrtUpper(v,bits),eta=sub(one,sigma),shiftLoss=div(v,add(eta,z)),rel=min(one,div(shiftLoss,z)),margin=sub(one,rel),valid=cmp(d,eta)<0,err=valid?div(v,sub(eta,d)):null,upper=valid?min(one,add(d,err)):null;
return {v,a,d,z,sigma,eta,shiftMemoryNormUpper:shiftLoss,shiftRelativeLossUpper:rel,shiftRelativeLower:margin,deficitErrorUpper:err,physicalDeficitErrorUpper:valid?div(err,a):null,physicalEnergyErrorUpper:valid&&cmp(upper,one)<0?div(err,mul(a,sub(one,upper))):null,compressionLevelUpper:upper,lowDeficitWindowCertified:valid,fullPhysicalGapCertified:false,scope:"full physical removal of innovation J only; all orthogonal internal modes retained"}}

function bufferBound(beta,m,k){beta=nn(beta);if(typeof m!=="bigint"||typeof k!=="bigint"||m<1n||k<1n)throw Error("positive buffer and count");const o=Q(1n),zero=Q(0n);const x=div(Q(m),add(mul(Q(4n),beta),Q(2n))),bits=x[0]/x[1],cap=bits>4096n?4096n:bits;if(!beta[0])return {beta,m,k,bits,cap,q:zero,S:zero,T:zero,v:zero,smallnessCertified:true};const q=Q(1n,1n<<cap),S=mul(Q(32n*k),q),T=mul(Q(32n*k),pow(q,2n)),ok=cap>=1n&&cmp(S,Q(1n,2n))<=0&&cmp(T,Q(1n,2n))<=0;return {beta,m,k,bits,cap,q,S,T,v:ok?min(o,div(T,mul(sub(o,S),sub(o,T)))):o,smallnessCertified:ok}}

function obstruction(t){t=unit(t);if(!t[0]||cmp(t,Q(1n,4n))>0)throw Error("0<t<=1/4");const o=Q(1n),A=div(mul(pow(t,2n),add(o,t)),sub(o,t)),R=t,D=t,F=sub(o,t),v=mul(Q(2n),pow(t,2n)),M=div(pow(D,2n),F),z=t,shiftM=div(pow(D,2n),add(F,z));return {t,A,R,D,F,v,M,relativeUnshifted:div(M,A),z,relativeShifted:div(shiftM,add(A,z)),positivePDet:sub(mul(sub(o,A),R),pow(D,2n)),positiveLDet:sub(mul(A,F),pow(D,2n))}}

function finiteAudit(){// Exact three-dimensional centered positive contraction: retained u, internal o, eliminated j.
 const o=Q(1n),z=Q(1n,8n),d=Q(1n,8n),v=Q(3n,256n),A11=Q(1n,4n),A22=Q(1n,2n),A12=Q(1n,16n),D1=Q(1n,16n),D2=Q(1n,16n),R=Q(1n,16n),F=sub(o,R);
 const bd=budget(v,Q(1n,100n),d,z),W11=add(A11,z),W22=add(A22,z),W12=A12;
 const fz=add(F,z),S11=sub(W11,div(pow(D1,2n),fz)),S22=sub(W22,div(pow(D2,2n),fz)),S12=sub(W12,div(mul(D1,D2),fz));
 const retainedCompressed=sub(W11,div(pow(W12,2n),W22)),retainedFull=sub(S11,div(pow(S12,2n),S22));
 const det=(a,b,c)=>sub(mul(a,c),pow(b,2n)),psd=(a,b,c)=>a[0]>=0n&&c[0]>=0n&&det(a,b,c)[0]>=0n;
 const P11=sub(o,A11),P22=sub(o,A22),P12=sub(Q(0n),A12);
 return {v,columnNormSquared:add(add(pow(D1,2n),pow(D2,2n)),pow(R,2n)),positiveP:psd(sub(P11,div(pow(D1,2n),R)),sub(P12,div(mul(D1,D2),R)),sub(P22,div(pow(D2,2n),R))),positiveL:psd(sub(A11,div(pow(D1,2n),F)),sub(A12,div(mul(D1,D2),F)),sub(A22,div(pow(D2,2n),F))),shiftRelativePSD:psd(sub(S11,mul(bd.shiftRelativeLower,W11)),sub(S12,mul(bd.shiftRelativeLower,W12)),sub(S22,mul(bd.shiftRelativeLower,W22))),fullSchurRetained:retainedFull,compressedSchurRetained:retainedCompressed,nestedComparison:cmp(retainedFull,retainedCompressed)<=0&&cmp(retainedFull,mul(bd.shiftRelativeLower,retainedCompressed))>=0}
}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),zero=Q(0n),v=Q(1n,16n),a=Q(1n,100n),d=Q(1n,4n),z=Q(1n,2n);T("zero coupling block",()=>{const b=budget(zero,a,d,z);return eq(b.shiftRelativeLower,o)&&eq(b.deficitErrorUpper,zero)});T("exact root",()=>eq(sqrtUpper(v),Q(1n,4n)));T("outward root",()=>cmp(pow(sqrtUpper(Q(2n,7n)),2n),Q(2n,7n))>=0);T("fiber floor",()=>eq(budget(v,a,d,z).eta,Q(3n,4n)));T("shift memory",()=>eq(budget(v,a,d,z).shiftMemoryNormUpper,Q(1n,20n)));T("relative shifted",()=>eq(budget(v,a,d,z).shiftRelativeLower,Q(9n,10n)));T("low-level error",()=>eq(budget(v,a,d,z).deficitErrorUpper,Q(1n,8n)));T("physical units",()=>eq(budget(v,a,d,z).physicalDeficitErrorUpper,Q(25n,2n)));T("physical log error",()=>eq(budget(v,a,d,z).physicalEnergyErrorUpper,Q(20n)));T("window guard",()=>budget(v,a,Q(3n,4n),z).deficitErrorUpper===null);T("log singularity guard",()=>budget(v,a,Q(7n,10n),z).physicalEnergyErrorUpper===null);T("trivial v",()=>!budget(o,a,d,z).lowDeficitWindowCertified&&eq(budget(o,a,d,z).shiftRelativeLower,zero));T("small shift guard",()=>eq(budget(v,a,d,Q(1n,10000n)).shiftRelativeLower,zero));T("larger shift improves",()=>cmp(budget(v,a,d,o).shiftRelativeLower,budget(v,a,d,z).shiftRelativeLower)>0);T("zero beta",()=>eq(bufferBound(zero,1n,10n**20n).v,zero));T("buffer short",()=>!bufferBound(Q(100n),1n,1n).smallnessCertified);T("buffer long",()=>{const b=bufferBound(Q(100n),10000n,100n);return b.smallnessCertified&&cmp(b.v,Q(1n,1000000000n))<0});T("large count safe",()=>!bufferBound(Q(100n),10000n,10n**20n).smallnessCertified);T("buffer cap",()=>bufferBound(Q(100n),10n**20n,1n).cap===4096n);T("unshifted obstruction",()=>{const b=obstruction(Q(1n,100n));return b.positivePDet[0]>0n&&b.positiveLDet[0]>0n&&cmp(b.relativeUnshifted,Q(99n,100n))>0&&cmp(b.relativeShifted,Q(1n,100n))<0});T("nested exact matrix",()=>{const b=finiteAudit();return eq(b.v,b.columnNormSquared)&&b.positiveP&&b.positiveL&&b.shiftRelativePSD&&b.nestedComparison});T("scope flags",()=>!budget(v,a,d,z).fullPhysicalGapCertified);T("invalid",()=>[()=>budget(Q(2n),a,d,z),()=>budget(v,zero,d,z),()=>budget(v,a,o,z),()=>budget(v,a,d,zero),()=>sqrtUpper(v,0n),()=>bufferBound(zero,0n,1n),()=>obstruction(zero)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {sqrtUpper,budget,bufferBound,obstruction,finiteAudit,audit};

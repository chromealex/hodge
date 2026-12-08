import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function pos(x){x=rat(x);if(x[0]<=0n)throw Error("positive required");return x}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer budget");return n}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function sum(x){return x.reduce(add,Q(0n))}

export function plan(k,j){count(k);count(j);const h=(k+1n)/2n,m=(k+j+5n)/4n,n=h<=4096n?m*(1n<<h):null;return {fiberCoefficientExponent:k,relativeErrorExponent:j,sqrtMarginExponent:h,degreeFactor:m,degree:n,degreeExpression:m+" * 2^"+h,relativeErrorUpper:j<=4096n?Q(1n,1n<<j):null,requiredCompressedMomentOrder:n===null?null:2n*n+1n,scope:"given L>=2^-k Q; relative error in exact Schur energy, not in unshifted vacuum energy"}}

export function wilsonPlan(beta,m,j,K=24){beta=pos(beta);count(m);const l2=logBounds(Q(2n),K)[0],k=ceilQ(div(mul(Q(2n*m),beta),l2))+1n;return {beta,m,K,...plan(k,j),actualStage34Fiber:true,fullYangMillsGapCertified:false,scope:"actual finite Wilson transfer, specified removed raw links; no evaluation of its compressed moments or retained gap"}}

export function inherit(g,alpha,a,c){g=nn(g);alpha=nn(alpha);a=pos(a);c=pos(c);const effective=div(g,add(Q(1n),alpha)),full=div(effective,add(Q(1n),div(effective,c)));return {g,alpha,a,c,exactSchurLower:effective,fullDeficitLower:full,physicalLower:div(full,a),conditionalOnComputedApproximateFormLower:true,fullYangMillsGapCertified:false}}

export function polyAdd(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]??Q(0n),b[i]??Q(0n)))}

export function polyScale(a,s){return a.map(v=>mul(v,s))}

export function polyMul(a,b){const out=Array(a.length+b.length-1).fill(Q(0n));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]=add(out[i+j],mul(a[i],b[j]));return out}

export function polynomial(eta,n){eta=pos(eta);if(cmp(eta,Q(1n))>=0||!Number.isSafeInteger(n)||n<1||n>64)throw Error("eta<1 and degree 1..64");const x=[div(add(Q(1n),eta),sub(Q(1n),eta)),div(Q(-2n),sub(Q(1n),eta))];let a=[Q(1n)],b=x;for(let i=1;i<n;i++){const c=polyAdd(polyScale(polyMul(x,b),Q(2n)),polyScale(a,Q(-1n)));a=b;b=c}const D=b[0],r=polyScale(b,div(Q(1n),D)),p=r.slice(1).map(neg);return {eta,n,residual:r,inverse:p,uniformResidualUpper:div(Q(1n),D)}}

export function zeros(n,m=n){return Array.from({length:n},()=>Array(m).fill(Q(0n)))}

export function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1n:0n)))}

export function tr(A){return A[0].map((_,j)=>A.map(r=>r[j]))}

export function plus(A,B){return A.map((r,i)=>r.map((v,j)=>add(v,B[i][j])))}

export function minus(A,B){return A.map((r,i)=>r.map((v,j)=>sub(v,B[i][j])))}

export function scale(A,s){return A.map(r=>r.map(x=>mul(x,s)))}

export function mm(A,B){const C=tr(B);return A.map(r=>C.map(c=>sum(r.map((v,i)=>mul(v,c[i])))))}

export function eqM(A,B){return A.length===B.length&&A.every((r,i)=>r.length===B[i].length&&r.every((x,j)=>cmp(x,B[i][j])===0))}

export function psd(A){const W=A.map(r=>r.slice());for(let i=0;i<W.length;i++){if(W[i][i][0]<0n)return false;if(!W[i][i][0]){if(W[i].some((x,j)=>j>i&&x[0]))return false;continue}for(let j=i+1;j<W.length;j++)for(let k=i+1;k<W.length;k++)W[j][k]=sub(W[j][k],div(mul(W[j][i],W[i][k]),W[i][i]));}return true}

export function inv(A){const n=A.length,W=A.map((r,i)=>[...r,...eye(n)[i]]);for(let i=0;i<n;i++){let k=i;while(k<n&&!W[k][i][0])k++;if(k===n)throw Error("singular");[W[i],W[k]]=[W[k],W[i]];W[i]=W[i].map(x=>div(x,W[i][i]));for(let j=0;j<n;j++)if(j!==i){const c=W[j][i];W[j]=W[j].map((x,l)=>sub(x,mul(c,W[i][l])))}}return W.map(r=>r.slice(n))}

export function peval(p,F){let out=zeros(F.length);for(let i=p.length-1;i>=0;i--)out=plus(mm(out,F),scale(eye(F.length),p[i]));return out}

export function block(A,i,j,n,m){return A.slice(i,i+n).map(r=>r.slice(j,j+m))}

export function audit(n=4){
 const L=[[0,0,0,0],[0,6,1,1],[0,1,5,1],[0,1,1,4]].map(r=>r.map(x=>Q(BigInt(x),16n))),P=minus(eye(4),L),c=Q(1n,8n),eta=c,A=block(L,0,0,2,2),B=block(L,2,0,2,2),F=block(L,2,2,2,2),I=eye(2),R=minus(I,F),S=minus(A,mm(tr(B),mm(inv(F),B))),p=polynomial(eta,n),pF=peval(p.inverse,F),T=mm(pF,B),M=mm(tr(B),mm(inv(F),B)),Sn=plus(minus(A,scale(mm(tr(B),T),Q(2n))),mm(tr(T),mm(F,T))),d2=pow(p.uniformResidualUpper,2),alpha=div(d2,c),C=[],K=[];let W=eye(4);
 for(let j=0;j<=2*n+1;j++){C.push(block(W,0,0,2,2));W=mm(W,P)}
 let Rj=I;for(let j=0;j<=2*n-1;j++){let v=minus(C[j+2],mm(C[1],C[j+1]));for(let k=0;k<j;k++)v=minus(v,mm(K[k],C[j-k]));K.push(v);if(!eqM(v,mm(tr(B),mm(Rj,B))))throw Error("memory recurrence");Rj=mm(Rj,R)}
 const v=mm(inv(F),B),err=minus(T,v),identity=mm(tr(err),mm(F,err));
 if(!psd(L)||!psd(P)||!psd(minus(L,[[0,0,0,0],[0,0,0,0],[0,0,2,0],[0,0,0,2]].map(r=>r.map(x=>Q(BigInt(x),16n)))))||!psd(minus(F,scale(I,eta)))||!psd(minus(scale(S,div(Q(1n),c)),M))||!eqM(minus(Sn,S),identity)||!psd(minus(Sn,S))||!psd(minus(scale(S,add(Q(1n),alpha)),Sn))||Sn[0].some(x=>x[0]))throw Error("Schur approximation audit");
 // Re-express p(F) as p(I-R); variational correction is q(F)=2p-Fp^2.
 const corr=polyAdd(polyScale(p.inverse,Q(2n)),polyScale(polyMul([Q(0n),Q(1n)],polyMul(p.inverse,p.inverse)),Q(-1n)));let coeff=[Q(0n)];for(let j=corr.length-1;j>=0;j--)coeff=polyAdd(polyMul(coeff,[Q(1n),Q(-1n)]),[corr[j]]);
 let mem=zeros(2);for(let j=0;j<coeff.length;j++){if(coeff[j][0])mem=plus(mem,scale(K[j],coeff[j]))}
 if(!eqM(Sn,minus(A,mem)))throw Error("retained moment reconstruction");
 return {degree:n,S,Sn,alpha,retainedMoments:C.length,memoryTerms:K.length,verified:true,scope:"exact rational positive contraction toy with a vacuum; not a Wilson spectrum calculation"}
}

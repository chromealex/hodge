import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval required");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("invalid positive count");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function inverseSum(cs){if(!Array.isArray(cs)||cs.length>4096)throw Error("coefficient list budget");return sum(cs.map(x=>div(Q(1n),pos(x))))}

export function tower(cs,g,a,E){
 const C=inverseSum(cs);cs=cs.map(pos);g=pos(g);a=pos(a);E=nn(E);const lower=div(g,add(Q(1n),mul(g,C))),residual=min(Q(1n),mul(C,mul(a,E)));
 return {coefficients:cs,coarseDeficitLower:g,a,E,inverseEnergyBudget:C,fullDeficitLower:lower,physicalGapLower:div(lower,a),bandResidualSquaredUpper:residual,relativeGapFactor:div(Q(1n),add(Q(1n),mul(g,C))),conditionalOnActualSuccessiveForms:true,fullYangMillsGapCertified:false,scope:"nested exact variational Schur reductions of I-P; positive coefficients must be justified on each preceding exact form"};
}

export function verifyTower(cs,g,a,E,c){try{return serialize(c)===serialize(tower(cs,g,a,E))}catch{return false}}

export function levelBound(cs,g){g=nn(g);const C=inverseSum(cs);return {inverseEnergyBudget:C,effectiveLevel:g,fullLevelLower:div(g,add(Q(1n),mul(g,C))),scope:"min-max levels counted with multiplicity; both include the vacuum"}}

export function angleBudget(cA,cB,rho,bits=64){
 cA=pos(cA);cB=pos(cB);rho=unit(rho);if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("precision 8..128");
 if(cmp(rho,Q(1n))===0)return {cA,cB,rho,bits,certified:false,reason:"no positive angle margin"};
 const a=div(Q(1n),cA),b=div(Q(1n),cB),simple=div(add(a,b),sub(Q(1n),rho)),optimized=div(add(add(a,b),mul(mul(Q(2n),rho),sqrtUpper(mul(a,b),bits))),sub(Q(1n),pow(rho,2))),C=min(simple,optimized);
 return {cA,cB,rho,bits,certified:true,combinedCoefficientLower:div(Q(1n),C),combinedInverseUpper:C,simpleInverseUpper:simple,optimizedInverseUpper:optimized,conditionalOnActualAngle:true,scope:"two disjoint removed groups; relative projection bounds on SAME input f; conditional maximal correlation given common retained data"};
}

export function windowAngle(beta,n,mixedFaces){
 beta=pos(beta);count(n);if(typeof mixedFaces!=="bigint"||mixedFaces<0n)throw Error("nonnegative mixed faces per component");
 const t=mul(Q(2n*n*mixedFaces),beta),k=ceilQ(mul(Q(4n),t)),p=k<=4096n?Q(1n,1n<<k):null;
 return {beta,n,mixedFaces,tanhArgument:t,angleMarginDyadicExponent:k,angleUpper:p===null?null:sub(Q(1n),p),marginLower:p,independentComponents:mixedFaces===0n,actualFixedEndpointPathAngle:true,fullYangMillsGapCertified:false,scope:"both spatial groups on 2n interior slices; retain ALL endpoint spatial links and all temporal links; max mixed plaquettes per original union component"};
}

export function twoColor(beta,n,mixedFaces,a,E){
 beta=pos(beta);a=pos(a);E=nn(E);const w=windowAngle(beta,n,mixedFaces),k=ceilQ(mul(Q(4n),beta));
 const exponent=k+w.angleMarginDyadicExponent,coef=exponent<=4096n?Q(1n,1n<<(exponent+1n)):null;
 return {angle:w,singleGroupMarginDyadicExponent:k,unionEnergyCoefficientLower:coef,unionCoefficientSymbolicExponent:exponent+1n,residualSquaredUpper:!E[0]?Q(0n):coef===null?Q(1n):min(Q(1n),div(mul(a,E),coef)),actualFixedEndpointResidualBound:true,fullYangMillsGapCertified:false,scope:"one fixed finite window; both groups plaquette-independent separately; endpoint spatial data retained; does not eliminate boundary data"};
}

export function singleFiber(beta,m,a,g,E,K=24){
 beta=pos(beta);count(m);a=pos(a);g=pos(g);E=nn(E);const l2=logBounds(Q(2n),K)[0],k=ceilQ(div(mul(Q(2n*m),beta),l2))+1n,base={beta,m,a,g,E,K,coefficientDyadicExponent:k,actualStage34Fiber:true,conditionalOnActualSchurGap:true,fullYangMillsGapCertified:false};
 return k>4096n?{...base,coefficientLower:null,budget:null}:{...base,coefficientLower:Q(1n,1n<<k),budget:tower([Q(1n,1n<<k)],g,a,E)};
}

export function matrix(shape){return shape.map(r=>r.map(x=>Q(BigInt(x),16n)))}

export function psd(A){
 const n=A.length,W=A.map(r=>r.slice());for(let i=0;i<n;i++){if(W[i][i][0]<0n)return false;if(!W[i][i][0]){if(W[i].some((x,j)=>j>i&&x[0]))return false;continue}for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)W[j][k]=sub(W[j][k],div(mul(W[j][i],W[i][k]),W[i][i]));}return true
}

export function subDiag(A,d,from=0){return A.map((r,i)=>r.map((x,j)=>i===j&&i>=from?sub(x,d):x))}

export function schurLast(A){
 const n=A.length-1,d=A[n][n];if(n<1||d[0]<=0n)throw Error("positive last fiber required");
 return A.slice(0,n).map((r,i)=>r.slice(0,n).map((x,j)=>sub(x,div(mul(A[i][n],A[n][j]),d))));
}

export function schurAudit(){
 const L=matrix([[6,1,1],[1,5,1],[1,1,4]]),I=matrix([[16,0,0],[0,16,0],[0,0,16]]),c=Q(1n,8n),S1=schurLast(L),S2=schurLast(S1),g=S2[0][0],budget=tower([c,c],g,Q(1n),Q(1n,16n));
 const det=sub(mul(L[1][1],L[2][2]),pow(L[1][2],2)),b=L[0].slice(1),direct=sub(L[0][0],div(add(sub(mul(pow(b[0],2),L[2][2]),mul(Q(2n),mul(mul(b[0],b[1]),L[1][2]))),mul(pow(b[1],2),L[1][1])),det));
 if(!psd(L)||!psd(I.map((r,i)=>r.map((x,j)=>sub(x,L[i][j]))))||!psd(subDiag(L,c,2))||!psd(subDiag(S1,c,1))||cmp(g,direct)||!psd(subDiag(L,budget.fullDeficitLower)))throw Error("Schur tower audit");
 return {L,S1,S2,direct,g,budget,verified:true,scope:"exact rational centered positive contraction toy, not Wilson spectrum"};
}

export function binaryAngleAudit(r){
 r=unit(r);if(cmp(r,Q(1n))===0)throw Error("strict positive binary law");
 const individual=div(sub(Q(1n),r),Q(2n)),joint=Q(1n),c=angleBudget(div(Q(1n),individual),div(Q(1n),individual),r),ratio=div(mul(Q(2n),individual),sub(Q(1n),r));
 if(cmp(c.combinedInverseUpper,joint)||cmp(ratio,joint))throw Error("binary angle saturation");
 return {r,individualResidualSquared:individual,jointResidualSquared:joint,unweightedAngleInequalitySaturated:true,illustrativeVectorBudget:c,scope:"binary X+Y obstruction to adding separate residuals; coefficients here are vector-specific"};
}

export function geometryAudit(shape,A,B){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((x,y)=>x*y,1)>512)throw Error("geometry budget");
 const V=shape.reduce((x,y)=>x*y,1),N=3*V,S=[1,shape[0],shape[0]*shape[1]],shift=(x,i)=>Math.floor(x/S[i])%shape[i]===shape[i]-1?x-(shape[i]-1)*S[i]:x+S[i];
 if(![A,B].every(xs=>Array.isArray(xs)&&xs.every(x=>Number.isSafeInteger(x)&&x>=0&&x<N)&&new Set(xs).size===xs.length)||!A.length||!B.length)throw Error("two nonempty distinct groups");
 const a=new Set(A),b=new Set(B);if(A.some(e=>b.has(e)))throw Error("groups overlap");
 const adj=new Map([...A,...B].map(x=>[x,new Set()])),mixed=[];
 for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const es=[3*x+i,3*shift(x,i)+j,3*shift(x,j)+i,3*x+j],fa=es.filter(e=>a.has(e)),fb=es.filter(e=>b.has(e));
 if(fa.length>1||fb.length>1)throw Error("not individually independent");
 if(fa.length&&fb.length){adj.get(fa[0]).add(fb[0]);adj.get(fb[0]).add(fa[0]);mixed.push([fa[0],fb[0]])}}
 const seen=new Set(),components=[];for(const e of adj.keys())if(!seen.has(e)){const C=new Set([e]),queue=[e];seen.add(e);for(let i=0;i<queue.length;i++)for(const f of adj.get(queue[i]))if(!seen.has(f)){seen.add(f);C.add(f);queue.push(f)}components.push({size:C.size,mixedFaces:mixed.filter(([e])=>C.has(e)).length})}
 return {shape,A,B,components,mixedFacesMax:Math.max(...components.map(c=>c.mixedFaces)),verified:true};
}

import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function boundaryBudget(beta,b,s,m,K=24){
 beta=nn(beta);count(b,0n);count(s);count(m);if(b>0n&&s>b)throw Error("component size exceeds touched links");if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");
 const k=ceilQ(div(mul(Q(2n*s),beta),logBounds(Q(2n),K)[0])),h=ceilLog2(ceilQ(max(Q(1n),mul(Q(b),beta)))),zero=!beta[0]||!b;
 const symbolic=2n*(h+1n),S=zero?0n:k<=4096n?(m<symbolic*(1n<<k)?m:symbolic*(1n<<k)):m;
 return {beta,b,s,m,K,marginExponent:k,dampingBits:h,unclippedSumExpression:zero?"0":`${symbolic} * 2^${k}`,correlationSumUpper:S,clippedUsingTrivialBound:k>4096n&&!zero,endpointPredictionLossPerTimeUpper:div(Q(S*S),Q(m)),actualConditionalWilsonBound:true,globalGapAssumed:false,fullYangMillsGapCertified:false,scope:"touched components of fixed eliminated columns, exact retained environment; conditional endpoint prediction, not unconditional mixing"};
}

export function verifyBudget(beta,b,s,m,c){try{return serialize(c)===serialize(boundaryBudget(beta,b,s,m,c.K))}catch{return false}}

export function positionUpper(beta,b,s,m,i,K=24){count(i);const c=boundaryBudget(beta,b,s,m,K);if(i>m)throw Error("interior position");if(!c.beta[0]||!b)return Q(0n);
 const decay=n=>{const k=c.marginExponent;if(k>4096n)return Q(1n);const e=n/(1n<<k);return Q(1n,1n<<(e>4096n?4096n:e))};
 return min(Q(1n),mul(mul(c.beta,Q(b)),add(decay(i-1n),decay(m-i))));
}

export function energyBand(beta,b,s,m,a,E,K=24){
 a=pos(a);E=nn(E);const c=boundaryBudget(beta,b,s,m,K),x=mul(mul(a,E),c.endpointPredictionLossPerTimeUpper);
 return {boundary:c,a,E,asymptoticRelativeLossUpper:min(Q(1n),x),uncappedRelativeLossUpper:x,conditionalOnSpecifiedCenteredBand:true,requiresNoGlobalGap:true,fullYangMillsGapCertified:false,scope:"limsup M->infinity at fixed lattice and slab; centered physical band energy <=E; loss only from conditioning on removed endpoints given retained window"};
}

export function retainedBudget(beta,b,s,m,a,E,retentionLower,K=24){
 retentionLower=unit(retentionLower);const c=energyBand(beta,b,s,m,a,E,K);
 return {...c,retentionLower,fullSlabRatioLower:max(Q(0n),sub(retentionLower,c.uncappedRelativeLossUpper)),conditionalOnActualRetainedWindowVarianceLower:true,scope:"if the asymptotic retained-window conditional variance / full additive variance is at least retentionLower for the stated band, the true full slab ratio has this lower"};
}

export function uvAudit(s,K=24){
 count(s);if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision");
 // 3 pi^2/11 > 27/11 > 2, using pi>3; no need to evaluate pi.
 const rateLower=Q(27n,11n),log2=logBounds(Q(2n),K),roundedSlope=div(mul(Q(2n*s),log2[1]),log2[0]),margin=sub(rateLower,roundedSlope);
 return {s,K,uvExponentialSlopeLower:rateLower,roundedBufferSlopeUpper:roundedSlope,marginLower:margin,vanishingRelativeEndpointLossConditional:margin[0]>0n,conditionalOnStage17UVAndLogTouchedSize:true,actualTrajectoryCertified:false,fullYangMillsGapCertified:false,scope:"fixed physical slab width, bounded E, log(1+b)=O(beta); sufficient condition only"};
}

export function bond(a,x,y){return x===y?a:div(Q(1n),a)}

export function conditionalMeans(a,m,sites,x,y){
 a=pos(a);if(cmp(a,Q(1n))<0||!Number.isSafeInteger(m)||m<1||m>10||sites.length!==m||sites.some(v=>!Array.isArray(v)||v.length!==2)||![0,1].includes(x)||![0,1].includes(y))throw Error("binary chain diagnostic budget");
 sites=sites.map(v=>v.map(pos));let norm=Q(0n),v=Array(m).fill(Q(0n));
 for(let z=0;z<1<<m;z++){let w=Q(1n),last=x;for(let i=0;i<m;i++){const bit=(z>>i)&1;w=mul(w,mul(sites[i][bit],bond(a,last,bit)));last=bit}w=mul(w,bond(a,last,y));norm=add(norm,w);for(let i=0;i<m;i++)v[i]=add(v[i],((z>>i)&1)?neg(w):w)}
 return v.map(w=>div(w,norm));
}

export function endpointAudit(m=7,a=Q(5n,4n)){
 if(!Number.isSafeInteger(m)||m<1||m>10)throw Error("m 1..10");a=pos(a);if(cmp(a,Q(1n))<0)throw Error("bond >=1");
 const sa=Array.from({length:m},(_,i)=>[Q(BigInt(i%3+1)),Q(BigInt((i+1)%4+1))]),sb=Array.from({length:m},(_,i)=>[Q(BigInt((i+2)%5+1)),Q(BigInt(i%2+1))]),ends=[];
 for(let x=0;x<2;x++)for(let y=0;y<2;y++)ends.push([x,y]);
 const A=ends.map(([x,y])=>conditionalMeans(a,m,sa,x,y)),B=ends.map(([x,y])=>conditionalMeans(a,m,sb,x,y)),rows=[];let total=Q(0n);
 // Deliberately correlated endpoint mixture; only the interior chains factor conditional on endpoints.
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const w=Q(BigInt(1+(i===j?19:0)+(i+j===3?5:0)));total=add(total,w);rows.push({w,means:A[i].map((x,k)=>mul(x,B[j][k]))})}
 const E=fn=>div(sum(rows.map(row=>mul(row.w,fn(row.means)))),total),means=Array.from({length:m},(_,i)=>E(v=>v[i])),vars=means.map(x=>sub(Q(1n),pow(x,2))),pred=means.map((x,i)=>sub(E(v=>pow(v[i],2)),pow(x,2))),beta=logBounds(a,24)[1],aa=pow(a,2),theta=div(sub(aa,Q(1n)),add(aa,Q(1n))),rho=Array.from({length:m},(_,i)=>min(Q(1n),mul(mul(Q(2n),beta),add(pow(theta,i),pow(theta,m-1-i))))),S=sum(rho),pSum=sub(E(v=>pow(sum(v),2)),pow(sum(means),2)),cert=boundaryBudget(beta,2n,1n,BigInt(m));
 if(pred.some((x,i)=>cmp(x,mul(pow(rho[i],2),vars[i]))>0)||cmp(pSum,pow(S,2))>0||cmp(S,Q(cert.correlationSumUpper))>0)throw Error("conditional endpoint prediction audit");
 return {m,a,theta,correlatedEndpointLaw:true,means,conditionalVariances:vars,posteriorVariances:pred,correlationUpper:rho,correlationSum:S,totalPosteriorVariance:pSum,localBudget:cert,verified:true,scope:"exact rational two-component binary chains with correlated endpoint law and product observable; not Wilson spectral data"};
}

export function obstruction(r){r=unit(r);if(cmp(r,Q(1n))===0)throw Error("r<1");return {hiddenEndpointLoss:Q(0n),retainedWindowConditionalVariance:Q(0n),fullTransferDeficit:sub(Q(1n),r),scope:"independent hidden refresh and slow retained binary coordinate, observable depends only on retained coordinate; zero endpoint loss does not imply positive collective coercivity"}}

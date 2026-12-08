import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {weights,flatWeights} from "./weighted-finite-size.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function profile(l){
 if(typeof l!=="bigint"||l<3n||l>100000n)throw Error("ell 3..100000");
 const n=l-2n,g=j=>j<1n||j>n?0n:j*j*(n+1n-j)**2n;let S0=0n,S1=0n,S2=0n;
 for(let j=-1n;j<=n+1n;j++){const v=g(j),d=g(j+1n)-v,dd=g(j+2n)-2n*g(j+1n)+v;S0+=v*v;S1+=d*d;S2+=dd*dd}
 const norm=2n*S1*S0**3n,curlEnergy=2n*S2*S0**3n+6n*S1*S1*S0*S0,rayleigh=Q(curlEnergy,norm);
 return {l,n,S0,S1,S2,norm,curlEnergy,rayleigh,limsupInvariantLocalGapUpper:div(rayleigh,Q(3n)),fixedBoxThenBetaInfinity:true,uniformInBetaAndBox:false,fullYangMillsGapCertified:false,scope:"actual identity-exterior Wilson conditional heatbath variational upper in fixed-box low-temperature limit, using Stage41 tilted Poincare"};
}

export function compare(l,rho=Q(1n),h){
 rho=rat(rho);if(cmp(rho,Q(0n))<0||cmp(rho,Q(1n))>0)throw Error("rho in [0,1]");const c=profile(l),w=weights(l,h),f=flatWeights(l),threshold=mul(rho,w.localThresholdAtUnitAngle),flat=mul(rho,f.localThresholdAtUnitAngle);
 return {...c,rho,h:w.h,weightedThreshold:threshold,flatThreshold:flat,weightedThresholdExceedsUpper:cmp(threshold,c.limsupInvariantLocalGapUpper)>0,flatThresholdExceedsUpper:cmp(flat,c.limsupInvariantLocalGapUpper)>0,strictSeparationRequiresSufficientlyLargeBetaAtFixedBox:true,scope:"obstruction only to Stage93 criterion at specified angle/weights and order of limits; not absence of a mass gap"};
}

export function geometryAudit(l){
 if(!Number.isSafeInteger(l)||l<3||l>9)throw Error("geometry audit ell 3..9");
 const L=l+2,V=L**4,S=[1,L,L*L,L**3],coord=x=>S.map(s=>Math.floor(x/s)%L),shift=(x,i,d)=>{const c=coord(x)[i];return x+(((c+d+L)%L)-c)*S[i]},inside=x=>coord(x).every(c=>c<l),g=j=>j>=1&&j<=l-2?BigInt(j*j*(l-1-j)**2):0n,psi=Array.from({length:V},(_,x)=>coord(x).reduce((a,c)=>a*g(c),1n));
 const v=Array.from({length:V},(_,x)=>[psi[x]-psi[shift(x,1,-1)],psi[shift(x,0,-1)]-psi[x],0n,0n]);
 let norm=0n,curl=0n,gradient=0n;for(let x=0;x<V;x++){let divergence=0n;for(let i=0;i<4;i++){const a=v[x][i];if(a&&!inside(x))throw Error("trial outside updated box");norm+=a*a;divergence+=v[shift(x,i,-1)][i]-a;
 for(let j=0;j<4;j++)gradient+=(v[shift(x,j,1)][i]-a)**2n;
 for(let j=i+1;j<4;j++){const z=v[shift(x,i,1)][j]-v[x][j]-v[shift(x,j,1)][i]+a;curl+=z*z}}
 if(divergence)throw Error("nonzero divergence")}
 const c=profile(BigInt(l));if(norm!==c.norm||curl!==c.curlEnergy||curl!==gradient)throw Error("cochain identity");
 // All vertices touched by an exterior edge belong to one connected exterior graph.
 const adj=Array.from({length:V},()=>[]);for(let x=0;x<V;x++)if(!inside(x))for(let i=0;i<4;i++){const y=shift(x,i,1);adj[x].push(y);adj[y].push(x)}
 const root=adj.findIndex(x=>x.length),seen=new Set([root]),todo=[root];for(let i=0;i<todo.length;i++)for(const y of adj[todo[i]])if(!seen.has(y)){seen.add(y);todo.push(y)}
 if(adj.some((a,i)=>a.length&&!seen.has(i))||V-seen.size!==(l-1)**4)throw Error("exterior connectivity");
 return {l,L,norm,curl,gradient,exteriorConnected:true,internalGaugeVertices:V-seen.size,verified:true,scope:"exact finite integer cochain geometry, no Wilson simulation"};
}

export function gaussianAudit(vnorm,variance){vnorm=rat(vnorm);variance=rat(variance);if(vnorm[0]<=0n||variance[0]<=0n)throw Error("positive inputs");const v=mul(Q(6n),pow(variance,2)),e=mul(Q(12n),mul(variance,vnorm));return {vnorm,variance,threeColorSquaredNormVariance:v,gradientEnergy:e,heatbathTrialRatioUpper:div(div(e,Q(6n)),v),verified:true,scope:"Gaussian normal moments of gauge-invariant quadratic trial, not an actual measured gap"};
}

export function pairAudit(){const covariance=[[Q(6n,35n),Q(-1n,35n)],[Q(-1n,35n),Q(6n,35n)]];return {conditionalPairHessian:[[6,1],[1,6]],covariance,liminfRawPairMaximalCorrelationLower:Q(1n,6n),scope:"identity-exterior pair with one shared plaquette, beta->infinity at fixed pair; raw angle, not a proof of a gauge-invariant angle lower"}}

export function verify(l,rho,h,c){try{return serialize(c)===serialize(compare(l,rho,h))}catch{return false}}

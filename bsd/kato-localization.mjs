function mod(a,m){return (a%m+m)%m}

function inv(a,m){
 let r=m,s=mod(a,m),u=0n,v=1n;
 while(s){const q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}
 if(r!==1n)throw Error("nonunit modular inverse");
 return mod(u,m)
}

function valuation(a,p){
 if(!a)throw Error("valuation of zero");
 let r=0;while(a%p===0n){a/=p;r++}return r
}

function onCurve(n,P){
 if(!P)return true;
 const [X,Y,Z]=P,N=BigInt(n);
 return Z!==0n&&Y*Y===X*X*X-N*N*X*Z**4n
}

function normalize(P,p){
 if(!P)return null;
 const [X,Y,Z]=P;
 if(!Z)throw Error("invalid Jacobian Z");
 const k=Math.min(X?Math.floor(valuation(X,p)/2):Infinity,Y?Math.floor(valuation(Y,p)/3):Infinity,valuation(Z,p));
 if(!k)return P;
 const q=p**BigInt(k);return [X/(q*q),Y/(q*q*q),Z/q]
}

function double(n,P,p){
 if(!P||!P[1])return null;
 const [X,Y,Z]=P,N=BigInt(n),u=Y*Y,A=4n*X*u,B=3n*X*X-N*N*Z**4n;
 const x=B*B-2n*A,y=B*(A-x)-8n*u*u,z=2n*Y*Z;
 return normalize([x,y,z],p)
}

function plus(n,P,Q,p){
 if(!P)return Q;if(!Q)return P;
 const [X,Y,Z]=P,[U,V,W]=Q,
 a=X*W*W,b=U*Z*Z,c=Y*W**3n,d=V*Z**3n,H=b-a,R=d-c;
 if(!H)return !R?double(n,P,p):null;
 const h=H*H,g=h*H,x=R*R-g-2n*a*h,y=R*(a*h-x)-c*g,z=H*Z*W;
 return normalize([x,y,z],p)
}

function multiple(n,m,P,p){
 if(!Number.isSafeInteger(m)||m<0)throw Error("invalid scalar");
 let Q=null;
 P=normalize(P,p);
 while(m){if(m%2)Q=plus(n,Q,P,p);m=Math.floor(m/2);if(m)P=double(n,P,p)}
 return Q
}

function choosePrime(n){
 const p=[5,13,17,29,37].find(p=>n%p!==0);
 if(!p)throw Error("no ordinary prime in supported range");
 return p
}

function groupOrder(n,p){
 if(![5,13,17,29,37].includes(p)||n%p===0)throw Error("bad or nonordinary prime");
 let count=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(y*y-x*x*x+(n%p)**2*x,p)===0)count++;
 if(count%4||count%p===0||(count-p-1)**2>4*p)throw Error("unexpected local group order");
 return count
}

function parsePoint(n,triple){
 const [x,z,y]=triple.map(BigInt),P=[x,y,z];
 if(z<=0n||!onCurve(n,P))throw Error("invalid rational point "+n);
 return P
}

function formalPoint(n,P,p,m){
 const q=multiple(n,m,P,BigInt(p));
 if(!q||!onCurve(n,q))throw Error("invalid reduction-killing multiple "+n);
 const [X,Y,Z]=q,B=BigInt(p);
 if(!X||!Y||valuation(X,B)!==0||valuation(Y,B)!==0||valuation(Z,B)<1)throw Error("not in formal kernel "+n);
 return {point:q,valuation:valuation(Z,B)}
}

function localization(F,p,m,w){
 const [X,Y,Z]=F.point,B=BigInt(p),M=B**3n,scale=B**BigInt(w);
 if(Z%scale||w<1||w>F.valuation)throw Error("normalization");
 return Number(mod(-mod(X,M)*mod(Z/scale,M)*inv(Y,M)*inv(BigInt(m),M),M))
}

function witness(n,points){
 const p=choosePrime(n),m=groupOrder(n,p);
 const F=points.map(t=>formalPoint(n,parsePoint(n,t),p,m)),w=Math.min(...F.map(t=>t.valuation)),M=p**3;
 const logs=F.map(t=>localization(t,p,m,w));
 if(logs.every(x=>x%p===0))throw Error("nonprimitive localization");
 const fine=logs.length===2?[mod(-logs[1],M),logs[0]]:null;
 if(fine&&mod(fine[0]*logs[0]+fine[1]*logs[1],M)!==0)throw Error("fine line relation");
 return {n,p,reductionOrder:m,commonValuation:w,individualValuations:F.map(t=>t.valuation),normalizedLogModP3:logs,fineLineModP3:fine}
}

function tally(o,k){o[k]=(o[k]||0)+1}

function run(s20,s21,s19){
 const known=new Set([...s19.rows.filter(r=>r.positive),...s21.batches.flatMap(b=>b.rows.filter(r=>r.positive))].map(r=>r.n));
 if(known.size!==506||s20.rows.length!==3453||s21.summary.certifiedEqualRanks!==506)throw Error("prior coverage mismatch");
 const summary={candidates:s20.rows.length,curvesWithNonzeroLocalization:0,rankTwoFineMordellWeilLines:0,onePointCases:0,noWitnessCases:0,ordinaryPrimeDistribution:{},commonLogValuationDistribution:{},primitiveAtP:0,nonprimitiveAtP:0,provenOddPrimeSelmerDimensionTwo:0,computedGeneralisedKatoClasses:0};
 const rows=[];
 for(const r of s20.rows){
  if(r.rank!==r.points.length||r.rank<0||r.rank>2||known.has(r.n)!==(r.rank===2))throw Error("prior rank mismatch "+r.n);
  if(!r.rank){summary.noWitnessCases++;continue}
  const x=witness(r.n,r.points);rows.push(x);
  summary.curvesWithNonzeroLocalization++;
  if(r.rank===2)summary.rankTwoFineMordellWeilLines++;else summary.onePointCases++;
  tally(summary.ordinaryPrimeDistribution,String(x.p));tally(summary.commonLogValuationDistribution,String(x.commonValuation));
  if(x.commonValuation===1)summary.primitiveAtP++;else summary.nonprimitiveAtP++;
 }
 return {summary,rows}
}

function selftest(){
 const p=5n,n=6,P=parsePoint(n,["12","1","36"]),N=BigInt(n);
 const D=double(n,P,p);
 if(!onCurve(n,D)||!D)throw Error("doubling");
 // Affine doubling oracle for (12,36): slope=11/2, x=25/4, y=-35/8.
 const [X,Y,Z]=D;if(4n*X!==25n*Z*Z||8n*Y!==-35n*Z**3n)throw Error("doubling oracle");
 if(plus(n,P,[P[0],-P[1],P[2]],p)!==null)throw Error("inverse");
 const m=groupOrder(n,5),F=formalPoint(n,P,5,m),G=formalPoint(n,D,5,m);
 const w=Math.min(F.valuation,G.valuation);
 if(mod(localization(G,5,m,w)-2*localization(F,5,m,w),125)!==0)throw Error("log additivity");
 const E=plus(n,D,P,p),H=formalPoint(n,E,5,m);
 if(!onCurve(n,E)||H.valuation<w||mod(localization(H,5,m,w)-3*localization(F,5,m,w),125)!==0)throw Error("tripling/log oracle");
 return true
}

export {witness,run,selftest};

import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {eye,zeros,plus,minus,scale,mm,eqM,psd,inv,block} from "./accelerated-schur.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function strict(x){x=pos(x);if(cmp(x,Q(1n))>=0)throw Error("0<r<1");return x}

export function degree(n){if(!Number.isSafeInteger(n)||n<0||n>256)throw Error("degree 0..256");return n}

export function parameter(r){r=strict(r);const z=div(pow(sub(Q(1n),r),2),mul(Q(4n),r)),factor=div(mul(Q(4n),r),sub(Q(1n),pow(r,2)));return {r,z,factor}}

export function budget(r,n,epsilon,c){const {z,factor}=parameter(r);degree(n);epsilon=nn(epsilon);c=pos(c);const tail=div(mul(Q(2n),pow(r,n+1)),add(Q(1n),r)),total=mul(div(add(Q(1n),z),z),add(tail,epsilon));return {r,n,epsilon,c,z,factor,relativeRegularizationError:div(z,c),tailFractionOfCoefficientSum:tail,absoluteErrorRelativeToD0:div(add(tail,epsilon),z),relativeHError:total,...stability(z,total,c),fullYangMillsGapCertified:false,scope:"certified moment errors relative to D0 on complete retained space; no Wilson moment computation"}}

export function stability(z,theta,c){z=pos(z);theta=nn(theta);c=pos(c);const regularization=add(Q(1n),div(z,c)),base={z,theta,regularization};if(cmp(theta,min(z,Q(1n)))>=0)return {...base,certified:false,reason:"relative H error must be below min(1,z)"};const lower=div(sub(Q(1n),theta),add(Q(1n),div(theta,z))),upper=div(add(Q(1n),theta),sub(Q(1n),div(theta,z)));return {...base,certified:true,relativeLower:lower,relativeUpper:mul(upper,regularization),relativeToSzUpper:upper}}

export function gapFromH(z,h,e,c,a){z=pos(z);h=nn(h);e=nn(e);c=pos(c);a=pos(a);if(cmp(h,Q(1n))>=0)throw Error("h<1");const l=max(Q(0n),sub(h,e));if(cmp(l,div(Q(1n),add(Q(1n),z)))>0)throw Error("inconsistent H lower");const sz=div(mul(z,l),sub(Q(1n),l)),s=div(sz,add(Q(1n),div(z,c))),d=div(s,add(Q(1n),div(s,c)));return {z,h,e,c,a,HLowerBound:l,schurLower:s,fullDeficitLower:d,physicalGapLower:div(d,a),conditionalOnActualFullCenteredMomentBound:true,fullYangMillsGapCertified:false}}

export function plan(k,j){if(typeof k!=="bigint"||typeof j!=="bigint"||k<1n||j<1n)throw Error("positive dyadic exponents");const h=(k+j+3n)/2n,extra=4n*h+j+11n,deg=h<=4096n?extra*(1n<<h):null;return {fiberExponent:k,targetExponent:j,oneMinusRExponent:h,degreeFactor:extra,degree:deg,degreeExpression:extra+" * 2^"+h,momentRelativeErrorExponent:4n*h+j+10n,scope:"sufficient rational r=1-2^-h, c=2^-k, relative errors O(2^-j); symbolic degree, not computed Wilson moments"}}

export function verifyBudget(r,n,e,c,x){try{return serialize(x)===serialize(budget(r,n,e,c))}catch{return false}}

export function audit(r=Q(1n,2n),n=8){const {z,factor}=parameter(r);degree(n);const L=[[0,0,0,0],[0,6,1,1],[0,1,5,1],[0,1,1,4]].map(row=>row.map(x=>Q(BigInt(x),16n))),c=Q(1n,8n),P=minus(eye(4),L),T=minus(scale(P,Q(2n)),eye(4)),I=eye(2),D=block(L,0,0,2,2),A=D,B=block(L,2,0,2,2),Bt=block(L,0,2,2,2),F=block(L,2,2,2,2),S=minus(A,mm(Bt,mm(inv(F),B))),Sz=minus(A,mm(Bt,mm(inv(plus(F,scale(I,z))),B))),H=block(mm(L,inv(plus(L,scale(eye(4),z)))),0,0,2,2);
 const exact=scale(minus(inv(minus(I,H)),I),z);
 let a=eye(4),b=T,Hn=zeros(2);for(let j=0;j<=n;j++){const v=j===0?a:b,M=block(mm(L,v),0,0,2,2);if(!psd(plus(D,M))||!psd(minus(D,M)))throw Error("energy moment bound");Hn=plus(Hn,scale(M,mul(factor,j===0?Q(1n):mul(Q(2n),pow(r,j)))));if(j>=1){const next=minus(scale(mm(T,b),Q(2n)),a);a=b;b=next}}
 const eps=Q(1n,1000000n),perturbed=plus(Hn,scale(D,div(eps,z))),cert=budget(r,n,eps,c),theta=cert.relativeHError,err=minus(perturbed,H);
 if(!eqM(exact,Sz)||!psd(minus(Sz,S))||!psd(minus(scale(S,add(Q(1n),div(z,c))),Sz))||!psd(plus(scale(H,theta),err))||!psd(minus(scale(H,theta),err))||perturbed[0].some(x=>x[0]))throw Error("regularized moment audit");
 let reconstructed=null;if(cert.certified){reconstructed=scale(minus(inv(minus(I,perturbed)),I),z);if(!psd(minus(reconstructed,scale(S,cert.relativeLower)))||!psd(minus(scale(S,cert.relativeUpper),reconstructed)))throw Error("relative inverse audit")}
 return {r,n,c,z,S,Sz,H,Hn,perturbed,certificate:cert,reconstructed,verified:true,scope:"exact rational finite positive contraction diagnostic; not actual Wilson correlation evaluation"}}

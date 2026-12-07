export function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}

export function rat(n,d){if(typeof n!=="bigint"||typeof d!=="bigint"||d<=0n||n<0n)throw Error("nonnegative rational required");const g=gcd(n,d);return {n:n/g,d:d/g}}

export function tanhUpper(n,d){const x=rat(n,d);if(!x.n)throw Error("beta must be positive");const a=x.n,b=x.d;return rat(a*(15n*b*b+a*a),b*(15n*b*b+6n*a*a))}

export function admissible(t,k,D){return k>0n&&k<=D&&t.n*(12n*k*D+k*k+D*D)<t.d*k*D}

export function weightedCertificate(n,d,bits=40){if(!Number.isInteger(bits)||bits<1||bits>256)throw Error("bits must be in [1,256]");const t=tanhUpper(n,d),D=1n<<BigInt(bits);if(14n*t.n>=t.d)return {certified:false,reason:"rational tanh majorant fails strict criterion",continuumCertified:false};let lo=0n,hi=D;while(hi-lo>1n){const m=(lo+hi)/2n;if(admissible(t,m,D))hi=m;else lo=m}const r=rat(hi,D),gap=rat(D-hi,D),s=rat(t.n*(12n*hi*D+hi*hi+D*D),t.d*hi*D);const out=x=>({num:String(x.n),den:String(x.d)});return {certified:true,method:"time-weighted Dobrushin",tanhUpper:out(t),ratioUpper:out(r),dimensionlessGapLower:out(gap),weightedRowSumUpper:out(s),bits,gridIndex:String(hi),strict:admissible(t,hi,D),continuumCertified:false}}

export function checkCertificate(n,d,c){if(!c.certified||c.continuumCertified!==false||!Number.isInteger(c.bits)||c.bits<1||c.bits>256)return false;const D=1n<<BigInt(c.bits),t=tanhUpper(n,d),k=BigInt(c.gridIndex),eq=(a,b)=>a.num===String(b.n)&&a.den===String(b.d);return k>0n&&k<=D&&admissible(t,k,D)&&!admissible(t,k-1n,D)&&eq(c.tanhUpper,t)&&eq(c.ratioUpper,rat(k,D))&&eq(c.dimensionlessGapLower,rat(D-k,D))&&eq(c.weightedRowSumUpper,rat(t.n*(12n*k*D+k*k+D*D),t.d*k*D))&&c.strict===true}

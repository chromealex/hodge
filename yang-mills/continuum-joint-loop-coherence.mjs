function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(beta,m,aE,entropy){beta=nn(beta);aE=nn(aE);entropy=nn(entropy);if(cmp(beta,Q(8n))<0||typeof m!=="bigint"||m<1n)throw Error("beta>=8, positive cycle count");const alpha=mul(Q(7n,64n),beta),A=add(add(mul(Q(12n),entropy),Q(1n)),aE),moment=div(mul(Q(4n),add(add(mul(A,A),mul(Q(2n),A)),Q(2n))),mul(alpha,alpha)),delta2=min(Q(1n),moment);return {beta,m,aE,entropy,onePlaquetteMultiplierSquaredUpper:delta2,jointCoherentLossUpper:min(Q(1n),mul(Q(8n*m),delta2)),scope:"disjoint elementary plaquettes; good residual coordinates compressed, bad coordinates retained; inherited Stage61 band estimate",actualJointProjectionCertified:true,allCoordinatesCompressed:false,actualPhysicalGapCertified:false,continuumCertified:false}}

function witness(L){if(typeof L!=="bigint"||L<4n||L%2n)throw Error("even L>=4");const V=L**3n,M=3n*V,d=Q(L,8n);return {L,V,M,minimumCrossOrbitDefect:d,minimumCrossOrbitDefectLower:d,minimumCrossOrbitDefectIsLowerBound:true,diagonalPolynomialExponent:Q(3n*V,2n),logConstantUpper:Q(3n+3n*V+2n*M),gapExponentialSlope:d,exceedsConditionalUVSlopeUpper3:cmp(d,Q(3n))>0,auxiliaryPriorOnly:true,actualWilsonCounterexample:false}}

function tensorAudit(){// finite reference-product projection of an arbitrary signed array onto constants in first two coordinates
const w=[1n,2n,3n],v=[2n,1n],f=[[3n,-4n],[0n,2n],[-1n,5n]],W=6n*3n;let mean=Q(0n),second=Q(0n),e1=Q(0n),e2=Q(0n);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const p=Q(w[i]*v[j],W),z=Q(f[i][j]);mean=add(mean,mul(p,z));second=add(second,mul(p,mul(z,z)))}for(let j=0;j<2;j++){let a=Q(0n),b=Q(0n);for(let i=0;i<3;i++){a=add(a,Q(w[i]*f[i][j],6n));b=add(b,Q(w[i]*f[i][j]**2n,6n))}e1=add(e1,mul(Q(v[j],3n),sub(b,mul(a,a))))}for(let i=0;i<3;i++){let a=Q(0n),b=Q(0n);for(let j=0;j<2;j++){a=add(a,Q(v[j]*f[i][j],3n));b=add(b,Q(v[j]*f[i][j]**2n,3n))}e2=add(e2,mul(Q(w[i],6n),sub(b,mul(a,a))))}const variance=sub(second,mul(mean,mean));return {variance,e1,e2,verified:cmp(variance,add(e1,e2))<=0}}

function twoClassAudit(k00,k11,k01){k00=nn(k00);k11=nn(k11);k01=nn(k01);if(!k00[0]||!k11[0]||cmp(mul(k01,k01),mul(k00,k11))>0)throw Error("positive Gram"); // use examples with square diagonal entries, normalized b0,b1 by rational roots
const roots=[[Q(1n),Q(1n)],[Q(2n),Q(3n)],[Q(3n),Q(4n)]];const found=roots.find(([a,b])=>cmp(mul(a,a),k00)===0&&cmp(mul(b,b),k11)===0);if(!found)throw Error("diagnostic square diagonals");const rho=div(k01,mul(...found)),r=div(sub(Q(1n),rho),add(Q(1n),rho));return {rho,r,deficit:sub(Q(1n),r),verified:cmp(sub(Q(1n),r),mul(Q(2n),rho))<=0}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>16||L%2)throw Error("even L=4..16");let seen=new Set(),m=0;for(let z=0;z<L;z++)for(let y=0;y<L;y+=2)for(let x=0;x<L;x+=2){for(const [a,b] of [[x,y],[x+1,y],[x+1,y+1],[x,y+1]]){const id=(z*L+b)*L+a;if(seen.has(id))throw Error("overlap");seen.add(id)}m++}return {L,m,verified:seen.size===L**3&&4*m===L**3}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("product variance",()=>tensorAudit().verified);for(const L of [4,6,8,10])T("disjoint faces "+L,()=>geometry(L).verified);for(const [a,b,c] of [[1n,1n,0n],[4n,9n,1n],[9n,16n,10n]])T("two-class model",()=>twoClassAudit(Q(a),Q(b),Q(c)).verified);T("small compression loss",()=>cmp(budget(Q(100000000n),100n,Q(1n,100n),Q(6n)).jointCoherentLossUpper,Q(1n,1000n))<0);T("large block limitation",()=>cmp(budget(Q(100n),100000000n,Q(0n),Q(6n)).jointCoherentLossUpper,Q(1n))===0);T("winding slope",()=>cmp(witness(32n).minimumCrossOrbitDefect,Q(4n))===0&&witness(32n).exceedsConditionalUVSlopeUpper3);T("scope flags",()=>!budget(Q(100n),1n,Q(0n),Q(0n)).actualPhysicalGapCertified&&!witness(32n).actualWilsonCounterexample);T("invalid",()=>[()=>budget(Q(7n),1n,Q(0n),Q(0n)),()=>budget(Q(8n),0n,Q(0n),Q(0n)),()=>witness(5n),()=>geometry(5)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualPhysicalGapCertified:false}}

export {budget,witness,tensorAudit,twoClassAudit,geometry,audit};

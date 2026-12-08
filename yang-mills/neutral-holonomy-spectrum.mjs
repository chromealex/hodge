function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer count");return x}

function budget(beta,L,m,lower,upper,bad,q){
 beta=nn(beta);count(L,4n);count(m);lower=nn(lower);upper=nn(upper);bad=nn(bad);q=nn(q);const o=Q(1n);
 if(!lower[0]||cmp(lower,upper)>0||cmp(lower,Q(2n))>0||cmp(q,o)>0||cmp(q,div(lower,Q(2n)))<0)throw Error("inconsistent interval density/union inputs");
 const w=Q(1n,2n*m),qeff=min(q,min(o,div(upper,Q(2n)))),lambda=max(Q(3n),sub(mul(Q(3n),beta),Q(3n))),varianceLower=mul(mul(sub(o,qeff),lower),div(w,Q(2n))),energyUpper=div(mul(Q(144n*L),min(div(upper,Q(3n)),add(div(upper,lambda),div(min(bad,upper),Q(3n))))),w);
 const rayleighUpper=varianceLower[0]?min(Q(L),div(energyUpper,varianceLower)):null;
 return {beta,L,m,lower,upper,bad,q,qeff,w,lambda,varianceLower,energyUpper,rayleighUpper,positiveEigenvalueCountLowerBelowOne:rayleighUpper!==null&&cmp(rayleighUpper,o)<0?m:0n,probabilityInputsRequireIndependentCertification:true,physicalGapCertified:false}
}

function smoothstep(x){return {value:mul(mul(x,x),sub(Q(3n),mul(Q(2n),x))),derivative:mul(Q(6n),mul(x,sub(Q(1n),x)))}}

function bump(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational");x=Q(...x);if(cmp(x,Q(0n))<=0||cmp(x,Q(1n))>=0)return {value:Q(0n),derivative:Q(0n)};if(cmp(x,Q(1n,4n))<0){const s=smoothstep(mul(Q(4n),x));return {value:s.value,derivative:mul(Q(4n),s.derivative)}}if(cmp(x,Q(3n,4n))<=0)return {value:Q(1n),derivative:Q(0n)};const s=smoothstep(mul(Q(4n),sub(Q(1n),x)));return {value:s.value,derivative:mul(Q(-4n),s.derivative)}}

function intervals(m){if(!Number.isSafeInteger(m)||m<1||m>10000)throw Error("implemented list length 1..10000");return Array.from({length:m},(_,j)=>{const a=add(Q(1n,4n),Q(BigInt(j),2n*BigInt(m))),w=Q(1n,2n*BigInt(m));return {a,b:add(a,w),plateauA:add(a,div(w,Q(4n))),plateauB:add(a,mul(w,Q(3n,4n)))}})}

function maxCount(beta,L,lower,upper,bad,q,target){target=nn(target);if(!target[0]||cmp(target,Q(1n))>=0)throw Error("target in (0,1)");const a=budget(beta,L,1n,lower,upper,bad,q);if(!a.varianceLower[0])return {target,count:0n,reason:"no variance lower"};const rate=div(a.energyUpper,a.varianceLower);if(!rate[0])return {target,count:null,reason:"inconsistent zero energy for positive density"};const z=div(target,rate);let lo=0n,hi=1n;while(hi*hi*z[1]<=z[0])hi*=2n;while(hi-lo>1n){const mid=(lo+hi)/2n;if(mid*mid*z[1]<=z[0])lo=mid;else hi=mid}return {target,count:lo,rate,physicalGapCertified:false}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),l=Q(1n,100n),u=Q(1n,50n),q=Q(1n,100n),beta=Q(100000000n),L=4n;T("bump zero outside",()=>eq(bump(Q(-1n)).value,z)&&eq(bump(o).derivative,z));T("bump plateau",()=>eq(bump(Q(1n,4n)).value,o)&&eq(bump(Q(3n,4n)).derivative,z));T("bump rise",()=>eq(bump(Q(1n,8n)).value,Q(1n,2n))&&eq(bump(Q(1n,8n)).derivative,Q(6n)));T("bump fall",()=>eq(bump(Q(7n,8n)).derivative,Q(-6n)));T("bounded derivatives",()=>Array.from({length:101},(_,i)=>bump(Q(BigInt(i),100n))).every(x=>cmp(x.value,z)>=0&&cmp(x.value,o)<=0&&cmp(x.derivative,Q(-6n))>=0&&cmp(x.derivative,Q(6n))<=0));T("interval cover",()=>{const a=intervals(7);return eq(a[0].a,Q(1n,4n))&&eq(a[6].b,Q(3n,4n))&&a.slice(1).every((x,i)=>eq(x.a,a[i].b))});T("plateau width",()=>{const a=intervals(5)[2];return eq(sub(a.plateauB,a.plateauA),Q(1n,20n))});T("variance",()=>eq(budget(beta,L,1n,l,u,z,q).varianceLower,Q(99n,40000n)));T("good field",()=>eq(budget(Q(10n),L,1n,l,u,z,q).lambda,Q(27n)));T("zero beta field",()=>eq(budget(z,L,1n,l,u,z,q).lambda,Q(3n)));T("energy formula",()=>eq(budget(Q(10n),L,1n,l,u,z,q).energyUpper,Q(64n,75n)));T("bad cost",()=>eq(budget(Q(10n),L,1n,l,u,Q(1n,1000n),q).energyUpper,Q(464n,375n)));T("square law",()=>{const a=budget(beta,L,1n,l,u,z,q),b=budget(beta,L,3n,l,u,z,q);return eq(b.rayleighUpper,mul(Q(9n),a.rayleighUpper))});T("count below one",()=>budget(beta,L,2n,l,u,z,q).positiveEigenvalueCountLowerBelowOne===2n);T("strict count guard",()=>budget(Q(10n),L,1n,l,u,z,q).positiveEigenvalueCountLowerBelowOne===0n);T("union clipping",()=>eq(budget(beta,L,1n,l,u,z,o).qeff,q));T("zero denominator",()=>budget(beta,L,1n,o,Q(2n),z,o).rayleighUpper===null);T("max count",()=>{const a=maxCount(beta,L,l,u,z,q,Q(1n,2n));return a.count>0n&&cmp(mul(Q(a.count*a.count),a.rate),a.target)<=0&&cmp(mul(Q((a.count+1n)**2n),a.rate),a.target)>0});T("scope flags",()=>!budget(beta,L,1n,l,u,z,q).physicalGapCertified&&budget(beta,L,1n,l,u,z,q).probabilityInputsRequireIndependentCertification);T("invalid",()=>[()=>budget(beta,3n,1n,l,u,z,q),()=>budget(beta,L,0n,l,u,z,q),()=>budget(beta,L,1n,z,u,z,q),()=>budget(beta,L,1n,u,l,z,q),()=>budget(beta,L,1n,l,u,z,z),()=>maxCount(beta,L,l,u,z,q,o)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,bump,intervals,maxCount,audit};

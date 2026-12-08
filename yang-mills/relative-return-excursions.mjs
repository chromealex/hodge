function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

function sqrtUpper(v,bits=40n){v=unit(v);if(typeof bits!=="bigint"||bits<1n||bits>128n)throw Error("precision 1..128");if(!v[0])return Q(0n);let lo=0n,hi=1n<<bits;const D=hi;while(hi-lo>1n){const m=(lo+hi)/2n;if(m*m*v[1]>=v[0]*D*D)hi=m;else lo=m}return min(Q(hi,D),div(add(Q(1n),v),Q(2n)))}

function budget(p,gamma,a,B=1n,n=0n){p=unit(p);gamma=unit(gamma);a=nn(a);if(cmp(p,Q(1n))>=0||!a[0]||typeof B!=="bigint"||B<1n||typeof n!=="bigint"||n<0n||n>4096n)throw Error("p<1,a>0,B>=1,0<=n<=4096");const o=Q(1n),z=Q(0n),eta=sub(o,p),s=sub(div(o,pow(eta,2n)),o),margin=max(z,sub(o,s)),root=sqrtUpper(p),lower=mul(sub(o,root),gamma),upper=margin[0]?min(o,div(gamma,margin)):o;
 const tail=mul(pow(p,n+1n),add(div(Q(n+2n),eta),div(p,pow(eta,2n))));
 return {p,gamma,a,B,n,eta,excursionRelativeUpper:s,censorRelativeLower:margin,tailRelativeUpper:tail,fullGapLower:lower,fullGapUpper:upper,physicalGapLower:div(lower,mul(a,Q(B))),relativeComparisonInformative:margin[0]>0n,conditionalOnGoodGap:true,weakCouplingMassGapEstablished:false}}

function level(p,d){p=unit(p);d=unit(d);const o=Q(1n),eta=sub(o,p);if(cmp(p,o)>=0)throw Error("p<1");if(cmp(d,eta)>=0)return {p,d,eta,informative:false,traceLevelUpper:null,relativeFactor:null};const factor=div(sub(o,d),sub(eta,d));return {p,d,eta,informative:true,traceLevelUpper:mul(d,factor),relativeFactor:factor,censoredLevelUpper:mul(d,factor)}}

function matrixAudit(){const z=Q(0n),o=Q(1n),u=[Q(9n,20n),Q(9n,20n),Q(1n,10n)],r=Q(2n,5n),p=Q(1n,8n),P=u.map((_,i)=>u.map((v,j)=>i<2&&j<2?add(v,mul(r,Q(i===j?1n:-1n,2n))):v));const P2=P.map(row=>u.map((_,j)=>row.reduce((s,x,k)=>add(s,mul(x,P[k][j])),z))),bridge=P.map((row,i)=>u.map((_,j)=>div(mul(row[2],P[2][j]),P2[i][j]))),bridgeOK=bridge.every(row=>row.every(x=>cmp(x,p)<=0));const R=P[2][2],eta=sub(o,R),J=P.slice(0,2).map((row,i)=>row.slice(0,2).map((v,j)=>add(v,div(mul(P[i][2],P[2][j]),eta)))),f=[o,Q(-1n),z],inner=(x,y)=>x.reduce((s,v,i)=>add(s,mul(u[i],mul(v,y[i]))),z),apply=(A,x)=>A.map(row=>row.reduce((s,v,j)=>add(s,mul(v,x[j])),z)),g=f.slice(0,2),norm=inner(f,f),qfull=div(sub(norm,inner(f,apply(P,f))),norm),qtrace=div(sub(norm,inner(g,apply(J,g))),norm),qcensor=sub(qtrace,u[2]),b=budget(p,qcensor,o,1n,2n),exc=sub(qtrace,qcensor);
 const path=[];for(let k=1n;k<=5n;k++){const w=mul(mul(P[0][2],pow(R,k-1n)),P[2][1]);path.push({k,w,upper:pow(p,k)})}
 return {bridgeOK,positiveRows:P.every(row=>row.every(x=>x[0]>0n)&&cmp(row.reduce(add,z),o)===0),reversible:P.every((row,i)=>row.every((v,j)=>cmp(mul(u[i],v),mul(u[j],P[j][i]))===0)),traceRows:J.every(row=>cmp(row.reduce(add,z),o)===0),qfull,qtrace,qcensor,exc,identity:cmp(qfull,qtrace)===0&&cmp(qtrace,Q(3n,5n))===0,relative:cmp(exc,mul(b.excursionRelativeUpper,qtrace))<=0,gap:cmp(b.fullGapLower,qfull)<=0&&cmp(qfull,b.fullGapUpper)<=0,level:cmp(qtrace,level(p,qfull).traceLevelUpper)<=0,path}
}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),p=Q(1n,16n),g=Q(1n,10n),a=Q(1n,1000n);T("zero",()=>{const b=budget(z,g,a);return eq(b.excursionRelativeUpper,z)&&eq(b.fullGapLower,g)&&eq(b.fullGapUpper,g)});T("series",()=>eq(budget(p,g,a).excursionRelativeUpper,Q(31n,225n)));T("margin",()=>eq(budget(p,g,a).censorRelativeLower,Q(194n,225n)));T("relative lower",()=>eq(budget(p,g,a).fullGapLower,Q(3n,40n)));T("relative upper",()=>eq(budget(p,g,a).fullGapUpper,Q(45n,388n)));T("physical",()=>eq(budget(p,g,a,2n).physicalGapLower,Q(75n,2n)));T("tail at zero",()=>eq(budget(p,g,a,1n,0n).tailRelativeUpper,budget(p,g,a).excursionRelativeUpper));T("tail exact series",()=>{const b=budget(p,g,a,1n,3n),s=[1n,2n,3n].reduce((x,k)=>add(x,mul(Q(k+1n),pow(p,k))),z);return eq(add(s,b.tailRelativeUpper),b.excursionRelativeUpper)});T("tail improves",()=>cmp(budget(p,g,a,1n,4n).tailRelativeUpper,budget(p,g,a,1n,3n).tailRelativeUpper)<0);T("large p trivial upper",()=>!budget(Q(1n,2n),g,a).relativeComparisonInformative&&eq(budget(Q(1n,2n),g,a).fullGapUpper,o));T("level formula",()=>eq(level(p,Q(1n,4n)).relativeFactor,Q(12n,11n)));T("zero level",()=>eq(level(p,z).traceLevelUpper,z));T("level guard",()=>!level(p,Q(15n,16n)).informative);T("sqrt outward",()=>cmp(pow(sqrtUpper(Q(2n,7n)),2n),Q(2n,7n))>=0);T("actual model bridge",()=>matrixAudit().bridgeOK);T("actual model trace",()=>{const b=matrixAudit();return b.positiveRows&&b.reversible&&b.traceRows&&b.identity});T("actual model comparisons",()=>{const b=matrixAudit();return b.relative&&b.gap&&b.level});T("path weights",()=>matrixAudit().path.every(x=>cmp(x.w,x.upper)<=0));T("flags",()=>!budget(p,g,a).weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(o,g,a),()=>budget(p,g,z),()=>budget(p,g,a,0n),()=>budget(p,g,a,1n,-1n),()=>level(o,g),()=>sqrtUpper(g,0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,level,matrixAudit,audit};

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function series(q){return sub(div(add(Q(1n),q),pow(sub(Q(1n),q),3n)),Q(1n))}

function budget(beta,groups,r){beta=nn(beta);r=nn(r);const o=Q(1n),z=Q(0n);if(!r[0]||cmp(r,o)>0||!Array.isArray(groups)||!groups.length||groups.length>10000)throw Error("band in (0,1], nonempty groups");let S=z,T=z,k=0n,valid=true;const details=groups.map(g=>{if(!Array.isArray(g)||g.length!==2||g.some(x=>typeof x!=="bigint"||x<1n))throw Error("[positive buffer length, positive count]");const [m,c]=g,x=div(Q(m),add(mul(Q(4n),beta),Q(2n))),bits=x[0]/x[1],cap=bits>4096n?4096n:bits,q=beta[0]===0n?z:Q(1n,1n<<cap);k+=c;if(cmp(q,o)>=0){valid=false;return {m,c,bits,cap,q,epsilon:null,chiSquared:null}}const e=series(q),t=series(pow(q,2n));S=add(S,mul(Q(c),e));T=add(T,mul(Q(c),t));return {m,c,bits,cap,q,epsilon:e,chiSquared:t}});
 if(!valid||cmp(S,o)>=0||cmp(T,o)>=0)return {beta,r,k,details,S:valid?S:null,T:valid?T:null,posteriorDensityLower:null,posteriorDensityUpper:null,conditionalCorrelationSquaredUpper:o,physicalOverlapSquaredUpper:o,informative:false,fullPhysicalGapCertified:false};
 const A=sub(o,S),B=div(o,A),X=div(T,sub(o,T)),v=min(o,div(X,A));return {beta,r,k,details,S,T,jointDensityLower:A,jointDensityUpper:B,jointChiSquaredUpper:X,posteriorDensityLower:pow(A,2n),posteriorDensityUpper:pow(B,2n),conditionalCorrelationSquaredUpper:v,physicalOverlapSquaredUpper:min(o,div(v,pow(r,2n))),informative:cmp(v,o)<0,fullPhysicalGapCertified:false}}

function segmentPlan(beta,L,b,reveal,r){if(!Array.isArray(L)||!Array.isArray(b)||!Array.isArray(reveal)||L.length!==3||b.length!==3||reveal.length!==3||L.some((x,i)=>typeof x!=="bigint"||typeof b[i]!=="bigint"||typeof reveal[i]!=="bigint"||b[i]<8n||x<b[i]||reveal[i]<0n||reveal[i]>=(b[i]-2n)/6n))throw Error("three axes, 8<=block<=extent, reveal less than guaranteed selection");const groups=L.map((x,i)=>[(b[i]-2n)/6n-reveal[i],x/b[i]*L.reduce((p,y,j)=>j===i?p:p*y,1n)]);return {...budget(beta,groups,r),L,b,reveal,guaranteedBufferPerAxis:groups.map(g=>g[0]),segmentCountPerAxis:groups.map(g=>g[1])}}

function color(x,L){if(x===L-1){const p=(L-2)%6;return p===1?2:1}return x%6}

function geometry(L,b){if(!Array.isArray(L)||!Array.isArray(b)||L.length!==3||b.length!==3||L.some((x,i)=>!Number.isSafeInteger(x)||!Number.isSafeInteger(b[i])||x>24||b[i]<8||x<b[i]))throw Error("geometry 8<=block<=extent<=24");const V=L.reduce((x,y)=>x*y,1),str=[1,L[0],L[0]*L[1]],coord=(v,i)=>Math.floor(v/str[i])%L[i],step=(v,i)=>v+(coord(v,i)===L[i]-1?1-L[i]:1)*str[i],edge=(v,i)=>3*v+i,c=v=>[0,1,2].reduce((a,i)=>a+color(coord(v,i),L[i]),0)%6,selected=new Set(),covered=new Set(),counts=[0,0,0],mins=[Infinity,Infinity,Infinity];let segments=0;
 for(let i=0;i<3;i++){const [j,k]=[0,1,2].filter(a=>a!==i),n=Math.floor(L[i]/b[i]);for(let y=0;y<L[j];y++)for(let z=0;z<L[k];z++){const base=y*str[j]+z*str[k];for(let s=0;s<n;s++){let m=0;const end=s===n-1?L[i]:(s+1)*b[i];for(let x=s*b[i];x<end;x++){const v=base+x*str[i],e=edge(v,i);if(covered.has(e))throw Error("segments overlap");covered.add(e);if(x<=L[i]-3&&c(v)===2*i){if(c(step(v,i))!==2*i+1)throw Error("endpoint color");selected.add(e);m++}}if(m<Math.floor((b[i]-2)/6))throw Error("buffer lower");mins[i]=Math.min(mins[i],m);counts[i]++;segments++}}}
 if(covered.size!==3*V)throw Error("not a partition");let faces=0;for(let v=0;v<V;v++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const f=[edge(v,i),edge(step(v,i),j),edge(step(v,j),i),edge(v,j)];if(f.filter(e=>selected.has(e)).length>1)throw Error("plaquette conflict");faces++}return {L,b,V,faces,segments,counts,mins,selectedCount:selected.size,verified:true}}

function binaryAudit(){const o=Q(1n),a=Q(1n,4n),h=Q(1n,2n),A=sub(o,a),B=add(o,a);const p=[Q(1n,3n),Q(2n,3n)],states=[-1n,1n];let valid=true;for(const x of states){const row=states.map(y=>add(o,mul(Q(x*y),a))),density=add(mul(p[0],row[0]),mul(p[1],row[1]));for(let j=0;j<2;j++){const ratio=div(row[j],density);if(cmp(ratio,div(A,B))<0||cmp(ratio,div(B,A))>0)valid=false}const norm=add(mul(p[0],div(row[0],density)),mul(p[1],div(row[1],density)));if(cmp(norm,o)!==0)valid=false}return {posteriorRatioVerified:valid,referencePrior:p,epsilon:a}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),h=Q(1n,2n),beta=Q(100n),m=3216n;T("cycle color valid",()=>Array.from({length:17},(_,j)=>j+8).every(L=>Array.from({length:L},(_,i)=>color(i,L)!==color((i+1)%L,L)).every(Boolean)));T("minimum geometry",()=>geometry([8,8,8],[8,8,8]).verified);T("odd geometry",()=>geometry([9,11,13],[8,8,8]).verified);T("multiple segments",()=>geometry([19,20,21],[8,9,10]).verified);T("mixed segment counts",()=>{const a=geometry([19,20,21],[8,9,10]);return a.counts[0]===840&&a.counts[1]===798&&a.counts[2]===760});T("zero coupling",()=>eq(budget(z,[[1n,1000000000n]],o).physicalOverlapSquaredUpper,z));T("short buffer",()=>!budget(beta,[[1n,1n]],o).informative);T("density lower",()=>{const a=budget(beta,[[m,2n]],o);return eq(a.posteriorDensityLower,pow(sub(o,a.S),2n))});T("density reciprocal",()=>{const a=budget(beta,[[m,2n]],o);return eq(mul(a.posteriorDensityLower,a.posteriorDensityUpper),o)});T("projection scaling",()=>{const a=budget(beta,[[m,2n]],h);return eq(a.physicalOverlapSquaredUpper,min(o,mul(Q(4n),a.conditionalCorrelationSquaredUpper)))});T("increasing buffer helps",()=>cmp(budget(beta,[[2n*m,2n]],o).conditionalCorrelationSquaredUpper,budget(beta,[[m,2n]],o).conditionalCorrelationSquaredUpper)<0);T("growing family worsens",()=>cmp(budget(beta,[[m,3n]],o).conditionalCorrelationSquaredUpper,budget(beta,[[m,2n]],o).conditionalCorrelationSquaredUpper)>0);T("large family guarded",()=>!budget(beta,[[m,1000000n]],o).informative);T("huge exponent guarded",()=>budget(beta,[[10n**20n,1n]],o).details[0].cap===4096n);T("group equality",()=>eq(budget(beta,[[m,2n]],o).physicalOverlapSquaredUpper,budget(beta,[[m,1n],[m,1n]],o).physicalOverlapSquaredUpper));T("reveal reserve",()=>{const a=segmentPlan(beta,[100000n,100000n,100000n],[100000n,100000n,100000n],[1n,2n,3n],o);return a.guaranteedBufferPerAxis[0]===16665n&&a.guaranteedBufferPerAxis[2]===16663n});T("all axis family size",()=>segmentPlan(beta,[100n,100n,100n],[10n,20n,25n],[0n,0n,0n],o).k===190000n);T("posterior ratio binary",()=>binaryAudit().posteriorRatioVerified);T("scope flags",()=>!budget(beta,[[m,2n]],o).fullPhysicalGapCertified);T("validation",()=>[()=>budget(beta,[],o),()=>budget(beta,[[0n,1n]],o),()=>budget(beta,[[m,0n]],o),()=>budget(beta,[[m,1n]],z),()=>segmentPlan(beta,[8n,8n,8n],[8n,8n,8n],[1n,0n,0n],o),()=>geometry([7,8,8],[8,8,8])].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,segmentPlan,color,geometry,binaryAudit,audit};

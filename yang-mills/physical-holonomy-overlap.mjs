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

function count(n){if(typeof n!=="bigint"||n<1n)throw Error("positive count");return n}

function seriesUpper(q){q=nn(q);if(cmp(q,Q(1n))>=0)throw Error("q<1");return sub(div(add(Q(1n),q),pow(sub(Q(1n),q),3n)),Q(1n))}

function modeDamping(beta,n){beta=nn(beta);count(n);return {D:div(Q(n*(n+2n)),add(mul(Q(12n),beta),Q(2n*n+1n))),linear:div(Q(n),add(mul(Q(4n),beta),Q(2n)))}}

function budget(beta,m,r){beta=nn(beta);count(m);r=nn(r);const one=Q(1n),zero=Q(0n);if(!r[0]||cmp(r,one)>0)throw Error("0<r<=1");const x=div(Q(m),add(mul(Q(4n),beta),Q(2n))),bits=x[0]/x[1],effective=bits>4096n?4096n:bits;
 const q=beta[0]===0n?zero:Q(1n,1n<<effective),eps=cmp(q,one)<0?seriesUpper(q):null;
 if(eps===null||cmp(eps,one)>=0)return {beta,m,r,bits,effective,q,epsilonUpper:eps,haarDensityLower:null,transferNormSquaredUpper:one,lowBandOverlapSquaredUpper:one,deficitLower:zero,informative:false,fullPhysicalGapCertified:false};
 const varianceNorm=min(one,min(div(pow(eps,2n),sub(one,eps)),div(mul(Q(2n),eps),add(one,eps)))),band=min(one,div(varianceNorm,pow(r,2n)));
 // Since P is positive, <f,P f> <= ||f|| ||P f||. The second-moment inequality implies the simpler linear lower (1-v)/2.
 return {beta,m,r,bits,effective,q,epsilonUpper:eps,haarDensityLower:sub(one,eps),haarDensityUpper:add(one,eps),transferNormSquaredUpper:varianceNorm,lowBandOverlapSquaredUpper:band,deficitLower:div(sub(one,varianceNorm),Q(2n)),informative:cmp(varianceNorm,one)<0,fullPhysicalGapCertified:false};
}

function simpleLoopBudget(beta,length,r){count(length);return {...budget(beta,(length+12n)/13n,r),length,selection:"greedy 13-color independent subset, once-traversed distinct spatial links"}}

function straightGeometry(L){if(!Number.isSafeInteger(L)||L<4||L>10)throw Error("implemented isotropic L=4..10");const V=L**3,st=[1,L,L*L],coord=(v,i)=>Math.floor(v/st[i])%L,step=(v,i)=>v+(coord(v,i)===L-1?1-L:1)*st[i],edge=(v,i)=>3*v+i;const loops=Array.from({length:3},(_,i)=>{let v=0;const es=[];for(let j=0;j<L;j++){es.push(edge(v,i));v=step(v,i)}if(v!==0)throw Error("loop not closed");return es});const sets=loops.map(es=>new Set(es)),adj=Array.from({length:3*V},()=>new Set());for(let v=0;v<V;v++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const f=[edge(v,i),edge(step(v,i),j),edge(step(v,j),i),edge(v,j)];for(const s of sets)if(f.filter(e=>s.has(e)).length>1)throw Error("straight loop conflict");for(const a of f)for(const b of f)if(a!==b)adj[a].add(b)}const degree=Math.max(...adj.map(s=>s.size));if(degree>12)throw Error("conflict degree");return {L,V,loops,degree,verified:true}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),h=Q(1n,2n),beta=Q(100n);T("series zero",()=>eq(seriesUpper(z),z));T("series 1/16",()=>eq(seriesUpper(Q(1n,16n)),Q(977n,3375n)));T("linear damping for all sampled labels",()=>[Q(0n),Q(1n,100n),Q(1n),Q(1000n)].every(b=>Array.from({length:100},(_,i)=>modeDamping(b,BigInt(i+1))).every(a=>cmp(a.D,a.linear)>=0)));T("zero coupling exact Haar",()=>{const a=budget(z,1n,o);return eq(a.epsilonUpper,z)&&eq(a.transferNormSquaredUpper,z)});T("short loop honest trivial",()=>!budget(beta,1n,o).informative);T("one bit not sufficient",()=>!budget(beta,402n,o).informative);T("four bits",()=>{const a=budget(beta,1608n,o);return a.bits===4n&&eq(a.epsilonUpper,Q(977n,3375n))&&a.informative});T("squared conditional expectation",()=>{const a=budget(beta,1608n,o);return eq(a.transferNormSquaredUpper,div(pow(a.epsilonUpper,2n),sub(o,a.epsilonUpper)))});T("spectral band norm",()=>{const a=budget(beta,1608n,h);return eq(a.lowBandOverlapSquaredUpper,min(o,mul(Q(4n),a.transferNormSquaredUpper)))});T("vacuum removed qualifier",()=>!budget(beta,1608n,o).fullPhysicalGapCertified);T("increasing length improves",()=>cmp(budget(beta,3216n,o).lowBandOverlapSquaredUpper,budget(beta,1608n,o).lowBandOverlapSquaredUpper)<0);T("large beta fixed length worsens",()=>cmp(budget(Q(200n),1608n,o).lowBandOverlapSquaredUpper,budget(beta,1608n,o).lowBandOverlapSquaredUpper)>0);T("large symbolic exponent safe",()=>{const a=budget(beta,10n**20n,o);return a.bits>4096n&&a.effective===4096n&&cmp(a.lowBandOverlapSquaredUpper,Q(1n,1000000000n))<0});T("geometry L4",()=>straightGeometry(4).verified);T("geometry L5",()=>straightGeometry(5).verified);T("geometry degree",()=>straightGeometry(4).degree===12);T("color selection ceiling",()=>simpleLoopBudget(beta,27n,o).m===3n);T("density comparison",()=>{const a=budget(beta,1608n,o);return eq(a.haarDensityLower,Q(2398n,3375n))&&eq(a.haarDensityUpper,Q(4352n,3375n))});T("deficit positive",()=>cmp(budget(beta,1608n,o).deficitLower,z)>0);T("validation",()=>[()=>budget(Q(-1n),1n,o),()=>budget(beta,0n,o),()=>budget(beta,1n,z),()=>budget(beta,1n,Q(2n)),()=>seriesUpper(o),()=>straightGeometry(3)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {seriesUpper,modeDamping,budget,simpleLoopBudget,straightGeometry,audit};

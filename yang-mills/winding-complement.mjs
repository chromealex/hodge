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

function shapeCheck(shape){if(!Array.isArray(shape)||shape.length!==4||shape.some(x=>typeof x!=="bigint"||x<4n))throw Error("four extents >=4");return shape}

function maskCheck(mask){if(!Number.isSafeInteger(mask)||mask<1||mask>15)throw Error("nontrivial mask 1..15");return mask}

function budget(beta,shape,mask,q,p){beta=nn(beta);shapeCheck(shape);maskCheck(mask);q=nn(q);p=nn(p);const one=Q(1n);if(cmp(q,one)>0||cmp(p,one)>0)throw Error("probability <=1");const length=shape.reduce((a,x,i)=>a+((mask&(1<<i))?x:0n),0n),lambda=max(Q(3n),sub(mul(Q(3n),beta),Q(3n))),varianceLower=sub(one,q),energyUpper=mul(Q(9n*length),min(div(q,Q(3n)),add(div(q,lambda),div(p,Q(3n))))),rayleighUpper=varianceLower[0]?min(Q(length),div(energyUpper,varianceLower)):null;return {beta,shape,mask,length,q,p,lambda,varianceLower,energyUpper,rayleighUpper,belowRateOneCertified:rayleighUpper!==null&&cmp(rayleighUpper,one)<0,probabilityInputsRequireIndependentCertification:true,physicalGapCertified:false}}

function plateau(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational");x=Q(...x);if(cmp(x,Q(-1n))<0||cmp(x,Q(1n))>0)throw Error("trace in [-1,1]");if(cmp(x,Q(1n,2n))>=0)return {value:Q(1n),derivative:Q(0n)};if(cmp(x,Q(-1n,2n))<=0)return {value:Q(-1n),derivative:Q(0n)};const x2=mul(x,x);return {value:sub(mul(Q(3n),x),mul(Q(4n),mul(x2,x))),derivative:sub(Q(3n),mul(Q(12n),x2))}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>8)throw Error("implemented geometry 4..8");const V=L**4,st=[1,L,L*L,L**3],coord=(v,i)=>Math.floor(v/st[i])%L,step=(v,i)=>v+(coord(v,i)===L-1?1-L:1)*st[i],edge=(v,i)=>4*v+i,plane=(e,i,k)=>e%4===i&&coord(Math.floor(e/4),i)===k;let faces=0;for(let v=0;v<V;v++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const f=[edge(v,i),edge(step(v,i),j),edge(step(v,j),i),edge(v,j)];for(let a=0;a<4;a++)for(let k=0;k<L;k++)if(f.filter(e=>plane(e,a,k)).length%2)throw Error("plaquette parity");faces++}for(let a=0;a<4;a++)for(let k=0;k<L;k++)for(let v=0;v<V;v++)for(let i=0;i<4;i++){const e=edge(v,i),u=step(v,i),layer=(k+1)%L;const gauge=(coord(v,a)===layer)!==(coord(u,a)===layer),planes=plane(e,a,k)||plane(e,a,layer);if(gauge!==planes)throw Error("adjacent planes gauge relation")}const loops=Array.from({length:4},(_,i)=>{let v=0;const es=[];for(let j=0;j<L;j++){es.push(edge(v,i));v=step(v,i)}if(v!==0)throw Error("loop closure");return es});if(new Set(loops.flat()).size!==4*L)throw Error("loop disjointness");for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<L;k++)if(loops[i].filter(e=>plane(e,j,k)).length%2!==Number(i===j))throw Error("loop parity");return {L,V,faces,loops,verified:true}}

function sectorOrthogonality(a,b){if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<0||a>15||b<0||b>15)throw Error("mask 0..15");let s=0;for(let t=0;t<16;t++){let m=(a^b)&t,k=0;while(m){m&=m-1;k++}s+=k%2?-1:1}return Q(BigInt(s),16n)}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),shape=[4n,4n,4n,4n];T("plateau right",()=>eq(plateau(Q(1n,2n)).value,o)&&eq(plateau(Q(1n,2n)).derivative,z));T("plateau left",()=>eq(plateau(Q(-1n,2n)).value,Q(-1n)));T("plateau origin",()=>eq(plateau(z).derivative,Q(3n)));T("plateau odd",()=>eq(plateau(Q(-1n,4n)).value,Q(-11n,16n)));T("plateau derivative",()=>eq(plateau(Q(1n,4n)).derivative,Q(9n,4n)));T("geometry L4",()=>geometry(4).verified);T("geometry L5",()=>geometry(5).verified);T("all sixteen characters orthogonal",()=>Array.from({length:16},(_,a)=>Array.from({length:16},(_,b)=>eq(sectorOrthogonality(a,b),Q(BigInt(a===b))))).flat().every(Boolean));T("mask length",()=>budget(Q(10n),[4n,5n,6n,7n],5,z,z).length===10n);T("variance",()=>eq(budget(Q(10n),shape,1,Q(1n,4n),z).varianceLower,Q(3n,4n)));T("good field coefficient",()=>eq(budget(Q(10n),shape,1,z,z).lambda,Q(27n)));T("global Poincare coefficient",()=>eq(budget(z,shape,1,z,z).lambda,Q(3n)));T("energy formula",()=>eq(budget(Q(10n),shape,1,Q(1n,4n),z).energyUpper,Q(1n,3n)));T("bad staple cost",()=>eq(budget(Q(10n),shape,1,Q(1n,4n),Q(1n,100n)).energyUpper,Q(34n,75n)));T("quotient",()=>eq(budget(Q(10n),shape,1,Q(1n,4n),z).rayleighUpper,Q(4n,9n)));T("strict below one",()=>budget(Q(10n),shape,1,Q(1n,4n),z).belowRateOneCertified);T("trivial denominator guarded",()=>budget(Q(10n),shape,1,o,z).rayleighUpper===null);T("zero bad no q",()=>eq(budget(Q(10n),shape,15,z,z).rayleighUpper,z));T("scope flags",()=>!budget(Q(10n),shape,1,z,z).physicalGapCertified&&budget(Q(10n),shape,1,z,z).probabilityInputsRequireIndependentCertification);T("validation",()=>[()=>budget(Q(-1n),shape,1,z,z),()=>budget(o,shape,0,z,z),()=>budget(o,shape,16,z,z),()=>budget(o,shape,1,Q(2n),z),()=>geometry(3),()=>plateau(Q(2n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,plateau,geometry,sectorOrthogonality,audit};

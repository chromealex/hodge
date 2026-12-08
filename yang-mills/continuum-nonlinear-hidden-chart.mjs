function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function cap(x){return cmp(x,Q(1n))>0?Q(1n):x}

function local(b,delta){if(typeof b!=="bigint"||b<2n)throw Error("b>=2");const radius=Q(1n,512n*b*b);delta=delta===undefined?radius:nn(delta);const error=mul(Q(49n*b*b,2n),delta),absorption=mul(Q(8n),error),meanLower=sub(Q(1n),mul(Q(7n*b),delta)),valid=cmp(delta,radius)<=0;return {b,delta,radius,pathLengthUpper:7n*b,incidenceUpper:7n*b**3n,meanLower,normalizedLinearError:error,absorption,curvatureError:mul(Q(8n),delta),nonlinearActionRayleighLower:valid?Q(1n,520n*b*b):null,valid,scope:"logarithmic chart with linear divergence zero and actual coarse links identity; not arbitrary backgrounds or posterior",actualPosteriorBoundCertified:false,physicalGapCertified:false}}

function smallMean(b,defect,eta){if(typeof b!=="bigint"||b<2n)throw Error("b>=2");defect=nn(defect);eta=nn(eta);if(!eta[0]||cmp(eta,Q(1n))>0||cmp(defect,Q(2n))>0)throw Error("0<eta<=1, defect<=2");const faces=2n*b*(b-1n),raw=div(mul(Q(faces*faces),defect),eta);return {b,defect,eta,stripFaceUpper:faces,rawProbabilityUpper:raw,probabilityUpper:cap(raw),nontrivial:cmp(raw,Q(1n))<0,scope:"one observed link under a law with the supplied uniform plaquette expectation bound"}}

function index(x,L){return x.reduce((s,v,j)=>s+((v%L+L)%L)*L**j,0)}

function coords(i,L){return [i%L,Math.floor(i/L)%L,Math.floor(i/(L*L))]}

function geometry(b,m){if(!Number.isSafeInteger(b)||b<2||b>8||!Number.isSafeInteger(m)||m<2||m>3)throw Error("small geometry");const L=b*m,counts=new Uint32Array(3*L**3);let longest=0,area=0;function tree(x,u){const out=[];let y=x.slice();for(let j=0;j<3;j++)for(let k=0;k<u[j];k++){out.push(3*index(y,L)+j);y[j]++}return out}for(let X=0;X<m**3;X++)for(let mu=0;mu<3;mu++){const base=coords(X,m).map(v=>v*b),next=base.map((v,j)=>v+(j===mu?b:0));for(let i=0;i<b**3;i++){const u=coords(i,b),mid=base.map((v,j)=>v+u[j]),edges=tree(base,u);for(let k=0;k<b;k++){edges.push(3*index(mid,L)+mu);mid[mu]++}edges.push(...tree(next,u).reverse());for(const e of edges)counts[e]++;longest=Math.max(longest,edges.length);area=Math.max(area,b*u.reduce((s,v,j)=>s+(j===mu?0:v),0))}}const peak=counts.reduce((s,v)=>Math.max(s,v),0);return {b,m,longest,peak,area,verified:longest<=7*b&&peak<=7*b**3&&area<=2*b*(b-1)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;for(const b of [2n,3n,8n,128n,100000n]){const v=local(b);T("absorption "+b,()=>cmp(v.absorption,Q(1n,2n))<0&&cmp(v.meanLower,Q(1n,2n))>0);T("curvature "+b,()=>cmp(mul(v.curvatureError,v.curvatureError),Q(1n,260n*b*b))<=0)}for(const [b,m] of [[2,2],[2,3],[3,2],[4,2],[8,2]])T("geometry "+b+"/"+m,()=>geometry(b,m).verified);T("exact radius",()=>eq(local(8n).nonlinearActionRayleighLower,Q(1n,33280n)));T("out of chart",()=>!local(8n,Q(1n,100n)).valid);T("small mean",()=>eq(smallMean(2n,Q(1n,100n),Q(1n,2n)).probabilityUpper,Q(8n,25n)));T("vacuous large block",()=>!smallMean(128n,Q(1n,100n),Q(1n,2n)).nontrivial);T("scope flags",()=>!local(8n).actualPosteriorBoundCertified&&!local(8n).physicalGapCertified);T("invalid",()=>[()=>local(1n),()=>smallMean(2n,Q(1n),Q(0n)),()=>geometry(9,2)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {local,smallMean,geometry,audit};

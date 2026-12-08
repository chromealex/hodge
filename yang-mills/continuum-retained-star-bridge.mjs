function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function pos(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<=0n||x[1]<=0n)throw Error("positive rational");return Q(...x)}

function budget(gamma,a,E){gamma=pos(gamma);a=pos(a);E=pos(E);const d=108n,K=436n,c=add(Q(2n),mul(Q(72n*K),add(Q(1n),div(Q(d*d),gamma)))),s=mul(mul(a,E),mul(a,E)),den=sub(Q(1n),mul(Q(2n+72n*K),s));return {d,K,gamma,a,E,varianceBudget:c,dimensionlessDeficitSquaredLower:div(Q(1n),c),physicalMassSquaredLower:div(Q(1n),mul(c,mul(a,a))),targetGamma:den[0]>0n?div(mul(Q(72n*K*d*d),s),den):null,scope:"conditional on actual retained cyclic invariant heatbath gap, no local density-ratio loss",actualRetainedGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function geometry(b,M,T){if(!Number.isSafeInteger(b)||b<4||b%2||b>8||!Number.isSafeInteger(M)||M<2||M>3||!Number.isSafeInteger(T)||T<8||T%4||T>12)throw Error("small geometry");const L=b*M,V=L**3*T,coords=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)%L,Math.floor(i/L**3)],ix=x=>((((x[3]%T+T)%T)*L+(x[2]%L+L)%L)*L+(x[1]%L+L)%L)*L+(x[0]%L+L)%L,edge=(x,m)=>4*ix(x)+m,shift=(x,m)=>x.map((v,j)=>v+(j===m?1:0)),F=new Set(),faces=[],neighbors=new Map(),adj=new Map();for(let i=0;i<V;i++){const [x,y,z,t]=coords(i);if(y%b>=2&&y%2===0&&z%2===0&&x%2===t%2)F.add(4*i)}for(let i=0;i<4*V;i++)if(F.has(i))neighbors.set(i,new Set());else adj.set(i,new Set());function clique(s){const a=[...s];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){adj.get(a[i]).add(a[j]);adj.get(a[j]).add(a[i])}}for(let i=0;i<V;i++){const x=coords(i);for(let m=0;m<4;m++)for(let n=m+1;n<4;n++){const es=[edge(x,m),edge(shift(x,m),n),edge(shift(x,n),m),edge(x,n)],hit=es.filter(e=>F.has(e));if(hit.length>1)throw Error("deleted not independent");faces.push(es);if(!hit.length)clique(es);else for(const e of es)if(e!==hit[0])neighbors.get(hit[0]).add(e)}}for(const s of neighbors.values())clique(s);let degree=0,local=true;const c=new Map(),tbase=e=>coords(Math.floor(e/4))[3],dist=(t,u)=>Math.min((t-u+T)%T,(u-t+T)%T);for(const [e,s] of adj){degree=Math.max(degree,s.size);const used=new Set([...s].filter(j=>c.has(j)).map(j=>c.get(j)));let k=0;while(used.has(k))k++;c.set(e,k)}let maxStar=0;const memberships=new Map();function mark(e,anchor){const key=4*c.get(anchor)+tbase(anchor)%4;if(!memberships.has(e))memberships.set(e,new Map());const m=memberships.get(e);if(m.has(key)&&m.get(key)!==anchor)throw Error("overlap");m.set(key,anchor)}for(const e of adj.keys())mark(e,e);for(const [f,s] of neighbors){maxStar=Math.max(maxStar,s.size);for(const e of s){mark(f,e);local&&=dist(tbase(e),tbase(f))<=1}}let independent=true;for(const face of faces){const seen=new Map();for(const e of face)for(const [key,anchor] of memberships.get(e)||[]){if(seen.has(key)&&seen.get(key)!==anchor)independent=false;seen.set(key,anchor)}}let maxColor=0;for(const k of c.values())maxColor=Math.max(maxColor,k+1);return {b,M,T,deleted:F.size,retained:adj.size,degree,maxStar,colors:maxColor,local,independent,verified:degree<=108&&maxStar<=18&&maxColor<=109&&local&&independent}}

function finiteAudit(){// Retained bits 0,1,2; hidden 3,4. Stars {0,3} and {2,4}.
const rows=Array.from({length:32},(_,m)=>{const x=Array.from({length:5},(_,i)=>(m>>i)&1),w=BigInt((1+x[0]+x[3])*(1+2*x[1]+x[3])*(1+x[1]+x[4])*(1+x[2]+2*x[4])),f=Q(BigInt((m*m+7*m)%23-11));return {x,w,f}}),W=rows.reduce((s,r)=>s+r.w,0n);
function groups(rs,idx){const g=new Map();for(const r of rs){const k=idx.map(i=>r.x[i]).join("");if(!g.has(k))g.set(k,[]);g.get(k).push(r)}return g}
function mean(rs){const w=rs.reduce((s,r)=>s+r.w,0n);return div(rs.reduce((s,r)=>add(s,mul(Q(r.w),r.f)),Q(0n)),Q(w))}
function residual(rs,idx){let out=Q(0n);for(const a of groups(rs,idx).values()){const m=mean(a);for(const r of a){const d=sub(r.f,m);out=add(out,mul(Q(r.w,W),mul(d,d)))}}return out}
const marg=[...groups(rows,[0,1,2]).values()].map(rs=>({x:rs[0].x,w:rs.reduce((s,r)=>s+r.w,0n),f:mean(rs)}));const margVar=residual(marg,[1]),starVar=residual(rows,[1]),singleStarMarg=residual(marg,[1,2]),singleStarFull=residual(rows,[1,2,4]);return {margVar,starVar,singleStarMarg,singleStarFull,verified:cmp(margVar,starVar)<=0&&cmp(singleStarMarg,singleStarFull)<=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("finite conditional star comparison",()=>finiteAudit().verified);for(const [b,M,t] of [[4,2,8],[6,2,8]])T("periodic star coloring "+b+"/"+M,()=>geometry(b,M,t).verified);const v=budget(Q(1n),Q(1n,100000000n),Q(1n));T("variance constant",()=>eq(v.varianceBudget,Q(2n+72n*436n*(108n**2n+1n))));T("squared gap budget",()=>eq(mul(v.dimensionlessDeficitSquaredLower,v.varianceBudget),Q(1n)));T("target inversion",()=>{const z=budget(v.targetGamma,v.a,v.E);return eq(z.physicalMassSquaredLower,Q(1n))});T("large physical target flagged",()=>budget(Q(1n),Q(1n),Q(1n)).targetGamma===null);T("gap input not certified",()=>!v.actualRetainedGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(0n),Q(1n),Q(1n)),()=>budget(Q(1n),Q(0n),Q(1n)),()=>geometry(3,2,8)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualRetainedGapCertified:false}}

export {budget,geometry,finiteAudit,audit};

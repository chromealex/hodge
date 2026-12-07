import { Q, add, sub, mul, div, cmp, pow, expUpper, besselSeries, fact, serialize } from "./two-plaquettes.mjs";

export function step(x,a,d=1){const y=[...x];y[a]+=d;return y}

export function face(x,a,b){if(!Array.isArray(x)||x.length!==4||x.some(v=>!Number.isSafeInteger(v))||!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>3||b>3||a===b)throw Error("invalid 4D face");if(a>b)[a,b]=[b,a];return {x:[...x],a,b}}

export function fk(f){return `${f.x.join(",")}:${f.a},${f.b}`}

export function ek(x,a){return `${x.join(",")}:${a}`}

export function vertices(f){const {x,a,b}=f;return [x,step(x,a),step(step(x,a),b),step(x,b)]}

export function edges(f){const {x,a,b}=f;return [ek(x,a),ek(step(x,a),b),ek(step(x,b),a),ek(x,b)]}

export function incident(e){const [s,d]=e.split(":"),x=s.split(",").map(Number),a=Number(d),out=[];for(let b=0;b<4;b++)if(a!==b)out.push(face(x,a,b),face(step(x,b,-1),a,b));return out}

export function incidence(F){const m=new Map();F.forEach((f,i)=>edges(f).forEach((e,j)=>{if(!m.has(e))m.set(e,[]);m.get(e).push({i,sign:j<2?1:-1})}));return m}

export function enumerate(root=face([0,0,0,0],0,1),N=6){if(!Number.isInteger(N)||N<1||N>6)throw Error("local enumeration cutoff in [1,6]");const seen=new Set(),closed=[],stack=[[root]];let visited=0;while(stack.length){const F=stack.pop(),ids=F.map(fk).sort(),key=ids.join("|");if(seen.has(key))continue;seen.add(key);visited++;const single=[...incidence(F)].filter(([e,n])=>n.length===1).map(([e])=>e).sort();if(!single.length){closed.push(F);continue}if(F.length===N)continue;const s=new Set(ids);let candidates=null;for(const e of single){const c=incident(e).filter(f=>!s.has(fk(f)));if(candidates===null||c.length<candidates.length)candidates=c}for(const f of candidates)stack.push([...F,f])}return {visited,counts:Object.fromEntries(Array.from({length:N},(_,i)=>[i+1,closed.filter(F=>F.length===i+1).length])),closed}}

export function surface(F){if(!Array.isArray(F)||!F.length||new Set(F.map(fk)).size!==F.length)throw Error("distinct nonempty face set required");const m=incidence(F),links=new Map(),adj=F.map(()=>[]);for(const [e,a] of m){if(a.length!==2)return {valid:false,reason:"edge incidence not two"};const [p,q]=a;adj[p.i].push([q.i,-p.sign*q.sign]);adj[q.i].push([p.i,-p.sign*q.sign]);}F.forEach(f=>{const es=edges(f);vertices(f).forEach((v,j)=>{const k=v.join(","),a=es[(j+3)%4],b=es[j];if(!links.has(k))links.set(k,new Map());const M=links.get(k);for(const [u,w] of [[a,b],[b,a]]){if(!M.has(u))M.set(u,[]);M.get(u).push(w)}})});
 const orient=Array(F.length).fill(0);orient[0]=1;const stack=[0];while(stack.length){const i=stack.pop();for(const [j,s] of adj[i]){const n=orient[i]*s;if(orient[j]&&orient[j]!==n)return {valid:false,reason:"not orientable"};if(!orient[j]){orient[j]=n;stack.push(j)}}}if(orient.some(x=>!x))return {valid:false,reason:"face graph disconnected"};
 for(const M of links.values()){if([...M.values()].some(a=>a.length!==2))return {valid:false,reason:"vertex link degree not two"};const seen=new Set(),q=[[...M.keys()][0]];while(q.length){const v=q.pop();if(seen.has(v))continue;seen.add(v);q.push(...M.get(v))}if(seen.size!==M.size)return {valid:false,reason:"singular vertex link"}}
 const V=links.size,E=m.size,P=F.length;return {valid:true,vertices:V,edges:E,faces:P,euler:V-E+P,orientations:orient}}

export function boxSurface(x,axes,lengths){if(!Array.isArray(axes)||axes.length!==3||new Set(axes).size!==3||axes.some(a=>!Number.isInteger(a)||a<0||a>3)||!Array.isArray(lengths)||lengths.length!==3||lengths.some(n=>!Number.isInteger(n)||n<1||n>16))throw Error("invalid box");const out=[];for(let i=0;i<3;i++){const j=(i+1)%3,k=(i+2)%3;for(const h of [0,lengths[i]])for(let u=0;u<lengths[j];u++)for(let v=0;v<lengths[k];v++)out.push(face(step(step(step(x,axes[i],h),axes[j],u),axes[k],v),axes[j],axes[k]))}return out}

export function surfaceActivity(beta,F,N=8,K=32){const info=surface(F);if(!info.valid)throw Error(info.reason);if(beta[0]<=0n||!Number.isInteger(N)||N<1||N>64||!Number.isInteger(K)||K<0||K>128||info.euler>2)throw Error("invalid activity parameters");const x=div(beta,Q(2n)),z=besselSeries(x,0,K);let lo=Q(0n),hi=Q(0n);for(let n=1;n<=N;n++){const s=besselSeries(x,n,K),d=BigInt(n+1),w=info.euler>=0?Q(d**BigInt(info.euler)):Q(1n,d**BigInt(-info.euler));lo=add(lo,mul(w,pow(div(s[0],z[1]),info.faces)));const upper=div(s[1],z[0]);hi=add(hi,mul(w,pow(cmp(upper,Q(1n))>0?Q(1n):upper,info.faces)))}const n=N+1,term=mul(Q(BigInt(n+1)**2n),pow(div(pow(x,n),Q(fact(n+1))),info.faces)),rho=mul(pow(Q(BigInt(n+2),BigInt(n+1)),2),pow(div(x,Q(BigInt(n+2))),info.faces));if(cmp(rho,Q(1n))>=0)throw Error("increase representation cutoff for tail");const tail=div(term,sub(Q(1n),rho));return {surface:info,N,K,activityLower:lo,activityUpper:add(hi,tail),tailUpper:tail}}

export function clusterCertificate(p,q,K=24,weightP=5n,weightQ=4n){if(typeof p!=="bigint"||typeof q!=="bigint"||p<=0n||q<=0n||typeof weightP!=="bigint"||typeof weightQ!=="bigint"||weightQ<=0n||weightP<weightQ||!Number.isInteger(K)||K<1||K>128)throw Error("invalid certificate input");const beta=Q(p,q),a=Q(1n,8n),w=Q(weightP,weightQ),base={beta,K,weight:w,a,degreeUpper:20,smallestSupport:6,sixFaceSupportsPerRoot:4,minimumTorusExtent:16,continuumCertified:false,physicalGapCertified:false};if(cmp(beta,Q(BigInt(K+2)))>=0)return {...base,certified:false,reason:"Taylor criterion unavailable"};const E=expUpper(beta,K),zLower=sub(add(Q(2n),beta),E);if(cmp(zLower,Q(0n))<=0)return {...base,certified:false,reason:"complex normalizer not bounded away from zero"};const u=div(sub(sub(mul(Q(2n),E),Q(2n)),beta),zLower),t=div(mul(w,u),sub(Q(1n),a)),r=mul(Q(80n),t);if(cmp(r,Q(1n))>=0)return {...base,u,t,animalRatio:r,certified:false,reason:"geometric animal bound fails"};const rooted=add(mul(Q(4n),pow(t,6)),div(mul(t,pow(r,6)),sub(Q(1n),r))),kp=mul(Q(21n),rooted),ok=cmp(kp,a)<0;return {...base,u,t,animalRatio:r,rootedActivityUpper:rooted,kpUpperPerFace:kp,certified:ok,weightedTailPerFace:ok?"a*weight^(-M) for total cluster size >= M":null,reason:ok?"uniform absolutely convergent normalized pressure expansion on complex disk":"KP bound fails"}}

export function tailPerFace(c,M){if(!c.certified||!Number.isInteger(M)||M<1||M>1024)throw Error("certified disk and M in [1,1024] required");return div(c.a,pow(c.weight,M))}

export function verify(p,q,c){try{return serialize(c)===serialize(clusterCertificate(p,q,c.K,c.weight[0],c.weight[1]))}catch{return false}}

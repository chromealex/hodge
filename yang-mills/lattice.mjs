export function assert(ok,msg="assertion failed"){if(!ok)throw Error(msg)}

export function close(a,b,tol=1e-10){assert(Math.abs(a-b)<=tol,`${a} != ${b}`)}

export function qMul(a,b){const [w,x,y,z]=a,[s,u,v,t]=b;return [w*s-x*u-y*v-z*t,w*u+x*s+y*t-z*v,w*v-x*t+y*s+z*u,w*t+x*v-y*u+z*s]}

export function qConj(a){return [a[0],-a[1],-a[2],-a[3]]}

export function qDot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}

export function rng(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return (s+.5)/4294967296}}

export function haar(random){const out=[];for(let i=0;i<2;i++){const r=Math.sqrt(-2*Math.log(random())),t=2*Math.PI*random();out.push(r*Math.cos(t),r*Math.sin(t))}const norm=Math.hypot(...out);return out.map(x=>x/norm)}

export function lattice(shape){assert(Array.isArray(shape)&&shape.length>=2&&shape.every(n=>Number.isSafeInteger(n)&&n>=2),"extents must be integers >=2");const strides=[];let sites=1;for(const n of shape){strides.push(sites);sites*=n;assert(Number.isSafeInteger(sites),"lattice too large")}return {shape:[...shape],strides,sites,dim:shape.length,edges:sites*shape.length}}

export function shift(l,x,mu,step=1){const s=l.strides[mu],n=l.shape[mu],c=Math.floor(x/s)%n;return x+(((c+step)%n+n)%n-c)*s}

export function edge(l,x,mu){return x*l.dim+mu}

export function field(l,random=null){return Array.from({length:l.edges},()=>random?haar(random):[1,0,0,0])}

export function plaquetteEdges(l,x,mu,nu){return [edge(l,x,mu),edge(l,shift(l,x,mu),nu),edge(l,shift(l,x,nu),mu),edge(l,x,nu)]}

export function plaquette(l,u,x,mu,nu){const [a,b,c,d]=plaquetteEdges(l,x,mu,nu);return qMul(qMul(qMul(u[a],u[b]),qConj(u[c])),qConj(u[d]))}

export function plaquetteSum(l,u){assert(u.length===l.edges,"wrong link count");let sum=0;for(let x=0;x<l.sites;x++)for(let mu=0;mu<l.dim;mu++)for(let nu=mu+1;nu<l.dim;nu++)sum+=plaquette(l,u,x,mu,nu)[0];return sum}

export function wilsonAction(l,u,beta){assert(Number.isFinite(beta)&&beta>=0,"invalid beta");return beta*(l.sites*l.dim*(l.dim-1)/2-plaquetteSum(l,u))}

export function gaugeTransform(l,u,g){assert(g.length===l.sites&&u.length===l.edges,"wrong field shape");return u.map((q,i)=>{const x=Math.floor(i/l.dim),mu=i%l.dim;return qMul(qMul(g[x],q),qConj(g[shift(l,x,mu)]))})}

export function logTransfer(l,u,v,beta){assert(l.dim===3&&u.length===l.edges&&v.length===l.edges&&Number.isFinite(beta)&&beta>0,"invalid transfer arguments");return beta*(.5*(plaquetteSum(l,u)+plaquetteSum(l,v))+u.reduce((s,q,i)=>s+qDot(q,v[i]),0))}

export function spatialIncidences(l){const counts=Array.from({length:l.edges},()=>new Map());for(let x=0;x<l.sites;x++)for(let mu=0;mu<l.dim;mu++)for(let nu=mu+1;nu<l.dim;nu++){const ids=plaquetteEdges(l,x,mu,nu);assert(new Set(ids).size===4,"degenerate plaquette");for(const i of ids)for(const j of ids)if(i!==j)counts[i].set(j,(counts[i].get(j)||0)+1)}return counts.map(m=>[...m.values()].reduce((s,n)=>s+n,0))}

export function fixedVolumeBound(num,den,edges){assert(typeof num==="bigint"&&typeof den==="bigint"&&typeof edges==="bigint"&&num>0n&&den>0n&&edges>0n,"positive bigint arguments required");const k=(4n*num*edges+den-1n)/den;return {kind:"dimensionless-gap-at-least-dyadic",exponent:k.toString(),expression:"2^(-"+k+")"}}

export function strongCouplingBound(num,den){assert(typeof num==="bigint"&&typeof den==="bigint"&&num>0n&&den>0n,"positive bigint beta required");const q=14n*num;if(q>=den)return {certified:false,reason:"14 beta >= 1"};return {certified:true,ratioUpper:{num:q.toString(),den:den.toString()},dimensionlessGapLower:{num:(den-q).toString(),den:den.toString()}}}

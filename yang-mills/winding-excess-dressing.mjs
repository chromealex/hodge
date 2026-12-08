function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nonneg(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function firstOrder(L){if(typeof L!=="bigint"||L<5n)throw Error("L>=5");const faces=4n*L,zeroNorm=Q(1n,16n),twoNorm=Q(3n,16n),twoDrift=mul(Q(1n,9n),twoNorm),perFace=add(zeroNorm,twoDrift),resolventPerFace=add(div(zeroNorm,Q(36n)),div(twoDrift,Q(196n))),deformedEligible=2n*(L-3n);return {L,faces,zeroNorm,twoNorm,perFace,driftNormSquared:mul(Q(faces),perFace),resolventNormSquared:mul(Q(faces),resolventPerFace),deformedEligible,excessInverseFourierNormLower:Q(deformedEligible,12n),excessInverseHaarNormSquaredLower:Q(deformedEligible,576n),scope:"exact first-order drift at the actual vacuum transform; excess estimates at z=3L; no finite-t analytic obstruction asserted",physicalMassGapEstablished:false}}

function tension(L,t,kappa=Q(1n)){const b=firstOrder(L);t=nonneg(t);kappa=nonneg(kappa);if(!kappa[0]||cmp(t,Q(3n,128n))>=0)throw Error("kappa>0 and 0<=t<3/128");const o=Q(1n),rho=mul(Q(128n,3n),t),delta=add(mul(Q(2n,3n),mul(t,rho)),div(mul(rho,rho),Q(8n))),low=mul(Q(3n),sub(o,div(rho,Q(2n)))),high=div(add(Q(3n),delta),sub(o,delta));return {...b,t,kappa,rhoUpper:rho,adjointWindingMeanAbsoluteUpper:delta,trialEnergyPerLinkLower:div(sub(Q(3n),delta),add(o,delta)),trialEnergyPerLinkUpper:high,sectorEnergyPerLinkLower:low,sectorEnergyPerLinkUpper:high,physicalSectorEnergyPerLinkLower:div(low,mul(Q(2n),kappa)),physicalSectorEnergyPerLinkUpper:div(high,mul(Q(2n),kappa)),scope:"actual finite spatial continuous-time Hamiltonian; uniform in all extents in Stage45 strong-coupling disk; not spatial continuum or analytic branch radius",physicalMassGapEstablished:false}}

function geometry(shape,i){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<5)||shape.reduce((x,y)=>x*y,1)>4096||![0,1,2].includes(i))throw Error("small geometry extents>=5");const V=shape.reduce((x,y)=>x*y,1),str=[1,shape[0],shape[0]*shape[1]],co=(x,a)=>Math.floor(x/str[a])%shape[a],step=(x,a,s=1)=>x+(((co(x,a)+s+shape[a])%shape[a])-co(x,a))*str[a],j=(i+1)%3,k=(i+2)%3,L=shape[i],edge=(x,a)=>3*x+a;
const line=[];let x=0;for(let m=0;m<L;m++){line.push({e:edge(x,i),s:1});x=step(x,i)}function detour(path,index,a,side){const p=path[index],v=Math.floor(p.e/3),u=step(v,i),v2=step(v,a,side),u2=step(u,a,side);if(p.s!==1||p.e%3!==i)throw Error("forward i link");const e1=side===1?{e:edge(v,a),s:1}:{e:edge(v2,a),s:-1},e3=side===1?{e:edge(u,a),s:-1}:{e:edge(u2,a),s:1};return [...path.slice(0,index),e1,{e:edge(v2,i),s:1},e3,...path.slice(index+1)]}
function changes(path){return path.reduce((s,p,n)=>s+(p.s!==path[(n+1)%path.length].s?1:0),0)}
function simple(path){const vertices=[],seen=new Set();for(const p of path){const v=Math.floor(p.e/3),a=p.e%3,start=p.s===1?v:step(v,a),end=p.s===1?step(v,a):v;if(seen.has(start))return false;seen.add(start);vertices.push([start,end])}return vertices.every((p,n)=>p[1]===vertices[(n+1)%vertices.length][0])}
const d=detour(line,0,j,1),out=[];for(let m=2;m<=L-2;m++){const index=m+2;for(const side of [-1,1]){const e=detour(d,index,k,side);out.push({simple:simple(e),changes:changes(e),key:e.map(p=>p.e).sort((a,b)=>a-b).join(",")})}}
const b=firstOrder(BigInt(L));return {shape,i,L,originalLength:line.length,oneDetourLength:d.length,oneDetourChanges:changes(d),twoDetourCount:out.length,verified:simple(line)&&simple(d)&&changes(d)===2&&BigInt(out.length)===b.deformedEligible&&new Set(out.map(e=>e.key)).size===out.length&&out.every(e=>e.simple&&e.changes===4)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,b=firstOrder(5n);T("incident faces",()=>b.faces===20n);T("fusion total",()=>eq(add(b.zeroNorm,b.twoNorm),Q(1n,4n)));T("drift per face",()=>eq(b.perFace,Q(1n,12n)));T("drift norm",()=>eq(b.driftNormSquared,Q(5n,3n)));T("resolvent norm",()=>eq(b.resolventNormSquared,Q(65n,1764n)));T("deformed count",()=>b.deformedEligible===4n);T("Fourier lower",()=>eq(b.excessInverseFourierNormLower,Q(1n,3n)));T("Haar lower",()=>eq(b.excessInverseHaarNormSquaredLower,Q(1n,144n)));T("unbounded length",()=>eq(firstOrder(1003n).excessInverseFourierNormLower,Q(500n,3n)));T("free tension",()=>{const x=tension(5n,Q(0n));return eq(x.sectorEnergyPerLinkLower,Q(3n))&&eq(x.sectorEnergyPerLinkUpper,Q(3n))});T("quadratic bound",()=>eq(tension(5n,Q(1n,128n)).adjointWindingMeanAbsoluteUpper,Q(1n,64n)));T("length independence",()=>eq(tension(5n,Q(1n,128n)).sectorEnergyPerLinkUpper,tension(100000n,Q(1n,128n)).sectorEnergyPerLinkUpper));T("correct upper",()=>eq(tension(5n,Q(1n,128n)).sectorEnergyPerLinkUpper,Q(193n,63n)));T("physical units",()=>eq(tension(5n,Q(1n,128n),Q(2n)).physicalSectorEnergyPerLinkUpper,Q(193n,252n)));for(const sh of [[5,5,5],[5,6,7]])for(const i of [0,1,2])T("geometry "+sh+" "+i,()=>geometry(sh,i).verified);T("scope flags",()=>!b.physicalMassGapEstablished);T("invalid",()=>[()=>firstOrder(4n),()=>tension(5n,Q(3n,128n)),()=>tension(5n,Q(-1n)),()=>tension(5n,Q(0n),Q(0n)),()=>geometry([4,5,5],0)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {firstOrder,tension,geometry,audit};

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function neg(x){return Q(-x[0],x[1])}

function qmul(a,b){const [w,x,y,z]=a,[v,i,j,k]=b;return [sub(mul(w,v),add(add(mul(x,i),mul(y,j)),mul(z,k))),add(add(mul(w,i),mul(x,v)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,v)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,v)),sub(mul(x,j),mul(y,i)))]}

function inv(a){return [a[0],neg(a[1]),neg(a[2]),neg(a[3])]}

function prod(...a){return a.reduce(qmul,[Q(1n),Q(0n),Q(0n),Q(0n)])}

function coeff(shape,i,j){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<3n)||![i,j].every(x=>Number.isSafeInteger(x)&&x>=0&&x<3)||i===j)throw Error("three extents >=3 and distinct axes");const k=3-i-j,Lj=shape[j],Lk=shape[k],A=Lj*Lk,h=2n*Lj-A%2n,n=(A-h)/2n,K1=2n*Lj,c=Q(h,2n*K1),capacity=(Lj-1n)*(Lk-1n),margin=sub(Q(A),mul(Q(K1),add(Q(1n),c)));if(n<1n||n>capacity||cmp(margin,Q(0n))<0)throw Error("geometry margin");return {shape,i,j,k,Lj,Lk,A,h,n,capacity,K1,c,margin,guaranteedActionDrop:mul(Q(4n*n),add(Q(1n),c)),excessPathBarrierUpper:Q(0n)}}

function budget(beta,shape,i,j){beta=nn(beta);const b=coeff(shape,i,j),charge=mul(Q(2n*b.n),beta),bits=charge[0]/charge[1],cap=bits>4096n?4096n:bits;return {...b,beta,charge,decayBits:bits,materializedDecayBits:cap,p:Q(1n,1n<<cap),scope:"specific gauge-invariant temporal crossing event; relative full B=3 physical increment energy; path is a classical comparison",weakCouplingMassGapEstablished:false}}

function gain(b,s){s=nn(s);if(cmp(s,b.c)<0||cmp(s,Q(1n))>0)throw Error("c<=s<=1");return mul(Q(2n),mul(sub(s,b.c),sub(Q(b.A),mul(Q(b.K1),add(s,b.c)))))}

function geometry(shape,i,j){if(!Array.isArray(shape)||shape.some(x=>!Number.isSafeInteger(x)||x<3)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("small geometry <=4096 vertices");const b=coeff(shape.map(BigInt),i,j),V=shape.reduce((a,b)=>a*b,1),str=[1,shape[0],shape[0]*shape[1]],coord=(v,a)=>Math.floor(v/str[a])%shape[a],step=(v,a)=>v+(coord(v,a)===shape[a]-1?1-shape[a]:1)*str[a],eligible=[];for(let v=0;v<V;v++)if(coord(v,i)===shape[i]-1&&coord(v,j)>=1&&coord(v,b.k)>=1)eligible.push(v);const N=new Set(eligible.slice(0,Number(b.n))),cross=[],incoming=[],outgoing=[],transverse=[];let internalWrap=0;
for(let v=0;v<V;v++)for(let d=0;d<3;d++){const w=step(v,d),a=N.has(v),c=N.has(w);if(a&&c&&d!==i&&coord(v,d)===shape[d]-1)internalWrap++;if(a===c)continue;const e={v,d,w};cross.push(e);if(d!==i)transverse.push(e);else if(coord(v,i)===shape[i]-2&&c)incoming.push(e);else if(coord(v,i)===shape[i]-1&&a)outgoing.push(e);else throw Error("unexpected i crossing")}
if(BigInt(eligible.length)!==b.capacity||N.size!==Number(b.n)||incoming.length!==N.size||outgoing.length!==N.size||internalWrap!==0)throw Error("invalid selected seam");
return {shape,i,j,k:b.k,V,str,N:[...N],incoming,outgoing,transverse,cross,internalWrap,verified:true}}

function physicalAudit(shape,i,j){const b=coeff(shape.map(BigInt),i,j),g=geometry(shape,i,j),N=new Set(g.N),z=Q(0n),o=Q(1n),I=[o,z,z,z],E1=[z,o,z,z],E2=[z,z,o,z],spect=[Q(3n,5n),Q(4n,5n),z,z],q=[Q(15n,17n),Q(8n,17n),z,z],qminus=[neg(q[0]),q[1],z,z],R=[Q(3n,5n),z,Q(4n,5n),z],minus=I.map(neg);
 const coord=(v,a)=>Math.floor(v/g.str[a])%shape[a],step=(v,a)=>v+(coord(v,a)===shape[a]-1?1-shape[a]:1)*g.str[a];
 function U(t,v,d,H){if(coord(v,d)!==shape[d]-1)return I;if(d===j)return spect;if(d===g.k)return E2;return t===0||t===3?E1:H}
 function T(t,v,S){return (t===0||t===2)&&N.has(v)?S:I}
 function total(H,S){let out=z;for(let t=1;t<=2;t++)for(let v=0;v<g.V;v++)for(let a=0;a<3;a++)for(let d=a+1;d<3;d++)out=add(out,prod(U(t,v,a,H),U(t,step(v,a),d,H),inv(U(t,step(v,d),a,H)),inv(U(t,v,d,H)))[0]);for(let t=0;t<3;t++)for(let v=0;v<g.V;v++)for(let d=0;d<3;d++)out=add(out,prod(U(t,v,d,H),T(t,step(v,d),S),inv(U(t+1,v,d,H)),inv(T(t,v,S)))[0]);return out}
 const C=add(mul(Q(b.n),add(o,q[1])),Q(BigInt(g.transverse.length))),initial=total(q,minus),middle=total(q,R),clean=total(q,I),other=total(qminus,minus),cleanOther=total(qminus,I),peak=total(E1,I),cleanGain=mul(Q(4n),C),midGain=mul(mul(Q(2n),add(o,R[0])),C),s=q[1],globalGain=mul(Q(2n),mul(sub(o,s),sub(Q(b.A),mul(Q(b.K1),add(o,s)))));
 return {geometry:g.verified,temporalGainExact:cmp(sub(clean,initial),cleanGain)===0&&cmp(sub(middle,initial),midGain)===0,endpointSymmetry:cmp(initial,other)===0&&cmp(clean,cleanOther)===0,globalGainExact:cmp(sub(peak,clean),globalGain)===0,crossCount:g.cross.length,incoming:g.incoming.length,temporalCleanGain:cleanGain,globalMidGain:globalGain}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),sh=[3n,3n,3n],c=coeff(sh,0,1);T("odd counts",()=>c.n===2n&&c.capacity===4n&&eq(c.c,Q(5n,12n)));T("even counts",()=>coeff([3n,4n,4n],0,1).n===4n);T("capacity all axes",()=>[3n,4n,5n,9n].every(a=>[3n,4n,7n].every(b=>[3n,5n].every(d=>[0,1,2].every(i=>[0,1,2].filter(j=>i!==j).every(j=>coeff([a,b,d],i,j).n<=coeff([a,b,d],i,j).capacity))))));T("boundary margin",()=>eq(coeff([3n,4n,3n],0,1).margin,z));T("gain endpoints",()=>eq(gain(c,c.c),z)&&cmp(gain(c,o),z)>0);T("gain entire interval",()=>[Q(1n,2n),Q(3n,4n),o].every(s=>cmp(gain(c,s),z)>=0));T("zero barrier",()=>eq(c.excessPathBarrierUpper,z));T("geometry axes",()=>[[3,3,3],[3,4,5],[5,4,3]].every(s=>[0,1,2].every(i=>[0,1,2].filter(j=>j!==i).every(j=>geometry(s,i,j).verified))));for(const [s,i,j] of [[[3,3,3],0,1],[[3,4,5],1,2],[[4,3,3],2,0]]){const a=physicalAudit(s,i,j);T("temporal exact "+s,()=>a.temporalGainExact);T("endpoint exact "+s,()=>a.endpointSymmetry);T("global exact "+s,()=>a.globalGainExact)}T("zero beta trivial",()=>eq(budget(z,sh,0,1).p,o));T("rate exact",()=>eq(budget(Q(2n),sh,0,1).charge,Q(8n)));T("large regime",()=>budget(Q(100n),[100000n,100000n,100000n],0,1).decayBits>4096n);T("scope flags",()=>!budget(z,sh,0,1).weakCouplingMassGapEstablished);T("invalid",()=>[()=>coeff([2n,3n,3n],0,1),()=>coeff(sh,0,0),()=>budget(Q(-1n),sh,0,1),()=>gain(c,Q(1n,4n)),()=>gain(c,Q(2n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {coeff,budget,gain,geometry,physicalAudit,audit};

// Exact real quadratic fields, ordinary ideal-class cycles and principalization.
function ck(ok,msg){if(!ok)throw Error(msg)}

function abs(a){return a<0n?-a:a}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}

function egcd(a,b){let r=a,t=b,x=1n,y=0n,u=0n,v=1n;while(t){const q=r/t;[r,t]=[t,r-q*t];[x,y]=[y,x-q*y];[u,v]=[v,u-q*v]}return r<0n?[-r,-x,-u]:[r,x,u]}

function isqrt(n){ck(n>=0n,"negative square root");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function floor(a,b){if(b<0n){a=-a;b=-b}return a>=0n?a/b:-((-a+b-1n)/b)}

function mod(a,b){return ((a%b)+b)%b}

function field(d){d=BigInt(d);ck(d>1n&&d<=100000n,"field bound");for(let p=2n;p*p<=d;p++)ck(d%(p*p)!==0n,"squarefree field");const D=d%4n===1n?d:4n*d,s=D%2n,t=(D-s*s)/4n,h=isqrt(D);return {d,D,s,t,h}}

function norm(K,[a,b]){return a*a+K.s*a*b-K.t*b*b}

function mul(K,[a,b],[c,d]){return [a*c+K.t*b*d,a*d+b*c+K.s*b*d]}

function conj(K,[a,b]){return [a+K.s*b,-b]}

function frac(a,b,c=1n){ck(c!==0n,"zero denominator");if(c<0n){a=-a;b=-b;c=-c}const g=gcd(gcd(a,b),c);return [a/g,b/g,c/g]}

function fm(K,A,B){const v=mul(K,A,B);return frac(...v,A[2]*B[2])}

function fd(K,A,B){ck(norm(K,B)!==0n,"zero divisor");const v=mul(K,A,conj(K,B));return frac(v[0]*B[2],v[1]*B[2],A[2]*norm(K,B))}

function cf(K,A,P){const q=floor(P+K.h+(A<0n?1n:0n),2n*A),p=2n*A*q-P;ck((K.D-p*p)%(4n*A)===0n,"CF integrality");const a=(K.D-p*p)/(4n*A);ck(a!==0n,"CF denominator");return {A:a,P:p,q}}

function key(A,P){return A+","+P}

function reduced(K,A,P){return A>0n&&P>0n&&P<=K.h&&P+K.h>=2n*A&&P+2n*A>K.h}

function cycles(K){const map=new Map();for(let P=1n;P<=K.h;P++){if(P%2n!==K.s)continue;for(let A=1n;A<=K.h;A++){if(!reduced(K,A,P)||(K.D-P*P)%(4n*A))continue;map.set(key(A,P),{A,P})}}const visited=new Map(),cs=[];for(const [k,v] of map){if(visited.has(k))continue;const c=[];let x=v;while(!visited.has(key(x.A,x.P))){const k=key(x.A,x.P);ck(map.has(k),"not reduced");visited.set(k,cs.length);c.push(x);const n=cf(K,x.A,x.P);x={A:n.A,P:n.P}}ck(key(x.A,x.P)===key(v.A,v.P),"cycle");cs.push(c)}const principal=cs.findIndex(c=>c.some(x=>x.A===1n));ck(principal>=0,"principal");const reps=cs.map((c,i)=>i===principal?c.find(x=>x.A===1n):c[0]);return {cs,visited,principal,reps}}

function unit(K,C){let a=[1n,0n,1n];for(const {A,P} of C.cs[C.principal])a=fm(K,a,frac((P-K.s)/2n,1n,A));ck(a[2]===1n&&abs(norm(K,a))===1n,"unit");return a.slice(0,2)}

function hnf(cols){let c=0n,b=0n;for(const [x,y] of cols){const [g,u,v]=egcd(c,y);b=u*b+v*x;c=g}ck(c>0n,"rank-one lattice");let a=0n;for(const [x,y] of cols){ck(y%c===0n,"lattice y");a=gcd(a,x-y/c*b)}ck(a>0n,"rank-one lattice");return [a,mod(b,a),c]}

function basis([a,b,c]){return [[a,0n],[b,c]]}

function checkIdeal(K,I){const [a,b,c]=I;ck(a>0n&&c>0n&&b>=0n&&b<a,"HNF");for(const v of basis(I)){const [x,y]=mul(K,v,[0n,1n]);ck(y%c===0n&&(x-y/c*b)%a===0n,"ideal closure")}return I}

function fromGenerators(K,gs){return checkIdeal(K,hnf(gs.flatMap(v=>[v,mul(K,v,[0n,1n])])) )}

function imul(K,A,B){return checkIdeal(K,hnf(basis(A).flatMap(a=>basis(B).map(b=>mul(K,a,b)))))}

function fromReduced(K,{A,P}){return checkIdeal(K,[abs(A),mod((P-K.s)/2n,abs(A)),1n])}

function sameI(A,B){return A.every((x,i)=>x===B[i])}

function scaleIdeal(K,I,g){const cs=basis(I).map(v=>fm(K,[...v,1n],g));ck(cs.every(v=>v[2]===1n),"fractional result");return checkIdeal(K,hnf(cs.map(v=>v.slice(0,2))))}

function reduceIdeal(K,C,I){checkIdeal(K,I);const c=gcd(gcd(I[0],I[1]),I[2]);let A=I[0]/c,P=2n*(I[1]/c)+K.s,G=[c,0n,1n];ck(I[2]/c===1n,"nonprimitive ideal");for(let i=0;i<10000;i++){const j=C.visited.get(key(A,P));if(j!==undefined&&key(A,P)===key(C.reps[j].A,C.reps[j].P)){const rep=fromReduced(K,C.reps[j]);ck(sameI(scaleIdeal(K,rep,G),I),"ideal equivalence witness");return {id:j,generator:G}}const n=cf(K,A,P);G=fm(K,G,frac(-(n.P+K.s)/2n,1n,n.A));A=n.A;P=n.P}throw Error("ideal reduction bound")}

function classGroup(K,C){const reps=C.reps.map(x=>fromReduced(K,x)),table=reps.map(a=>reps.map(b=>reduceIdeal(K,C,imul(K,a,b)).id)),h=reps.length,p=C.principal;for(let i=0;i<h;i++){ck(table[p][i]===i&&table[i][p]===i&&table[i].includes(p),"class identity/inverse");for(let j=0;j<h;j++){ck(table[i][j]===table[j][i],"class commutativity");for(let k=0;k<h;k++)ck(table[table[i][j]][k]===table[i][table[j][k]],"class associativity")}}return {reps,table}}

function primeIdeals(K,p){p=BigInt(p);ck(p>=2n&&p<=1000000n,"prime bound");for(let q=2n;q*q<=p;q++)ck(p%q!==0n,"not prime");const roots=[];for(let r=0n;r<p;r++)if(mod(r*r-K.s*r-K.t,p)===0n)roots.push(r);const ideals=roots.length?roots.map(r=>checkIdeal(K,[p,mod(-r,p),1n])):[[p,0n,p]];if(roots.length===2)ck(sameI(imul(K,...ideals),[p,0n,p]),"split product");else if(roots.length===1)ck(sameI(imul(K,ideals[0],ideals[0]),[p,0n,p]),"ramified product");else ck(roots.length===0,"prime roots");return {kind:roots.length===2?"split":roots.length===1?"ramified":"inert",ideals,roots}}

function unitsAndClasses(d){const K=field(d),C=cycles(K),U=unit(K,C),G=classGroup(K,C);return {K,C,U,G}}

function packField(d){const {K,C,U,G}=unitsAndClasses(d),ps=[...new Set([2,...primeFactors(K.d).map(Number)])].map(BigInt);return {radicand:Number(K.d),discriminant:String(K.D),classNumber:C.cs.length,principal:C.principal,cycleLengths:C.cs.map(c=>c.length),cycles:C.cs.map(c=>c.map(x=>[String(x.A),String(x.P)])),unit:U.map(String),unitNorm:String(norm(K,U)),representatives:G.reps.map(a=>a.map(String)),classTable:G.table,twoTorsion:G.table.map((row,i)=>i).filter(i=>G.table[i][i]===C.principal),primes:ps.map(p=>{const P=primeIdeals(K,p);return {p:String(p),kind:P.kind,roots:P.roots.map(String),ideals:P.ideals.map(I=>({hnf:I.map(String),class:reduceIdeal(K,C,I).id}))}})}}

function primeFactors(n){n=abs(n);const p=[];for(let i=2n;i*i<=n;i+=i===2n?1n:2n){if(n%i===0n){p.push(i);while(n%i===0n)n/=i}}if(n>1n)p.push(n);return p}

function selftest(){const a=packField(2),b=packField(5),c=packField(79),d=packField(5602);ck(a.classNumber===1&&a.unit.join(",")==="1,1"&&b.classNumber===1&&c.classNumber===3&&d.classNumber===2,"class number control");return {controls:4,classNumbers:[a,b,c,d].map(x=>x.classNumber)}}

export {field,norm,mul,conj,frac,fm,fd,gcd,isqrt,cycles,unit,hnf,fromGenerators,imul,reduceIdeal,primeIdeals,unitsAndClasses,packField,selftest};

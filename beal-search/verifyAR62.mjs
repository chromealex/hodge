// AR62 exact mod7 arithmetic and Newton/valuation checks, not actual Coleman integration.
function verify(){
 const l=7,mod=x=>(x%l+l)%l;
 const sm=(a,n)=>{let b=1;while(n){if(n%2)b=mod(b*a);a=mod(a*a);n=Math.floor(n/2)}return b};
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mul=(a,b)=>{let c=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[(i+j)%3]=mod(c[(i+j)%3]+a[i]*b[j]*(i+j>=3?3:1));return c};
 const pow=(a,n)=>{let b=[1,0,0];while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b};
 const norm=v=>{const a=v.find(x=>x);assert(a!==undefined,"zero vector");return v.map(x=>mod(x*sm(a,5)))};
 const key=v=>v.join(",");
 assert(Array.from({length:7},(_,i)=>sm(i,3)).every(x=>x!==3),"irreducibility");
 const order=l*l+l+1;let exponent=1;while(11*exponent%order!==1)exponent++;
 const targets=new Set(Array.from({length:7},(_,t)=>mod(-54*sm(t,5)*sm(243%7,5))));
 const targetLines=[...targets].sort((a,b)=>a-b).map(t=>[0,1,t]);targetLines.push([0,0,1]);assert(targetLines.length===8,"target count");
 function orbitKey(v){let [a,b,c]=v,e1=mod(3*a),e2=mod(3*a*a-9*b*c),e3=mod(a**3+3*b**3+9*c**3-9*a*b*c);assert(e3!==0,"field norm");if(!e1)return "inf:"+mod(e2**3*sm(mod(e3*e3),5));const h=mod(e2*sm(e1,5)**2),k=mod(e3*sm(e1,5)**3);return `${h},${k}`}
 const rows=targetLines.map(w=>{const v=norm(pow(w,exponent));assert(key(norm(pow(v,11)))===key(w),"projective root");return {target:w,root:v,quotient:orbitKey(v)}});
 const all=[];for(let b=0;b<7;b++)for(let c=0;c<7;c++)all.push([1,b,c]);for(let c=0;c<7;c++)all.push([0,1,c]);all.push([0,0,1]);const rootSet=new Set(rows.map(r=>key(r.root))),targetSet=new Set(targetLines.map(key));
 for(const v of all)assert(targetSet.has(key(norm(pow(v,11))))===rootSet.has(key(v)),"exhaustive projective inverse");
 const orbits=[...new Set(rows.map(r=>r.quotient))].sort();assert(JSON.stringify(orbits)===JSON.stringify(["5,3","inf:0","inf:1"]),"quotient classes");
 const sums=(e1,e2,e3,n)=>{let T=[3n,e1,e1*e1-2n*e2];for(let i=3;i<=n;i++)T.push(e1*T[i-1]-e2*T[i-2]+e3*T[i-3]);return T[n]};
 assert(sums(1n,5n,3n,11)%7n===0n,"affine curve");
 let traceChecks=0;for(let b=-10n;b<=10n;b++)for(let c=-10n;c<=10n;c++){assert(sums(0n,b,c,11)===11n*b*c*(b**3n-c**2n),"trace zero formula");traceChecks++}
 assert(sums(0n,0n,1n,11)===0n&&sums(0n,1n,1n,11)===0n,"known rational quotient points");
 assert((-4n-27n)===-31n,"trace zero discriminant");
 let coefficientChecks=0;for(let m=0;m<=1;m++)for(let n=m+2;n<=1000;n++){let v=0,k=n;while(k%7===0){k/=7;v++}assert(n-v>m+1,"Strassmann inequality");coefficientChecks++}
 return {status:"PASS",prime:l,projectiveOrder:order,inverseExponent:exponent,targetLines:rows,projectiveChecks:all.length,quotientClasses:orbits,traceChecks,coefficientChecks,conditionalBound:2,actualRationalPointsComputed:0};
}
console.log(JSON.stringify(verify(),null,2));

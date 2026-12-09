// AR61 exact finite-field projective filter and integer coefficient checks. No p-adic integration.
function verify(){
 const l=31,mod=x=>(x%l+l)%l;
 const sm=(a,n)=>{let b=1;while(n){if(n%2)b=mod(b*a);a=mod(a*a);n=Math.floor(n/2)}return b};
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mul=(a,b)=>{let c=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[(i+j)%3]=mod(c[(i+j)%3]+a[i]*b[j]*(i+j>=3?3:1));return c};
 const pow=(a,n)=>{let b=[1,0,0];while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b};
 const norm=v=>{const a=v.find(x=>x);assert(a!==undefined,"zero vector");return v.map(x=>mod(x*sm(a,29)))};
 const key=v=>v.join(",");
 assert(Array.from({length:31},(_,i)=>sm(i,3)).every(x=>x!==3),"irreducibility");
 const order=l*l+l+1;let exponent=1;while(11*exponent%order!==1)exponent++;
 const targets=new Set(Array.from({length:31},(_,t)=>mod(-54*sm(t,5)*sm(243%31,29))));const targetLines=[...targets].sort((a,b)=>a-b).map(t=>[0,1,t]);targetLines.push([0,0,1]);assert(targetLines.length===8,"target count");
 function orbitKey(v){let [a,b,c]=v,e1=mod(3*a),e2=mod(3*a*a-9*b*c),e3=mod(a**3+3*b**3+9*c**3-9*a*b*c);assert(e3!==0,"field norm");if(!e1){assert(e2===0,"trace zero target");return "Q0"}const h=mod(e2*sm(e1,29)**2),k=mod(e3*sm(e1,29)**3);return `${h},${k}`}
 const rows=targetLines.map(w=>{const v=norm(pow(w,exponent));assert(key(norm(pow(v,11)))===key(w),"projective root");return {target:w,root:v,quotient:orbitKey(v)}});
 const all=[];for(let b=0;b<31;b++)for(let c=0;c<31;c++)all.push([1,b,c]);for(let c=0;c<31;c++)all.push([0,1,c]);all.push([0,0,1]);const rootSet=new Set(rows.map(r=>key(r.root))),targetSet=new Set(targetLines.map(key));
 for(const v of all){assert(targetSet.has(key(norm(pow(v,11))))===rootSet.has(key(v)),"exhaustive projective inverse")}
 const orbits=[...new Set(rows.map(r=>r.quotient))].sort();assert(JSON.stringify(orbits)===JSON.stringify(["14,10","18,16","Q0"]),"quotient classes");
 const sums=(h,k)=>{let T=[3,1,mod(1-2*h)];for(let n=3;n<=11;n++)T.push(mod(T[n-1]-h*T[n-2]+k*T[n-3]));return T[11]};
 assert(sums(14,10)===0&&sums(18,16)===0,"affine curve");
 const A=22,B=33,C=11,D=1,disc=mod(B*B*C*C-4*A*C*C*C-4*B*B*B*D-27*A*A*D*D+18*A*B*C*D);assert(disc!==0,"squarefree specialization");
 let coefficientChecks=0;for(let m=0;m<=8;m++)for(let n=m+2;n<=1000;n++){let v=0,k=n;while(k%31===0){k/=31;v++}assert(n-v>m+1,"Strassmann inequality");coefficientChecks++}
 return {status:"PASS",prime:l,projectiveOrder:order,inverseExponent:exponent,targetLines:rows,projectiveChecks:all.length,quotientClasses:orbits,cubicDiscriminantAtH0:disc,coefficientChecks,conditionalBound:3,actualRationalPointsComputed:0};
}
console.log(JSON.stringify(verify(),null,2));

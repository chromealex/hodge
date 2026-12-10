function smallPrimeCensus(p){
const as=(b,m)=>{if(!b)throw Error(m)};
const mod=x=>(x%p+p)%p;const roots=Array.from({length:p},(_,i)=>i).filter(x=>mod(x*x*x)===5%p);
let factors=roots.map(r=>({g:[mod(-r)],X:r}));if(roots.length===0)factors.push({g:[mod(-5),0,0],X:p});else if(roots.length===1){const r=roots[0];factors.push({g:[mod(r*r),r],X:p})}else as(roots.length===3,"base factors");
function field({g,X}){let d=g.length,q=p**d;
const coeff=a=>{let v=[];for(let i=0;i<d;i++){v.push(a%p);a=Math.floor(a/p)}return v};
const enc=v=>v.reduceRight((s,c)=>s*p+mod(c),0);
const add=(a,b)=>{let v=coeff(a),w=coeff(b);return enc(v.map((x,i)=>x+w[i]))},neg=a=>enc(coeff(a).map(x=>-x)),sub=(a,b)=>add(a,neg(b));
function mul(a,b){let v=coeff(a),w=coeff(b),r=Array(2*d-1).fill(0);for(let i=0;i<d;i++)for(let j=0;j<d;j++)r[i+j]+=v[i]*w[j];for(let i=2*d-2;i>=d;i--){let c=mod(r[i]);for(let j=0;j<d;j++)r[i-d+j]-=c*g[j]}return enc(r.slice(0,d))}
function pow(a,n){let r=1;while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r}
const inv=a=>{as(a!==0,"inverse");return pow(a,q-2)};
const bit=a=>{as(a!==0,"unit");let u=pow(a,(q-1)/2);as(u===1||u===p-1,"Euler");return u===1?0:1};
as(pow(X,3)===5%p,"X cube");
const eps=add(sub(1,mul(4%p,X)),mul(2,mul(X,X))),a=mul(12%p,inv(eps)),b=mul(eps,inv(4%p));
as(q%11!==1&&q<=113179,"checked linear prime");let e=1;while((11*e-1)%(q-1))e++;const root11=x=>pow(x,e),T=mul(a,root11(b));as(pow(root11(b),11)===b,"unique root");
const profile=U=>{if(U===null)return 0;let x=mul(a,U);return bit(x===T?mul(11%p,pow(T,10)):sub(x,T))};
const getU=t=>{if(t!==p&&add(t,X)===0)return null;let H=t===p?1:mod(t*t*t+5),V=t===p?1:add(t,X),n=mul(mul(eps,H),inv(pow(V,3)));let U=root11(n);as(pow(U,11)===n,"U root");return U};
return {d,q,X,profile,P:profile(1),getU};
}
const F=factors.map(field),allowed=[],combined=[];
const squares=new Set(Array.from({length:p-1},(_,i)=>mod((i+1)**2)));
const chi=x=>mod(x)===0?0:squares.has(mod(x))?1:-1;
const trace=(a,b)=>-Array.from({length:p},(_,x)=>chi(x*x*x+a*x+b)).reduce((s,x)=>s+x,0);
const target=trace(-30,65);
for(let t=0;t<=p;t++){if(!F.every(f=>f.profile(f.getU(t))===f.P))continue;let name=t===p?"inf":t;allowed.push(name);let v=t===p?trace(0,-5):mod(t**3+5)===0?p+1:trace(15*t,5*(5-t**3));if((v-target)%11===0||(v+target)%11===0)combined.push(name)}
as(combined.includes(p-2),"known P");
return {p,fields:F.map(({d,q,X,P})=>({d,q,X,knownPointBit:P})),allowed,combined};
}
function goodPrime(p){
const as=(b,m)=>{if(!b)throw Error(m)};
const mod=x=>(x%p+p)%p,pow=(a,n)=>{let r=1;a=mod(a);while(n){if(n%2)r=mod(r*a);a=mod(a*a);n=Math.floor(n/2)}return r},inv=a=>{as(mod(a)!==0,"inverse");return pow(a,p-2)},bit=x=>{as(mod(x)!==0,"unit");return pow(x,(p-1)/2)===1?0:1};
as(p%11===10&&p%3===1&&p>11,"prime type");
as(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(q=>p%q===0),"prime");
const roots=Array.from({length:p},(_,i)=>i).filter(x=>pow(x,3)===5);as(roots.length===3,"split E");
const z=Array.from({length:p},(_,i)=>i).filter(s=>{let prev=2,cur=s;for(let j=2;j<=11;j++){let v=mod(s*cur-prev);prev=cur;cur=v}return cur===2&&s!==2});
as(z.length===5&&z.every(s=>bit(s*s-4)===1),"cyclotomic quadratics");
const root11=Array(p);for(let u=0;u<p;u++)root11[pow(u,11)]=u;
const fields=roots.map(X=>{let e=mod(1-4*X+2*X*X),a=mod(12*inv(e)),T=mod(a*root11[mod(e*inv(4))]);const profile=U=>{if(U===null)return "000000";let x=mod(a*U);return [bit(x===T?11*pow(T,10):x-T),...z.map(s=>bit(x*x-s*T*x+T*T))].join("")};return {X,e,a,T,profile,P:profile(1)}});
let allowed=[];for(let t=0;t<=p;t++){let U=fields.map(f=>{let h=t===p?1:mod(pow(t,3)+5),v=t===p?1:mod(t+f.X);return v===0?null:root11[mod(f.e*h*inv(pow(v,3)))]});if(fields.every((f,i)=>f.profile(U[i])===f.P))allowed.push(t===p?"inf":t)}
as(allowed.length===1&&allowed[0]===p-2,"unique residue");
return {p,roots,cyclotomicSums:z,knownPointProfile:fields.map(f=>f.P),allowed,rows:p+1,idealCertificate:"pending"};
}
function verifyAR130(){
let small=[7,13,17,19,29,31,37,41,43,47,53,59].map(smallPrimeCensus),full=[241,769,1297,1429,1627].map(goodPrime);
let n=small.reduce((s,x)=>s+x.fields.length,0);if(n!==20)throw Error("checked linear count");
let mod=484n;for(let x of full)mod*=BigInt(x.p);
return {status:"PASS",checkedSmallPrimeIdeals:n,small,full,combinedModulusIfAllFullIdealsCertified:String(mod),ordinaryClassParityCertified:false};
}
console.log(JSON.stringify(verifyAR130(),null,2));

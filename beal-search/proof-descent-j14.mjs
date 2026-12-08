function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true}

function field(p,c=null){
 const q=c?p*p:p,mod=x=>(x%p+p)%p;
 const add=(a,b)=>mod(a%p+b%p)+(c?p*mod(Math.floor(a/p)+Math.floor(b/p)):0);
 const neg=a=>mod(-(a%p))+(c?p*mod(-Math.floor(a/p)):0);
 const mul=(a,b)=>{if(!c)return mod(a*b);const x=a%p,y=Math.floor(a/p),u=b%p,v=Math.floor(b/p);return mod(x*u-y*v*c[1])+p*mod(x*v+y*u-y*v*c[0])};
 const pow=(a,e)=>{let r=1;while(e){if(e&1)r=mul(r,a);a=mul(a,a);e=Math.floor(e/2)}return r};
 const ev=(cs,x)=>cs.reduce((s,a)=>add(mul(s,x),mod(a)),0);
 return {p,q,add,neg,mul,pow,ev,div:(a,b)=>{if(!b)throw Error("zero divisor");return mul(a,pow(b,q-2))},mod};
}

function places(model,p,bound){
 const f=field(p),out=[];for(let v=0;v<p;v++)if(!f.ev(model.field_polynomial_descending,v))out.push({p,v,degree:1});
 if(p*p<=bound)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
  let root=false;for(let a=0;a<p;a++)if((a*a+b*a+c)%p===0){root=true;break}if(root)continue;
  const F=field(p,[b,c]);if(!F.ev(model.field_polynomial_descending,p))out.push({p,v:p,degree:2,factor:[1,b,c]});
 }
 return out;
}

function projected(place,model,method){
 const {p,v,degree,factor}=place,F=field(p,degree===2?factor.slice(1):null),{q,add,neg,mul,pow,div,ev,mod}=F;
 const delta=add(pow(add(v,mod(2)),2),mod(4));if(!delta)throw Error("bad delta");
 const sq=new Set(Array.from({length:q},(_,x)=>mul(x,x)));
 const j=u=>{if(u===null||u===1)return "inf";const n=mul(ev([1,3,9],u),pow(ev([1,3,5,-4,-4],u),3));const r=div(n,mul(add(u,neg(1)),mod(1728)));return r<p?String(r):null};
 const uv=x=>{
 const x2=mul(x,x),x3=mul(x2,x);
 const n=add(mul(v,add(add(x3,neg(mul(mod(3),x))),neg(1))),neg(mul(mod(9),add(x2,x))));
 const d=add(add(add(x3,mul(mod(3),x2)),neg(1)),mul(v,add(x2,x)));
 if(!n&&!d)throw Error("base point");return [n,d]};
 const out=new Set();let points=0;const put=u=>{const z=j(u);if(z!==null)out.add(z)};
 if(method===1){
  for(let x=0;x<q;x++){const [n,d]=uv(x),t=add(n,mul(mod(2),d)),h=mul(delta,add(mul(t,t),mul(mod(4),mul(d,d))));if(!sq.has(h))continue;points+=h?2:1;put(d?div(n,d):null)}
  put(v);points+=2;
 }else{
  // independent fiber search: N-uD=0 or D=0, using the base double cover equation
  const fibers=new Map();for(let x=0;x<q;x++){const [n,d]=uv(x);const u=d?div(n,d):null;fibers.set(u,(fibers.get(u)||0)+1)}
  fibers.set(v,(fibers.get(v)||0)+1);
  for(const [u,count] of fibers){const h=u===null?delta:mul(delta,add(pow(add(u,mod(2)),2),mod(4)));if(!sq.has(h))continue;points+=count*(h?2:1);put(u)}
 }
 if(!out.has(String(mod(model.j)*pow(mod(1728),p-2)%p))) { // pow uses extension but on constants still base
 throw Error("missing tautological "+JSON.stringify(place));
 }
 return {ratios:[...out].sort((a,b)=>a==="inf"?1:b==="inf"?-1:Number(a)-Number(b)),points};
}

function run(base,prior,bound=1153){
 const rows=[];for(const m of base.models){
 const groups=[];for(let p=5;p<=bound;p++)if(p!==13&&prime(p)){
 const ps=places(m,p,bound);if(!ps.length)continue;
 const local=ps.map(place=>{const a=projected(place,m,1),b=projected(place,m,2);if(JSON.stringify(a)!==JSON.stringify(b))throw Error("projection mismatch");return {...place,...a}});
 let common=local[0].ratios.filter(r=>local.every(l=>l.ratios.includes(r)));
 const old=prior.rows.find(r=>r.q===p);
 const intersection=(old?.targets||[]).filter(t=>t.name===m.name).map(t=>({d:t.d,before:t.ratios.length,after:t.ratios.filter(r=>common.includes(r)),removed:t.ratios.filter(r=>!common.includes(r))}));
 groups.push({p,local,common,intersection});
 }rows.push({name:m.name,groups});}
 return {schema:1,bound,scope:"degree 1 and 2 good places with norm <= bound; rational j/1728",rows}
}
export {run,projected,places,field};

import {gcd, sqrtInt} from './triangle.mjs';

function support(n){const ps=[2];let v=n;if(v%2===0)v/=2;for(let p=3;p*p<=v;p+=2)if(v%p===0){ps.push(p);v/=p}if(v>1)ps.push(v);return ps}

function squareClass(a,ps){let r=a<0n?-1n:1n;if(a<0n)a=-a;for(let p of ps){p=BigInt(p);while(a%p===0n){a/=p;r=r%p===0n?r/p:r*p}}const b=sqrtInt(a);if(b*b!==a)throw Error("not supported");return Number(r)}

function classProduct(a,b){const g=gcd(Math.abs(a),Math.abs(b));return a/g*(b/g)}

function classes(n,points){
  const ps=support(n),N=BigInt(n);
  const v=[[-1,-n],[n,2],...points.map(([a,b,c])=>{
    a=BigInt(a);b=BigInt(b);c=BigInt(c);
    if(c*c!==a*a*a-N*N*a*b**4n||a<=N*b*b||b<=0n)throw Error("not on positive component");
    return [squareClass(a,ps),squareClass(a-N*b*b,ps)];
  })];
  const s=new Map([["1,1",[1,1]]]);
  for(const x of v)for(const y of [...s.values()]){
    const z=[classProduct(x[0],y[0]),classProduct(x[1],y[1])];s.set(z.join(","),z)
  }return s;
}

function mod(a,m){return ((a%m)+m)%m}

function localOK(n,d,e,f,p,m){
  const u=new Uint8Array(m),v=new Uint8Array(m);
  for(let j=0;j<m;j++){u[mod(e*j*j,m)]=1;v[mod(f*j*j,m)]=1}
  for(let a=0;a<m;a++){const x=mod(d*a*a,m);if(u[mod(x-n,m)]&&v[mod(x+n,m)])return true}
  if(d%p!==0)for(let t=0;t<m;t+=p){if(u[mod(d-n*t*t,m)]&&v[mod(d+n*t*t,m)])return true}
  return false
}

function candidates(n,points){
  const ps=support(n),div=[1];for(const p of ps)div.push(...div.map(d=>d*p));const seen=classes(n,points),out=[];
  for(const d of div)for(const e of div){
    if(seen.has(`${d},${e}`))continue;
    const f=classProduct(d,e),mods=[...new Set([2,3,5,7,11,13,...ps])].map(p=>[p,p===2?64:p<=31?p*p:p]);
    if(mods.every(([p,m])=>localOK(n,d,e,f,p,m)))out.push([d,e,f])
  }return out
}

function findBase(h,d,e){
  for(let t=1;t<=100;t++)for(let a=1;a<=1000;a++){
    if(gcd(a,t)!==1||gcd(d,t)!==1)continue;
    const x=d*a*a-h*t*t;
    if(x<0||x%e!==0)continue;
    const b=Math.floor(Math.sqrt(x/e));
    if(b*b*e===x)return [a,b,t]
  }
  return null
}

function reconstruct(n,ds,order,base,m,l){
  const offsets=[0,-n,n], [i,j,k]=order;
  const [d,e,f]=order.map(i=>BigInt(ds[i])),h=BigInt(offsets[i]-offsets[j]),q=BigInt(offsets[k]-offsets[i]);
  const [a,b,t]=base.map(BigInt),M=BigInt(m),L=BigInt(l);
  let A=-a*(d*M*M+e*L*L)+2n*e*b*L*M;
  let B=b*(d*M*M+e*L*L)-2n*d*a*L*M;
  let T=t*(d*M*M-e*L*L);
  if(!A||!B||!T)return null;
  A=A<0n?-A:A;B=B<0n?-B:B;T=T<0n?-T:T;
  const g=gcd(gcd(A,B),T);A/=g;B/=g;T/=g;
  if(d*A*A-e*B*B!==h*T*T)throw Error("parametrization error");
  const v=d*A*A+q*T*T;
  if(v<=0n||v%f)return null;
  const C=sqrtInt(v/f);
  if(f*C*C!==v)return null;
  const coords=[];coords[i]=A;coords[j]=B;coords[k]=C;
  const z=sqrtInt(d*e*f);
  if(z*z!==d*e*f)throw Error("bad class product");
  let a0=BigInt(ds[0])*coords[0]**2n,c0=z*A*B*C;
  const N=BigInt(n);
  if(c0*c0!==a0**3n-N*N*a0*T**4n)throw Error("point not on curve");
  const den=T*T/gcd(a0,T*T),b0=sqrtInt(den);
  if(b0*b0!==den)throw Error("invalid denominator");
  const div=T/b0;
  if(c0%div**3n!==0n)throw Error("invalid y denominator");
  return [a0/(div*div),b0,c0/div**3n].map(String)
}

function conicSearch(n,ds,order,base,limit){
  const offsets=[0,-n,n],[i,j,k]=order,[d,e,f]=order.map(i=>ds[i]),q=offsets[k]-offsets[i];
  const [a,b,t]=base;
  const mods=[64,9,25,7,11,13,17,19,23,29,31],tables=mods.map(p=>{
    const s=new Uint8Array(p);for(let z=0;z<p;z++)s[mod(f*z*z,p)]=1;
    const ok=new Uint8Array(p*p);
    for(let i=0;i<p;i++)for(let j=0;j<p;j++){
      const A=mod(-a*(d*i*i+e*j*j)+2*e*b*i*j,p),T=mod(t*(d*i*i-e*j*j),p);
      ok[i*p+j]=s[mod(d*A*A+q*T*T,p)]
    }return ok
  });
  for(let m=1;m<=limit;m++)for(let l=-limit;l<=limit;l++){
    if(!tables.every((s,i)=>s[(m%mods[i])*mods[i]+mod(l,mods[i])]))continue;
    if(gcd(m,Math.abs(l))!==1)continue;
    const point=reconstruct(n,ds,order,base,m,l);
    if(point)return {point,parameters:[m,l]}
  }return null
}

function coveringSearch(prior){
  const out=[],orders=[[0,1,2],[0,2,1],[1,2,0]];
  for(const r of prior.unresolved){
    const points=r.points.slice(),found=[],cand=candidates(r.n,points);let attempts=0;
    for(const limit of [220,1000,2500]){
      if(classes(r.n,points).size===16)break;
      for(const ds of cand){
        if(classes(r.n,points).size===16)break;
        if(classes(r.n,points).has(`${ds[0]},${ds[1]}`))continue;
        for(const order of orders){
          const offs=[0,-r.n,r.n],base=findBase(offs[order[0]]-offs[order[1]],ds[order[0]],ds[order[1]]);
          if(!base)continue;
          attempts++;
          const hit=conicSearch(r.n,ds,order,base,limit);
          if(hit){
            const before=classes(r.n,points).size;points.push(hit.point);
            if(classes(r.n,points).size!==2*before)throw Error("no rank increase");
            found.push({ds,order,base,limit,...hit});break
          }
        }
      }
    }
    out.push({n:r.n,rank:Math.log2(classes(r.n,points).size)-2,candidates:cand.length,attempts,found,points});
  }
  return {certified:out.filter(r=>r.rank===2).length,unresolved:out.filter(r=>r.rank<2).map(r=>r.n),curves:out}
}

export {coveringSearch,reconstruct,classes};

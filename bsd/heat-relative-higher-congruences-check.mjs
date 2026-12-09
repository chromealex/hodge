// Exact cyclotomic inversion-fixed norm and primitive orbit counts; not actual Hecke L-value computations.
function verify(){
 const rows=[];
 let checks=0;
 const ok=(x,m)=>{if(!x)throw Error(m);checks++};
 for(const p of [5,13])for(const n of [1,2]){
  const m=p**n,h=m/p,e=m-h,modulus=p**(n+2);
  const mod=x=>(x%modulus+modulus)%modulus;
  const one=()=>{let a=Array(m).fill(0);a[0]=1;return a};
  const mon=(k,c=1)=>{let a=Array(m).fill(0);a[(k%m+m)%m]=mod(c);return a};
  function reduce(a){for(let k=m-1;k>=e;k--){let c=a[k];if(c)for(let j=0;j<p;j++)a[k-e+j*h]=mod(a[k-e+j*h]-c)}return a}
  const add=(a,b)=>a.map((x,i)=>mod(x+b[i]));
  const sc=(a,c)=>a.map(x=>mod(x*c));
  const mul=(a,b)=>{let c=Array(m).fill(0);for(let i=0;i<m;i++)if(a[i])for(let j=0;j<m;j++)if(b[j])c[(i+j)%m]=mod(c[(i+j)%m]+a[i]*b[j]);return reduce(c)};
  const reps=Array.from({length:(m-1)/2},(_,i)=>i+1).filter(x=>x%p);
  ok(reps.length===e/2,"inverse pairs");
  const t=k=>reduce(add(sc(one(),2),add(mon(k,-1),mon(-k,-1))));
  let N=one();for(const k of reps)N=mul(N,t(k));
  ok(N[0]===p&&N.slice(1).every(x=>x===0),"real uniformizer norm");
  let vals=[];
  for(const [a,b,c] of [[1,1,0],[1+p,0,0],[2,1,1],[p-1,2,1]]){
   let u=one();for(const k of reps){let x=t(k);u=mul(u,reduce(add(sc(one(),a),add(sc(x,b),sc(mul(x,x),c)))))}
   ok(u.slice(1).every(x=>x===0),"norm scalar");
   ok(u[0]%m===1||u[0]%m===m-1,"real norm group");
   if(u[0]%p===1)ok(u[0]%m===1,"positive residue selects norm subgroup");
   if(b===0&&c===0&&a===1+p){ok(u[0]%m===1&&u[0]%(p*m)!==1,"sharpness");}
   vals.push({a,b,c,normMod:u[0],modulus});
  }
  rows.push({p,n,e,realDegree:e/2,uniformizerNorm:p,units:vals});
 }
 let layers=[];
 for(const p of [5,13])for(let n=1;n<=4;n++){
  let e=(p-1)*p**(n-1),d=p**(2*n),d0=p**(2*n-2),cnt=d-d0;
  ok(cnt%e===0,"primitive orbit count");
  ok(cnt/e===(p+1)*p**(n-1),"square primitive orbit count formula");
  let S=4*(p+1)*(p**n-1)/(p-1)-8*n;
  let S0=4*(p+1)*(p**(n-1)-1)/(p-1)-8*(n-1);
  ok(S-S0===4*cnt/e-8,"Sha growth difference");
  layers.push({p,n,primitiveCharacters:cnt,orbits:cnt/e,valuationIncrement:S-S0});
 }
 return {status:"PASS",checks,rows,layers};
}
console.log(JSON.stringify(verify(),null,2));

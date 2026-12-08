const models={"864a1":[-3,6],"864b1":[-24,48],"864c1":[24,-16]};
function mod(a,p){return ((a%p)+p)%p;}

function pow(a,e,p){let r=1;a=mod(a,p);while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;}

function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}

function chi(a,p){const t=pow(a,(p-1)/2,p);return t===p-1?-1:t;}

function trace(p,A,B){let t=0;for(let x=0;x<p;x++)t-=chi(x*x*x+A*x+B,p);return t;}

function generate(prev){
 const candidates=prev.survivors.map(({name,d})=>({name,d}));
 const primes=Array.from({length:195},(_,i)=>i+5).filter(prime);
 const rows=[];
 for(const q of primes){
  const cset=new Set(Array.from({length:q},(_,c)=>pow(c,13,q)));
  const targets=candidates.map(({name,d})=>({name,d,target:mod(chi(d,q)*trace(q,...models[name]),13),ratios:new Set(),profiles:0,zero:[0,0,0],triples:[]}));
  // Cache only trace by (a=u^2,v), since a and its square roots give identical models.
  const cache=new Map();
  for(let u=0;u<q;u++)for(let v=0;v<q;v++){
   const a=pow(u,2,q),v3=pow(v,3,q),s=mod(a*a+v3,q);
   if(!cset.has(s)||[u,v,s].filter(t=>t===0).length>1)continue;
   const key=a*q+v;
   if(!cache.has(key))cache.set(key,trace(q,3*v,-2*a));
   const t=cache.get(key);
   // q=13 uses the ordinary unramified quotient (or supersingular type),
   // not an unramified full 13-torsion representation.
   const observed=mod(s===0&&q!==13?t*(q+1):t,13);
   const ratio=s===0?"inf":String(mod(v3*pow(s,q-2,q),q));
   for(const z of targets)if(z.target===observed){
    z.ratios.add(ratio);z.profiles++;
    [u,v,s].forEach((value,i)=>{if(!value)z.zero[i]++;});
    if(q===13)z.triples.push([u,v,s,t]);
   }
  }
  rows.push({q,targets:targets.map(z=>({...z,ratios:[...z.ratios].sort((a,b)=>a==="inf"?1:b==="inf"?-1:Number(a)-Number(b))}))});
 }
 return {schema:1,scope:"Stage 08 survivors; r=j/1728",rows};
}

function abs(n){return n<0n?-n:n;}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}

function normalize(n,d){if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}

function root(n,e){if(n<0n||!Number.isInteger(e)||e<1)throw Error("invalid root");let lo=0n,hi=1n;const E=BigInt(e);while(hi**E<=n)hi*=2n;while(hi-lo>1n){const m=(lo+hi)/2n;if(m**E<=n)lo=m;else hi=m;}return lo;}

function decodeRatio(n,d,e=13){
 if(!Number.isSafeInteger(e)||e<1||e%2===0)throw Error("positive odd exponent required");
 [n,d]=normalize(n,d);
 const base={n:String(n),d:String(d)},fail=reason=>({...base,ok:false,reason});
 if(!n||n===d)return fail("degenerate");
 const B=root(abs(n),3),C=root(d,e),U=root(abs(d-n),4);
 if(B**3n!==abs(n))return fail("numerator-not-cube");
 if(C**BigInt(e)!==d)return fail("denominator-not-power");
 if(U**4n!==abs(d-n))return fail("difference-not-fourth-power");
 const c=d>n?C:-C,b=(n>0n)===(c>0n)?B:-B;
 if(U**4n+b**3n!==c**BigInt(e)||gcd(U,b)!==1n||gcd(U,c)!==1n||gcd(b,c)!==1n)throw Error("reconstruction invariant");
 return {...base,ok:true,U:String(U),V:String(b),W:String(c),orientation:b>0n?"cube+fourth=odd":c>0n?"cube+odd=fourth":"fourth+odd=cube"};
}

function decodeJ(n,d,e=13){return decodeRatio(n,d*1728n,e);}

function curveJ(A,B){A=BigInt(A);B=BigInt(B);return normalize(1728n*4n*A**3n,4n*A**3n+27n*B**2n);}

function ratioAt(n,d,q){const Q=BigInt(q);[n,d]=normalize(n,d);const dn=Number((d%Q+Q)%Q);return dn===0?"inf":String(mod(Number((n%Q+Q)%Q)*pow(dn,q-2,q),q));}

function sieveJ(n,d,table){
 const [a,b]=normalize(n,d*1728n);
 let survivors=table.rows[0].targets.map(({name,d})=>({name,d})),rejected=[];
 for(const row of table.rows){const r=ratioAt(a,b,row.q);survivors=survivors.filter(t=>{const target=row.targets.find(z=>z.name===t.name&&z.d===t.d);if(target.ratios.includes(r))return true;rejected.push({...t,q:row.q,r});return false;});}
 return {survivors,rejected};
}
export {generate,decodeRatio,decodeJ,curveJ,ratioAt,sieveJ,models};

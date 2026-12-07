function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function mod(a,m){return (a%m+m)%m}

function pow(a,e,m){let r=1n;a=mod(a,m);while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r}

function inv(a,m){let r=m,s=mod(a,m),u=0n,v=1n;while(s){const q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!==1n)throw Error("nonunit");return mod(u,m)}

function factors(n){let out=[];for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;out.push(p);if(n%p===0)throw Error("non-squarefree")}if(n>1)out.push(n);return out}

function decomp(a,p){if(!a)throw Error("zero");let v=0;while(a%p===0n){a/=p;v++}return [v,a]}

function loc(a,p){const [v,u]=decomp(a,p);if(p===2n)return (v%2)*4+Number(mod(u,8n)-1n)/2;return (v%2)*2+(pow(u,(p-1n)/2n,p)===1n?0:1)}

function hilbert(a,b,p){
  const [v,u]=decomp(a,p),[w,z]=decomp(b,p);
  if(p===2n){const U=mod(u,8n),Z=mod(z,8n);return Number(mod((U-1n)*(Z-1n)/4n+BigInt(v)*(Z*Z-1n)/8n+BigInt(w)*(U*U-1n)/8n,2n))}
  return Number(mod(BigInt(v*w)*(p-1n)/2n+BigInt(w*(pow(u,(p-1n)/2n,p)===1n?0:1)+v*(pow(z,(p-1n)/2n,p)===1n?0:1)),2n))
}

function sqclassProduct(a,b){const g=gcd(BigInt(a),BigInt(b));return Number(BigInt(a)*BigInt(b)/(g*g))}

function tripleProduct(a,b){return a.map((v,i)=>sqclassProduct(v,b[i]))}

function key(a){return a.join(",")}

function localSamples(n,p){
  const N=BigInt(n),P=BigInt(p),off=[0n,-N,N],map=new Map(),want=p===2?8:4;
  function add(X,T){
    const vals=off.map(o=>X+o*T*T);
    if(vals.some(x=>x===0n)||loc(vals.reduce((a,b)=>a*b,1n),P)!==0)return;
    const k=key(vals.map(x=>loc(x,P)));
    if(!map.has(k))map.set(k,[]);
    const a=map.get(k);
    if(a.length<12&&!a.some(([x,t])=>x===X&&t===T))a.push([X,T]);
  }
  for(const T of [1n,P,P*P,P**3n]){
    for(let i=1;i<=Math.max(64,Math.min(p*4,4000));i++){
      const X=BigInt(i);
      for(const o of off)for(let k=0;k<=(p===2?6:3);k++)for(const s of [-1n,1n])add(-o*T*T+s*P**BigInt(k)*X,T);
      if(map.size===want&&[...map.values()].every(x=>x.length===12))break;
    }
    if(map.size===want&&[...map.values()].every(x=>x.length===12))break;
  }
  if(map.size!==want)throw Error("incomplete local image n="+n+" p="+p+" "+map.size+"/"+want);
  return map
}

function selmerBasis(n,s){
  if(!Number.isInteger(n)||n<2||n>100000||!Number.isInteger(s)||s<0||s>12)throw Error("unsupported range");
  const ps=[...new Set([2,...factors(n)])],div=[1];
  for(const p of ps)div.push(...div.map(d=>d*p));
  const local=ps.map(p=>[p,localSamples(n,p)]),all=[];
  for(const a of div)for(const b of div){
    const ds=[a,b,sqclassProduct(a,b)];
    if(local.every(([p,m])=>m.has(key(ds.map(d=>loc(BigInt(d),BigInt(p)))))))all.push(ds)
  }
  if(all.length!==2**(s+1))throw Error("Selmer dimension mismatch "+n+" "+all.length);
  const tors=[n,2,sqclassProduct(n,2)],space=new Map([["1,1,1",[1,1,1]],[key(tors),tors]]),basis=[];
  if(!all.some(a=>key(a)===key(tors)))throw Error("torsion missing");
  for(const a of all){
    if(space.has(key(a)))continue;
    basis.push(a);
    for(const b of [...space.values()]){const c=tripleProduct(a,b);space.set(key(c),c)}
  }
  if(basis.length!==s)throw Error("bad basis");
  return {basis,local}
}

function tangent(n,ds,i){
  const j=(i+1)%3,k=(i+2)%3,off=[0,-n,n],h=off[j]-off[k],d=ds[j],e=ds[k];
  function finish(A,B,T){
    A=BigInt(A);B=BigInt(B);T=BigInt(T);
    if(BigInt(d)*A*A-BigInt(e)*B*B!==BigInt(h)*T*T||(!A&&!B&&!T))throw Error("not on conic");
    const g=gcd(gcd(A,B),T);A/=g;B/=g;T/=g;
    const L=[-BigInt(h)*T,0n,0n,0n];L[j+1]=BigInt(d)*A;L[k+1]=-BigInt(e)*B;
    const l=L.reduce(gcd,0n);
    return {base:[T,A,B],line:L.map(x=>x/l)}
  }
  if(d===e)return finish(1,1,0);
  for(let t=1;t<=512;t++)for(let a=0;a<=2048;a++){
    const v=d*a*a-h*t*t;
    if(v<0||v%e)continue;
    const b=Math.floor(Math.sqrt(v/e));
    if(b*b*e===v)return finish(a,b,t)
  }
  return null
}

function sqrtPadic(a,b,p,K){
  if(!a)return 0n;
  const [v,u]=decomp(a,p),[w,z]=decomp(b,p),r=v-w;
  if(r<0||r%2)throw Error("nonintegral or nonsquare local root");
  const M=p**BigInt(K+2),q=mod(u*inv(z,M),M);
  let x=0n;
  if(p===2n){
    if(q%8n!==1n)throw Error("not square at 2");
    let roots=[1n,3n,5n,7n],m=8n;
    while(m<M){
      const next=m*2n;
      roots=roots.flatMap(x=>[x,x+m]).filter(x=>mod(x*x-q,next)===0n);
      m=next;
    }
    if(!roots.length)throw Error("2-adic lift failed");x=roots[0]
  }else{
    for(let a=1n;a<p;a++)if(mod(a*a-q,p)===0n){x=a;break}
    if(!x)throw Error("not square");
    const d=inv(2n*x,p);
    for(let m=p;m<M;m*=p){const t=mod(((q-x*x)/m)*d,p);x+=m*t}
  }
  return mod(x*p**BigInt(r/2),p**BigInt(K));
}

function localEval(n,ds,p, samples,lines,target,K=12){
  const P=BigInt(p),M=P**BigInt(K),N=BigInt(n);
  for(const [X,T] of samples){
    const vals=[X,X-N*T*T,X+N*T*T];
    let roots;
    try{roots=vals.map((a,i)=>sqrtPadic(a,BigInt(ds[i]),P,K))}catch(e){if(e.message==="nonintegral or nonsquare local root")continue;throw e}
    for(let sign=0;sign<8;sign++){
      const Q=[T,...roots.map((x,i)=>mod(sign&(1<<i)?-x:x,M))];
      const v=lines.map(L=>mod(L.reduce((a,b,i)=>a+b*Q[i],0n),M));
      if(v.some(a=>!a||decomp(a,P)[0]>K-(p===2?3:1)))continue;
      const bits=v.map((a,i)=>hilbert(a,BigInt(target[i]),P));
      return {p,X:String(X),T:String(T),roots:Q.slice(1).map(String),values:v.map(String),bits,bit:bits.reduce((a,b)=>a^b,0)}
    }
  }
  return null
}

function pairing(n,s){
  const {basis,local}=selmerBasis(n,s),m=Array.from({length:s},()=>Array(s).fill(0)),certificates=[];
  for(let i=0;i<s;i++){
    const ds=basis[i],ts=[0,1,2].map(j=>tangent(n,ds,j));
    if(ts.some(x=>!x))return {n,basis,unresolved:"conic search"};
    const row={ds,tangents:ts.map(t=>({base:t.base.map(String),line:t.line.map(String)})),entries:[]};
    for(let j=0;j<s;j++){
      const target=basis[j],ev=[];
      for(const [p,map] of local){
        const samples=map.get(key(ds.map(d=>loc(BigInt(d),BigInt(p)))));
        const e=localEval(n,ds,p,samples,ts.map(t=>t.line),target);
        if(!e)return {n,basis,unresolved:"local tangent evaluation at "+p};
        ev.push(e)
      }
      m[i][j]=ev.reduce((a,b)=>a^b.bit,0);
      row.entries.push({target,places:ev,bit:m[i][j]})
    }certificates.push(row)
  }
  for(let i=0;i<s;i++)for(let j=0;j<s;j++)if(m[i][j]!==m[j][i]||(i===j&&m[i][j]))throw Error("not alternating n="+n+" "+JSON.stringify(m));
  let r=0,rows=m.map(a=>a.reduce((x,b,j)=>x+(b<<j),0));
  for(let j=0;j<s;j++){const i=rows.findIndex((a,k)=>k>=r&&(a&(1<<j)));if(i<0)continue;[rows[i],rows[r]]=[rows[r],rows[i]];for(let k=r+1;k<s;k++)if(rows[k]&(1<<j))rows[k]^=rows[r];r++}
  return {n,basis,matrix:m,pairingRank:r,upper:s-r,certificates}
}

function test(){
  for(const [a,b,p,v] of [[-1,-1,2,1],[2,2,2,0],[2,-1,2,0],[-2,-1,2,1],[3,3,3,1],[3,2,3,1],[5,2,5,1]])if(hilbert(BigInt(a),BigInt(b),BigInt(p))!==v)throw Error("Hilbert oracle");
  for(const p of [2n,3n,5n,17n])for(let i=1n;i<24n;i++){const m=p**12n,r=sqrtPadic(i*i,1n,p,12);if(mod(r*r-i*i,m))throw Error("sqrt oracle")}
}

export {hilbert,sqrtPadic,selmerBasis,pairing,test};

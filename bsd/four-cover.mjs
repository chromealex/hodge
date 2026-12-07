function mod(a,m){return (a%m+m)%m}

function pow(a,e,m){let r=1n;a=mod(a,m);while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r}

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function inv(a,m){let r=m,s=mod(a,m),u=0n,v=1n;while(s){const q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!==1n)throw Error("nonunit");return mod(u,m)}

function factors(n){let out=[];for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;out.push(p);if(n%p===0)throw Error("non-squarefree")}if(n>1)out.push(n);return out}

function decomp(a,p){if(!a)throw Error("zero");let v=0;while(a%p===0n){a/=p;v++}return [v,a]}

function loc(a,p){const [v,u]=decomp(a,p);if(p===2n)return (v%2)*4+Number(mod(u,8n)-1n)/2;return (v%2)*2+(pow(u,(p-1n)/2n,p)===1n?0:1)}

function sqrtPadic(a,b,p,K){
  const [v,u]=decomp(a,p),[w,z]=decomp(b,p),r=v-w;
  if(r<0||r%2)throw Error("nonintegral or nonsquare local root");
  const M=p**BigInt(K+2),q=mod(u*inv(z,M),M);
  let x=0n;
  if(p===2n){
    if(q%8n!==1n)throw Error("not square at 2");
    let roots=[1n,3n,5n,7n],m=8n;
    while(m<M){const next=m*2n;roots=roots.flatMap(x=>[x,x+m]).filter(x=>mod(x*x-q,next)===0n);m=next}
    x=roots[0];
  }else{
    for(let a=1n;a<p;a++)if(mod(a*a-q,p)===0n){x=a;break}
    if(!x)throw Error("not square");
    const d=inv(2n*x,p);
    for(let m=p;m<M;m*=p)x+=m*mod(((q-x*x)/m)*d,p);
  }
  return mod(x*p**BigInt(r/2),p**BigInt(K))
}

function isqrt(n){if(n<0n)throw Error("negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function checkTangents(n,row){
  const ds=row.ds.map(BigInt),off=[0n,-BigInt(n),BigInt(n)];
  for(let i=0;i<3;i++){const j=(i+1)%3,k=(i+2)%3,h=off[j]-off[k],[T,A,B]=row.tangents[i].base.map(BigInt),L=row.tangents[i].line.map(BigInt);
    if(ds[j]*A*A-ds[k]*B*B!==h*T*T||gcd(gcd(T,A),B)!==1n)throw Error("bad conic");
    const raw=[-h*T,0n,0n,0n];raw[j+1]=ds[j]*A;raw[k+1]=-ds[k]*B;
    const g=raw.reduce(gcd,0n);
    if(raw.some((x,i)=>x/g!==L[i]))throw Error("bad tangent")
  }
}

function localImage(n,row,p,K=18){
  const P=BigInt(p),M=P**BigInt(K),N=BigInt(n),ds=row.ds.map(BigInt),lines=row.tangents.map(x=>x.line.map(BigInt)),target=ds.map(d=>loc(d,P)),want=p===2?8:4,map=new Map();
  function add(X,T){
    const vals=[X,X-N*T*T,X+N*T*T];
    if(vals.some((a,i)=>!a||loc(a,P)!==target[i]||decomp(a,P)[0]<decomp(ds[i],P)[0]))return;
    const roots=vals.map((a,i)=>sqrtPadic(a,ds[i],P,K));
    for(let s=0;s<8;s++){
      const Q=[T,...roots.map((x,i)=>mod(s&(1<<i)?-x:x,M))];
      const v=lines.map(L=>mod(L.reduce((a,b,i)=>a+b*Q[i],0n),M));
      if(v.some(a=>!a||decomp(a,P)[0]>K-(p===2?3:1)))continue;
      const k=[loc(v[0]*v[2],P),loc(v[1]*v[2],P)].join(",");
      if(!map.has(k))map.set(k,{X:String(X),T:String(T),roots:Q.slice(1).map(String),values:v.map(String)});
    }
  }
  // Existing certified points first; then search additional local points.
  for(const entry of row.entries)for(const e of entry.places)if(e.p===p)add(BigInt(e.X),BigInt(e.T));
  outer:for(const T of [1n,P,P*P,P**3n])for(let x=1;x<=Math.max(64,Math.min(p*4,4000));x++){
    if(map.size>=want)break outer;
    for(const o of [0n,-N,N])for(let k=0;k<=(p===2?6:3);k++)for(const s of [-1n,1n])add(-o*T*T+s*P**BigInt(k)*BigInt(x),T);
  }
  if(map.size!==want)throw Error("local image incomplete n="+n+" p="+p+" "+map.size+"/"+want);
  return map
}

function realImage(n,row){
  const ds=row.ds.map(BigInt),L=row.tangents.map(t=>t.line.map(BigInt)),S=1n<<80n,N=BigInt(n),map=new Map();
  for(let x=n+1;x<=n+32&&map.size<2;x++){
    const vals=[BigInt(x),BigInt(x)-N,BigInt(x)+N],a=vals.map((v,i)=>isqrt(v*S*S/ds[i]));
    for(let s=0;s<8;s++){
      const bounds=a.map((r,i)=>s&(1<<i)?[-r-1n,-r]:[r,r+1n]);
      const signs=[];
      for(const line of L){
        let lo=line[0]*S,hi=lo;
        for(let i=0;i<3;i++){const z=line[i+1];lo+=z*bounds[i][z<0n?1:0];hi+=z*bounds[i][z<0n?0:1]}
        if(lo>0n)signs.push(0);else if(hi<0n)signs.push(1);else break
      }
      if(signs.length!==3)continue;
      const k=[signs[0]^signs[2],signs[1]^signs[2]].join(",");
      if(!map.has(k))map.set(k,{x,signMask:s,signs})
    }
  }
  if(map.size!==2)throw Error("real image incomplete n="+n);
  return map
}

function lift(n,row){
  checkTangents(n,row);
  const ps=[...new Set([2,...factors(n)])],div=[1];
  for(const p of ps)div.push(...div.map(d=>d*p));
  const signed=div.flatMap(d=>[d,-d]),finite=ps.map(p=>[p,localImage(n,row,p)]),real=realImage(n,row),lifts=[];
  for(const a of signed)for(const b of signed){
    const sign=[a<0?1:0,b<0?1:0].join(",");
    if(!real.has(sign))continue;
    const keys=finite.map(([p])=>[loc(BigInt(a),BigInt(p)),loc(BigInt(b),BigInt(p))].join(","));
    if(!finite.every(([,m],i)=>m.has(keys[i])))continue;
    lifts.push({a,b,real:real.get(sign),finite:finite.map(([p,m],i)=>({p,...m.get(keys[i])}))})
  }
  return {ds:row.ds,tangents:row.tangents,lifts};
}

function run(prior){
  const rows=[];
  for(const r of prior.rows){
    try{
      const covers=r.certificates.map(c=>lift(r.n,c));
      if(covers.some(c=>Boolean(c.lifts.length)!==(r.pairingRank===0)))throw Error("Cassels consistency failure");
      rows.push({n:r.n,pairingRank:r.pairingRank,covers});
    }catch(e){rows.push({n:r.n,unresolved:e.message})}
  }
  return rows
}

export {lift,run};

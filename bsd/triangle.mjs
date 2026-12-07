function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}

function kernels(N){
  const k=new Uint32Array(N+1);
  for(let i=1;i<=N;i++)k[i]=i;
  for(let p=2;p*p<=N;p++)if(k[p]===p){
    const s=p*p;
    for(let j=s;j<=N;j+=s)while(k[j]%s===0)k[j]/=s;
  }
  return k;
}

function sqrtInt(n){
  if(n<0n)throw Error("negative radicand");
  if(n<2n)return n;
  let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));
  while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}
}

function trianglePoint(n,u,v){
  const N=BigInt(n),U=BigInt(u),V=BigInt(v),area=U*V*(U*U-V*V);
  if(area%N)throw Error("bad area");
  const k=sqrtInt(area/N);
  if(N*k*k!==area)throw Error("not a square");
  return [N*U*V,V,N*N*k*V].map(String);
}

function reducePoint(point){
  const [a,b,c]=point.map(BigInt),d=gcd(a<0n?-a:a,b*b),den=b*b/d,B=sqrtInt(den);
  if(B*B!==den||b%B!==0n)throw Error("non-square reduced denominator");
  const k=b/B;
  if(c%(k*k*k)!==0n)throw Error("nonintegral y numerator");
  return [a/d,B,c/(k*k*k)].map(String);
}

function search(nList,limit,certificate){
  if(!Number.isInteger(limit)||limit<2||limit>8000)throw Error("limit 2..8000");
  const map=new Map(nList.map(n=>[n,{n,points:[],uv:[],rank:0}]));
  const k=kernels(2*limit);let unresolved=map.size,visited=0;
  for(let u=2;u<=limit&&unresolved;u++)for(let v=1;v<u&&unresolved;v++){
    if(gcd(u,v)!==1)continue;
    visited++;
    const a=k[u-v],b=k[u+v],n=k[u]*k[v]*a*b/(a%2===0&&b%2===0?4:1);
    const item=map.get(n);
    if(!item||item.rank===2)continue;
    const p=reducePoint(trianglePoint(n,u,v));
    const rank=certificate(n,[...item.points,p]).lower;
    if(rank>item.rank){item.points.push(p);item.uv.push([u,v]);item.rank=rank;if(rank===2)unresolved--}
  }
  return {limit,visited,certified:map.size-unresolved,unresolved:[...map.values()].filter(x=>x.rank<2),witnesses:[...map.values()].filter(x=>x.rank===2)};
}

export {gcd,kernels,sqrtInt,trianglePoint,reducePoint,search};

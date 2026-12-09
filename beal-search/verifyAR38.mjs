// AR38 exact BigInt constructive and curve-reduction regression.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function eg(a,b){if(!b)return[a,1n,0n];const[g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
 function inv(a,m){if(m===1n)return 0n;const[g,x]=eg(mod(a,m),m);assert(g===1n,"inverse");return mod(x,m)}
 function pm(a,e,m){let v=1n;a=mod(a,m);while(e){if(e&1n)v=v*a%m;a=a*a%m;e>>=1n}return v}
 function phi(m){let n=m,v=m;for(let p=2n;p*p<=n;p++){if(n%p)continue;v=v/p*(p-1n);while(n%p===0n)n/=p}if(n>1n)v=v/n*(n-1n);return v}
 function ring(p,m){
  const one=Array(p).fill(0n);one[0]=1n;const t=Array(p).fill(0n);t[1]=1n;
  const eq=(a,b)=>a.every((x,i)=>mod(x-b[i],m)===0n);
  function mul(a,b){const r=Array(p).fill(0n);for(let i=0;i<p;i++)for(let j=0;j<p;j++)r[(i+j)%p]+=a[i]*b[j]*(i+j>=p?2n:1n);return r.map(x=>mod(x,m))}
  function pow(a,e){let v=one;while(e){if(e&1n)v=mul(v,a);e>>=1n;if(e)a=mul(a,a)}return v}
  const eps=t.map((x,i)=>i===0?mod(-1n,m):x),epsInv=Array(p).fill(1n);
  assert(eq(mul(eps,epsInv),one),"unit inverse");
  return {one,t,eq,mul,pow,eps,epsInv};
 }
 let triples=0,local=0,defects=0,primitive=0,balanced=0,scale=0,curveLabels=0,k0Checks=0,k0Hits=0;
 const summaries=[];
 for(const [p,q,d,M,s] of [[3,5,11,15n,3],[3,5,17,225n,7],[3,7,11,21n,9],[5,3,7,15n,4],[5,7,17,35n,8],[7,5,23,35n,6]]){
 const P=BigInt(p),Q=BigInt(q),D=BigInt(d),two=2n**BigInt(s),N=2n*M*D*D;
 assert(D%P===2n&&gcd(D,2n*M)===1n&&M%(P*Q)===0n,"fixture data");
 const ord=ring(p,M),even=ring(p,two);
 for(let k=1n;k<=3n;k++){
 const r=1n+2n*P*Q*phi(M)*k,H=2n**r,Z=2n**((r-1n)/P);
 let a=1n;while(pm(a,P,D)!==H%D)a++;
 assert(a<D&&a>0n,"fresh prime root");
 const j=mod(((H-a**P)/D-1n)*inv(P*a**(P-1n),D),D),target=a+D*j;
 const residue=1n+2n*M*mod((target-1n)*inv(2n*M,D*D),D*D),A=Z+mod(residue-Z,N),Y=H-A**P;
 assert(Y>1n&&A>1n&&gcd(A,Y)===1n&&A%2n===1n&&Y%2n===1n,"primitive triple");primitive++;
 assert(A**P*3n>H&&A**P*3n<2n*H,"balance");balanced++;
 assert(Y%(D*D)===D,"defect valuation exactly one");defects++;
 assert(r%(2n*P*Q)===1n&&Y%M===1n&&A%M===1n,"progression");
 const oddAlpha=ord.pow(ord.t,r);oddAlpha[0]=mod(oddAlpha[0]-A,M);
 assert(ord.eq(oddAlpha,ord.eps),"odd local unit identity");local+=2;
 const alpha=even.pow(even.t,r);alpha[0]=mod(alpha[0]-A,two);
 const unit=even.mul(even.epsInv,alpha),G=2n**(BigInt(s)*P-1n),beta=even.pow(unit,inv(Q,G));
 assert(even.eq(even.mul(even.eps,even.pow(beta,Q)),alpha),"dyadic unit root");
 const b=pm(Y,inv(Q,2n**BigInt(s-1)),two);assert(pm(b,Q,two)===Y%two,"dyadic scalar root");local+=2;
 // Simultaneous CRT lift of beta and b, using the same fixed epsilon.
 const crt=(v,w)=>v+M*mod((w-v)*inv(M,two),two);
 const all=ring(p,M*two),B=crt(1n,b),Beta=beta.map((v,i)=>crt(i===0?1n:0n,v)),u=all.pow(all.t,r);u[0]=mod(u[0]-A,M*two);
 assert(all.eq(all.mul(all.eps,all.pow(Beta,Q)),u)&&pm(B,Q,M*two)===Y%(M*two),"simultaneous lift");local+=2;
 triples++;
 }
 summaries.push({p,q,d,M:String(M),precision2:s});
 }
 const forbidden=new Set([2,7,11,14]),labels=[];
 for(let s=0;s<15;s++)if(s%3!==0&&s%5!==0&&!forbidden.has(s))labels.push(s);
 assert(labels.join(",")==="1,4,8,13","remaining twists");curveLabels=labels.length;
 // Identity for arbitrary integer bases (not claiming they solve).
 for(const s of labels)for(let k=0n;k<6n;k++)for(const A of [3n,5n,7n])for(const B of [3n,5n]){
 const den=2n**(15n*k),dx=2n**(5n*k),dy=2n**(3n*k);
 assert(dx**3n===den&&dy**5n===den&&(2n**BigInt(s))*den===2n**(15n*k+BigInt(s)),"scale");
 assert((A**3n+B**5n)*dx**3n*dy**5n===(A**3n*dy**5n+B**5n*dx**3n)*den,"cross multiplication");scale++;
 }
 for(const s of labels){if(s<3)continue;const H=2n**BigInt(s);
 for(let B=3n;B**5n<H;B+=2n)for(let A=3n;A**3n<=H-B**5n;A+=2n){k0Checks++;if(A**3n+B**5n===H)k0Hits++}
 }
 assert(k0Hits===0&&triples===18&&curveLabels===4,"coverage");
 return {status:"PASS",triples,local,defects,primitive,balanced,scale,curveLabels,labels,k0Checks,k0Hits,summaries};
}
console.log(JSON.stringify(verify(),null,2));

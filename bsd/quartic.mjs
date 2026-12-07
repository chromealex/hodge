function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function isqrt(n){if(n<0n)throw Error("negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function add(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n))}

function scale(a,k){return a.map(x=>x*k)}

function mul(a,b){const r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r}

function zero(a){return a.every(x=>x===0n)}

function invariants(f){const [e,d,c,b,a]=f;return {I:12n*a*e-3n*b*d+c*c,J:72n*a*c*e+9n*b*c*d-27n*a*d*d-27n*b*b*e-2n*c*c*c}}

function quartic(n,row){
  const ds=row.ds.map(BigInt),N=BigInt(n),off=[0n,-N,N];
  const i=0,j=1,k=2,h=off[j]-off[k],q=[ds[j],-ds[k],-h];
  const [T,A,B]=row.tangents[i].base.map(BigInt),P=[A,B,T];
  if(P.reduce((s,x,j)=>s+q[j]*x*x,0n)!==0n||P.reduce(gcd,0n)!==1n)throw Error("invalid contact");
  const pivot=P.findIndex(x=>x!==0n),ind=[0,1,2].filter(j=>j!==pivot);
  const V=Array.from({length:3},()=>[0n,0n]);
  V[ind[0]]=[0n,1n];V[ind[1]]=[1n,0n];
  let Q=[0n,0n,0n],L=[0n,0n];
  for(let j=0;j<3;j++){Q=add(Q,scale(mul(V[j],V[j]),q[j]));L=add(L,scale(V[j],q[j]*P[j]))}
  let U=P.map((a,j)=>add(scale(Q,a),scale(mul(L,V[j]),-2n)));
  const g=U.flat().reduce(gcd,0n);
  U=U.map(a=>a.map(x=>x/g));
  const [u,v,t]=U;
  if(!zero(add(add(scale(mul(u,u),ds[j]),scale(mul(v,v),-ds[k])),scale(mul(t,t),-h))))throw Error("parametrization not on conic");
  let f=scale(add(scale(mul(u,u),ds[j]),scale(mul(t,t),off[i]-off[j])),ds[i]);
  // Remove only square integer content, preserving the Q-isomorphism class.
  let content=f.reduce(gcd,0n),square=1n,c=content;
  for(let p=2n;p*p<=c;p++){let k=0;while(c%p===0n){c/=p;k++}square*=p**BigInt(Math.floor(k/2))}
  f=f.map(a=>a/(square*square));
  const {I,J}=invariants(f),disc=4n*I**3n-J*J;
  if(J!==0n||disc<=0n)throw Error("bad quartic invariants n="+n);
  const num=27n*I,den=N*N,dg=gcd(num,den),r=num/dg,s=den/dg,rr=isqrt(isqrt(r)),ss=isqrt(isqrt(s));
  if(rr**4n!==r||ss**4n!==s)throw Error("Jacobian twist mismatch n="+n+" "+r+"/"+s);
  return {ds:row.ds,contact:P.map(String),pivot,conic:U.map(a=>a.map(String)),yScale:String(square),coefficients:f.map(String),I:String(I),J:String(J),discriminantNumerator:String(disc),jacobianScale:[String(rr),String(ss)]};
}

function run(prior){
  return prior.rows.map(r=>({n:r.n,pairingRank:r.pairingRank,covers:r.certificates.map(c=>quartic(r.n,c))}))
}

export {quartic,run};

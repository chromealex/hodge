const S=1n<<72n;

function floor(n,d){return n>=0n?n/d:(n-d+1n)/d}

function ceil(n,d){return -floor(-n,d)}

function mul(a,b,up=false){return (up?ceil:floor)(a*b,S)}

function atanInv(q){
  let l=0n,h=0n;
  for(let j=0;j<64;j++){
    const d=BigInt(2*j+1)*BigInt(q)**BigInt(2*j+1),v=(j%2?-1n:1n)*S;
    l+=floor(v,d);h+=ceil(v,d)
  }
  return [l,h+ceil(S,129n*BigInt(q)**129n)]
}

function constants(){
  const [a,b]=atanInv(5),[c,d]=atanInv(239);
  const pi=[16n*a-4n*d,16n*b-4n*c],r=integerSqrt(2n*S*S);
  return {pi,sqrt2:[r,r+1n]}
}

function integerSqrt(n){
  if(n<0n)throw Error("negative");if(n<2n)return n;
  let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}
}

function expBound(x){
  if(x<0n||x>2n*S)throw Error("exp argument outside proof range");
  let l=0n,h=0n,xp=1n,sp=1n,fac=1n;
  for(let j=0;j<=32;j++){
    const v=(j%2?-1n:1n)*S*xp,d=sp*fac;
    if(j<=31)l+=floor(v,d);
    h+=ceil(v,d);
    xp*=x;sp*=S;fac*=BigInt(j+1)
  }return [l,h]
}

function logBound(a,b){
  const x=a-b,y=a+b;
  if(x<0n||3n*x>y)throw Error("log argument must be in [1,2]");
  let l=0n,h=0n;
  for(let j=0;j<26;j++){
    const k=BigInt(2*j+1),v=2n*S*x**k,d=k*y**k;
    l+=floor(v,d);h+=ceil(v,d)
  }
  h+=ceil(9n*S,212n*3n**53n);
  return [l,h]
}

function primeTable(M){
  const composite=new Uint8Array(M+1),out=[];
  for(let p=2;p<=M;p++)if(!composite[p]){
    if(p*p<=M)for(let k=p*p;k<=M;k+=p)composite[k]=1;
    if(p===2)continue;
    let a=0;
    if(p%4===1){
      const sq=new Uint8Array(p);
      for(let y=1;y<p;y++)sq[y*y%p]=1;
      for(let x=0;x<p;x++){
        const f=((x*x%p*x-x)%p+p)%p;
        if(f)a+=sq[f]?-1:1;
      }
    }
    out.push([p,a])
  }return out
}

function leg(n,p){
  let x=n%p;if(!x)return 0;let k=(p-1)/2,y=1;
  while(k){if(k%2)y=y*x%p;x=x*x%p;k=Math.floor(k/2)}
  if(y!==1&&y!==p-1)throw Error("bad Legendre");return y===1?1:-1
}

function coefficients(n,M,table){
  const a=new Int32Array(M+1);a[1]=1;
  for(const [p,b] of table){
    if(p>M)break;if(n%p===0)continue;
    const c=b*leg(n,p);
    for(let q=p,v=c,w=1;q<=M;q*=p){
      for(let j=1;j*q<=M;j++)if(j%p!==0)a[j*q]=a[j]*v;
      [v,w]=[c*v-p*w,v];
    }
  }return a
}

function fixedFloat(x){
  if(!Number.isFinite(x))throw Error("nonfinite float");
  const v=new DataView(new ArrayBuffer(8));v.setFloat64(0,x);
  const bits=v.getBigUint64(0),e=Number((bits>>52n)&2047n),m=(bits&((1n<<52n)-1n))+(e?1n<<52n:0n);
  const num=bits>>63n?-m:m,k=(e?e-1023:-1022)-52+72;
  return k>=0?[num<<BigInt(k),num<<BigInt(k)]:[floor(num,1n<<BigInt(-k)),ceil(num,1n<<BigInt(-k))];
}

function polynomial(a,M,ql,qh){
  // q is an exact dyadic binary64 number, with |q-exp(-ct)| <= 2^-47.
  if(ql<0n||qh>S||ql>qh||qh-ql>1n<<24n)throw Error("wide exponential interval");
  const q=Number(ql>>24n)/2**48;
  let v=0;
  for(let j=M;j>=1;j--)v=(v+a[j])*q;
  // Absolute Horner roundoff + input perturbation <= 2^-44 (M+1)^3.
  const [l,h]=fixedFloat(v),err=BigInt(M+1)**3n*(S>>44n);
  return [l-err,h+err];
}

function intervalProduct(a,b){
  const p=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];
  return [floor(p.reduce((a,b)=>a<b?a:b),S),ceil(p.reduce((a,b)=>a>b?a:b),S)]
}

function derivative(n,table,K=64){
  if(!Number.isInteger(n)||n<1||n>1000||![1,2,3].includes(n%8)||!Number.isInteger(K)||K<32||K>256||K%2)throw Error("unsupported n or quadrature");
  const {pi,sqrt2}=constants(),N=BigInt(n),kk=BigInt(K);
  const c=n%2?[floor(pi[0]*S,2n*N*sqrt2[1]),ceil(pi[1]*S,2n*N*sqrt2[0])]:[floor(pi[0],2n*N),ceil(pi[1],2n*N)];
  if(c[0]*N<=S)throw Error("c lower bound");
  const M0=32*n,a=coefficients(n,M0,table),L2=logBound(2n,1n);
  let lower=0n,upper=0n,T=1,panels=0;
  for(let A=1;A<64*n;A*=2){
    T=2*A;const M=Math.ceil(M0/A),aa=BigInt(A);
    const xl=floor(c[0]*aa,kk),xh=ceil(c[1]*aa,kk);
    const ql=expBound(xh)[0],qh=expBound(xl)[1];
    let el=S,eu=S;
    for(let j=0;j<K;j++){el=mul(el,ql);eu=mul(eu,qh,true)}
    let il=0n,iu=0n;
    for(let j=0;j<=K;j++){
      const v=polynomial(a,M,el,eu);
      const lg=logBound(BigInt(K+j),kk);
      lg[0]+=BigInt(panels)*L2[0];lg[1]+=BigInt(panels)*L2[1];
      const w=[mul(lg[0],lg[0]),mul(lg[1],lg[1],true)];
      const [l,h]=intervalProduct(v,w);
      const weight=BigInt(j===0||j===K?1:j%2?4:2);
      il+=weight*l;iu+=weight*h;
      el=mul(el,ql);eu=mul(eu,qh,true);
    }
    lower+=floor(aa*il,3n*kk);upper+=ceil(aa*iu,3n*kk);panels++;
  }
  const quadrature=ceil(8n*7036n*N*N*S,180n*kk**4n);
  const coefficientTail=ceil(384n*N*N*S,1n<<34n);
  const timeTail=ceil(N*N*S,1n<<47n);
  const err=quadrature+coefficientTail+timeTail;
  return {n,K,panels,T,terms:M0,lower:floor(lower-err,S).toString(),upper:ceil(upper+err,S).toString(),positive:lower>err,quadratureMilli:ceil(1000n*quadrature,S).toString(),tailMilli:ceil(1000n*(coefficientTail+timeTail),S).toString()}
}

function test(table){
  const {pi,sqrt2}=constants();
  if(!(pi[0]*10n**18n>3141592653589793238n*S&&pi[1]*10n**18n<3141592653589793239n*S))throw Error("pi oracle");
  if(sqrt2[0]**2n>2n*S*S||sqrt2[1]**2n<2n*S*S)throw Error("sqrt2 oracle");
  const x=coefficients(34,29,table);
  if(JSON.stringify([...x].slice(1))!==JSON.stringify([1,0,0,0,-2,0,0,0,-3,0,0,0,-6,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,0,-10]))throw Error("known coefficient oracle");
  for(const n of [1,5,6,34,41,995])for(const [p,b] of table){
    if(p>101)break;
    if(n%p===0)continue;
    let cnt=1;
    for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((y*y-x*x*x+n*n*x)%p===0)cnt++;
    if(b*leg(n,p)!==p+1-cnt)throw Error("twist coefficient mismatch");
  }
  if(JSON.stringify(fixedFloat(-0.5).map(String))!==JSON.stringify([String(-S/2n),String(-S/2n)]))throw Error("fixed float oracle");
  return true;
}

export {primeTable,coefficients,derivative,test,S,floor,ceil,mul,constants,expBound,logBound,leg,fixedFloat,intervalProduct};

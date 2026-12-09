// Inert Weber faithful-component residue certificate: actual torsion and prime witnesses checked from scratch.
function verifyInert(fixture) {
 const {p,l:ls,i:is,Q:qs}=fixture,P=BigInt(p),m=P**3n,N=68*p,d=p*p-1,n=d/2;
 const mod=(a,b)=>(a%b+b)%b, ck=(v,s)=>{if(!v)throw Error(s)};
 const prime=x=>{if(x<2n)return false;for(let i=2n;i*i<=x;i+=i===2n?1n:2n)if(x%i===0n)return false;return true};
 ck(p%4===3&&p<=1000&&prime(P),"inert prime");
 const prod=([a,b],[c,e],q)=>[mod(a*c-b*e,q),mod(a*e+b*c,q)];
 function gp(a,k,q){let r=[1n,0n];while(k){if(k%2n)r=prod(r,a,q);a=prod(a,a,q);k/=2n}return r}
 const key=([a,b])=>a+":"+b,one=a=>a[0]===1n&&a[1]===0n;
 let z,logs;outer:for(let a=0n;a<P;a++)for(let b=0n;b<P;b++){if(!a&&!b)continue;let w=[1n,0n],map=new Map();for(let j=0;j<d;j++){map.set(key(w),j);w=prod(w,[a,b],P)}if(map.size===d){z=[a,b];logs=map;break outer}}
 ck(z,"primitive");
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 const md=(a,b)=>(a%b+b)%b;
 function jac(a,n){a=md(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 const reps=[],counts=Array(d).fill(0);
 for(let a=0;a<68;a++)for(let b=0;b<68;b++){
 if(gcd(a*a+b*b,68)!==1||a*68+b!==Math.min(...[[a,b],[md(-b,68),a],[md(-a,68),md(-b,68)],[b,md(-a,68)]].map(([x,y])=>x*68+y)))continue;
 let x=a,y=b,u=0;while(!(md(x,2)===1&&md(y,2)===0&&md(x+y,4)===1)){[x,y]=[-y,x];u++}
 const rot=gp([0n,1n],BigInt(u),P);
 for(let k=0;k<p;k++)for(let j=0;j<p;j++){
 let A=a+68*k,B=b+68*j;if(A%p===0&&B%p===0)continue;
 let v=prod(rot,[BigInt(A%p),BigInt(B%p)],P);v=v.map(w=>mod(w*BigInt(jac(34,A*A+B*B)),P));
 let e=logs.get(key(v));ck(e!==undefined,"char");counts[e]++;reps.push([A,B,e]);
 }}
 ck(counts.every(x=>x===512)&&reps.length===512*d,"ray cosets");
 const l=BigInt(ls),ii=BigInt(is),Q=qs.map(BigInt),f=x=>mod(x,l);
 ck(prime(l)&&l!==P&&l!==2n&&l!==17n,"auxiliary prime");
 function pow(a,k){let r=1n;a=f(a);while(k){if(k%2n)r=f(r*a);a=f(a*a);k/=2n}return r}
 const inv=x=>{ck(f(x)!==0n,"inverse");return pow(x,l-2n)};
 ck(f(ii*ii)===l-1n&&(l-1n)%m===0n&&f(Q[1]**2n-Q[0]**3n+Q[0])===0n,"auxiliary CM point");
 function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[X,Y]=Q;if(x===X&&f(y+Y)===0n)return null;let t=x===X?f((3n*x*x-1n)*inv(2n*y)):f((Y-y)*inv(X-x));let u=f(t*t-x-X);return [u,f(t*(x-u)-y)]}
 function mul(k,P){if(k<0)return mul(-k,P?[P[0],f(-P[1])]:null);let R=null;while(k){if(k%2n)R=add(R,P);P=add(P,P);k/=2n}return R}
 function cm(a,b,Q){return add(mul(a,Q),mul(b,Q?[f(-Q[0]),f(ii*Q[1])]:null))}
 const B=BigInt(N),divs=[[B/2n,-B/2n],[B*4n/17n,-B/17n],[B*4n/17n,B/17n],[B/P,0n]];
 ck(mul(B,Q)===null&&divs.every(([a,b])=>cm(a,b,Q)!==null),"primitive Gaussian torsion");
 let U=[null],V=[null],iQ=[f(-Q[0]),f(ii*Q[1])];for(let j=1;j<N;j++){U.push(add(U[j-1],Q));V.push(add(V[j-1],iQ))}
 const W=Array(d).fill(1n);for(let [a,b,e] of reps){let T=add(U[a],V[b]);ck(T&&T[0]!==0n&&f(T[1]**2n-T[0]**3n+T[0])===0n,"nonzero Weber");W[e]=f(W[e]*T[0]*T[0])}
 let h=1n;for(let g=2n;h===1n;g++){let x=pow(g,(l-1n)/m);if(pow(x,m/P)!==1n)h=x}
 let tab=new Map(),w=1n;for(let j=0n;j<m;j++){tab.set(w,j);w=f(w*h)}ck(tab.size===Number(m)&&w===1n,"log table");
 const r=W.map((v,j)=>tab.get(pow(f(v*inv(W[(j+n)%d])),(l-1n)/m)));ck(r.every((v,j)=>v!==undefined&&(v+r[(j+n)%d])%m===0n),"minus");
 const root=gp(z,P**4n,m);ck(one(gp(root,BigInt(d),m))&&key(gp(root,BigInt(n),m))===key([m-1n,0n]),"Teich");
 ck(key(root.map(x=>mod(x,P)))===key(z),"Teich reduction");
 function four(k){let sum=[0n,0n],full=[0n,0n];for(let j=0;j<d;j++){let v=gp(root,BigInt(k*j),m);full=full.map((s,i)=>mod(s+r[j]*v[i],m));if(j<n)sum=sum.map((s,i)=>mod(s+r[j]*v[i],m))}ck(key(full)===key(sum.map(x=>mod(2n*x,m))),"idempotent normalization");return sum}
 function val(a){let v=0;while(v<3&&a.every(x=>x%P===0n)){a=a.map(x=>x/P);v++}return v}
 let plus=four(1),minus=four(d-1),conj=four(p),conjInv=four(d-p);
 ck(key(conj)===key([plus[0],mod(-plus[1],m)])&&key(conjInv)===key([minus[0],mod(-minus[1],m)]),"Frobenius conjugacy");
 let bound=Math.max(val(plus),val(minus));
 return {status:bound<=2?"PASS_INERT_FAITHFUL_BOUND":"INCONCLUSIVE",p,N,l:String(l),i:String(ii),Q:Q.map(String),primitive:z.map(String),teich:root.map(String),cosets:counts.length,cosetSize:counts[0],plus:plus.map(String),minus:minus.map(String),plusV:val(plus),minusV:val(minus),bound:bound<3?bound:null,logs:r.slice(0,n).map(String)};
}
const fixtures=[
  {
    "p": 3,
    "l": "37454401",
    "i": "37448281",
    "Q": [
      "2997517",
      "11596534"
    ]
  },
  {
    "p": 7,
    "l": "544008977",
    "i": "543985653",
    "Q": [
      "329545265",
      "233328801"
    ]
  },
  {
    "p": 11,
    "l": "9748797697",
    "i": "9748698961",
    "Q": [
      "340995427",
      "9105532096"
    ]
  }
];
console.log(JSON.stringify(fixtures.map(verifyInert),null,2));

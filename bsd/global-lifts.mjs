function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}

function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

function neg(a){return [-a[0],a[1]]}

function sub(a,b){return add(a,neg(b))}

function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}

function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}

function eq(a,b){return a[0]===b[0]&&a[1]===b[1]}

function integerSqrt(n){if(n<0n)throw Error("negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function squareRoot(n){const r=integerSqrt(n);if(r*r!==n)throw Error("not square");return r}

function point(p){const [a,b,c]=p.map(BigInt);return [Q(a,b*b),Q(c,b**3n)]}

function coordinates(P){
 if(!P)throw Error("point at infinity");
 const [x,y]=P,b=squareRoot(x[1]);
 if(b**3n%y[1])throw Error("denominator mismatch");
 return [x[0],b,y[0]*(b**3n/y[1])]
}

function onCurve(n,P){if(!P)return true;const [x,y]=P;return eq(mul(y,y),sub(mul(mul(x,x),x),mul(Q(BigInt(n)**2n),x)))}

function plus(n,P,R){
 if(!P)return R;if(!R)return P;
 if(!onCurve(n,P)||!onCurve(n,R))throw Error("invalid summand");
 const [x,y]=P,[u,v]=R;let m;
 if(eq(x,u)){
   if(eq(y,neg(v)))return null;
   if(!eq(y,v))throw Error("inconsistent point");
   m=div(sub(mul(Q(3n),mul(x,x)),Q(BigInt(n)**2n)),mul(Q(2n),y))
 }else m=div(sub(v,y),sub(u,x));
 const z=sub(sub(mul(m,m),x),u),w=sub(mul(m,sub(x,z)),y),S=[z,w];
 if(!onCurve(n,S))throw Error("group law");return S
}

function support(n){const p=[2];let v=n;if(v%2===0)v/=2;for(let i=3;i*i<=v;i+=2)if(v%i===0){p.push(i);v/=i}if(v>1)p.push(v);return p.map(BigInt)}

function squareclass(n,v){
 if(!v)throw Error("zero class");let d=v<0n?-1n:1n;if(v<0n)v=-v;
 for(const p of support(n))while(v%p===0n){v/=p;d=d%p===0n?d/p:d*p}
 squareRoot(v);return d
}

function matches(n,P,ds){
 if(!P)return false;const [a,b]=coordinates(P),N=BigInt(n);
 const v=[a,a-N*b*b,a+N*b*b];if(v.some(x=>x<=0n))return false;
 return v.every((x,i)=>squareclass(n,x)===BigInt(ds[i]))
}

function witness(n,P,row){
 const [a,b,c]=coordinates(P),N=BigInt(n),ds=row.ds.map(BigInt);
 const v=[a,a-N*b*b,a+N*b*b];
 const U=[b,...v.map((x,i)=>{if(x%ds[i])throw Error("class denominator");return squareRoot(x/ds[i])})];
 const lines=row.tangents.map(t=>t.line.map(BigInt)),L=lines.map(l=>l.reduce((s,x,i)=>s+x*U[i],0n));
 if(L.some(x=>!x))return null;
 const twists=[squareclass(n,L[0]*L[2]),squareclass(n,L[1]*L[2])];
 const roots=twists.map((d,i)=>Q(squareRoot(d*L[i]*L[2]),L[2]));
 for(let i=0;i<2;i++)if(!eq(mul(mul(roots[i],roots[i]),Q(L[2])),Q(twists[i]*L[i])))throw Error("not on 4-cover");
 return {point:[a,b,c].map(String),U:U.map(String),L:L.map(String),a:String(twists[0]),b:String(twists[1]),roots:roots.map(r=>r.map(String))}
}

function liftAll(s3,s4,s9){
 const pts=new Map([...s3.witnesses,...s4.curves].map(r=>[r.n,r.points]));
 const rows=[];
 for(const r of s9.rows){
   if(!pts.has(r.n))continue;
   const n=r.n,[P,R]=pts.get(n).map(point),T=[Q(BigInt(n)),Q(0n)],twoP=plus(n,P,P),covers=[];
   for(const c of r.certificates){
     let w=null;
     for(let mask=1;mask<8&&!w;mask++){
       let S=null;
       for(let i=0;i<3;i++)if(mask&(1<<i))S=plus(n,S,[P,R,T][i]);
       if(!matches(n,S,c.ds))continue;
       for(let j=0;j<5&&!w;j++){
         if(matches(n,S,c.ds))w=witness(n,S,c);
         if(!w)S=plus(n,S,twoP)
       }
     }
     if(!w)throw Error("no global witness n="+n+" class="+c.ds);
     covers.push({ds:c.ds,...w})
   }
   rows.push({n,covers})
 }
 return rows
}

export {liftAll};

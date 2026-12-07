function mod(a,m){return ((a%m)+m)%m}

function inv(a,m){let x=1,y=0,r=mod(a,m),s=m;while(s){const q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}if(r!==1)throw Error("nonunit");return mod(x,m)}

function idx(c,d){c=mod(c,32);d=mod(d,32);if(d%2)return mod(c*inv(d,32),32);if(!(c%2))throw Error("nonprimitive row");return 32+mod(d*inv(c,32),32)/2}

function rep(i){return i<32?[i,1]:[1,2*(i-32)]}

function path(a,b){if(b===0)return [];if(b<0){a=-a;b=-b}let r=mod(a,b),s=b,k0=1,k1=0,sign=1;const out=[];while(s){const q=Math.floor(r/s),k=q*k1+k0;out.push(idx(sign*k1,k));[k0,k1]=[k1,k];[r,s]=[s,r-q*s];sign=-sign}return out}

function row(){return Array(48).fill(0n)}

function pathadd(r,a,b,k){for(const i of path(a,b))r[i]+=BigInt(k)}

function hecke(r,a,b,k){if(!b)return;pathadd(r,3*a,b,k);for(let j=0;j<3;j++)pathadd(r,a+j*b,3*b,k)}

function constraints(){const rs=[];for(let i=0;i<48;i++){const [c,d]=rep(i);let r=row();r[i]++;r[idx(d,-c)]++;rs.push(r);r=row();r[i]++;r[idx(d,-c-d)]++;r[idx(-c-d,c)]++;rs.push(r);r=row();r[i]++;r[idx(-c,d)]--;rs.push(r);
 r=row();if(i<32){hecke(r,0,1,1);hecke(r,1,c,-1)}else{hecke(r,-1,d,1);hecke(r,0,1,-1)}rs.push(r)}return rs}

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function kernel(rs){const orig=rs.map(r=>r.slice()),a=rs.map(r=>r.slice()),piv=[];let k=0;
 for(let j=0;j<48;j++){
 const i=a.findIndex((r,i)=>i>=k&&r[j]!==0n);if(i<0)continue;[a[i],a[k]]=[a[k],a[i]];
 for(let i=0;i<a.length;i++){if(i===k||!a[i][j])continue;const r=a[i].map((v,t)=>a[k][j]*v-a[i][j]*a[k][t]),g=r.reduce(gcd,0n);a[i]=g?r.map(v=>v/g):r}
 piv.push(j);k++;
 }
 if(k!==47)throw Error("unexpected dimension "+(48-k));const j=Array.from({length:48},(_,i)=>i).find(i=>!piv.includes(i));let l=1n;for(let i=0;i<k;i++){const d=a[i][piv[i]];l=l*d/gcd(l,d);if(l<0n)l=-l}
 const x=Array(48).fill(0n);x[j]=l;for(let i=0;i<k;i++){const z=-a[i][j]*l;if(z%a[i][piv[i]])throw Error("nonintegral kernel");x[piv[i]]=z/a[i][piv[i]]}const g=x.reduce(gcd,0n);for(let i=0;i<48;i++)x[i]/=g;
 if(orig.some(r=>r.reduce((s,v,i)=>s+v*x[i],0n)!==0n))throw Error("invalid nullvector");
 if(x[0]<0n)for(let i=0;i<48;i++)x[i]=-x[i];
 if(x[0]!==1n||x.some(t=>t < -2n||t>2n))throw Error("unexpected primitive vector");
 return x.map(Number)
}

function base(){
 const weights=kernel(constraints()),lookup=new Int8Array(1024);
 for(let c=0;c<32;c++)for(let d=0;d<32;d++)if(c%2||d%2)lookup[32*c+d]=weights[idx(c,d)];
 return {weights,lookup}
}

function baseValue(B,a,b){
 if(!b)return 0;
 if(b<0){a=-a;b=-b}
 let r=a>=0&&a<b?a:mod(a,b),s=b,k0=1,k1=0,sign=1,total=0;
 while(s){const q=Math.floor(r/s),k=q*k1+k0;total+=B.lookup[32*((sign*k1)&31)+(k&31)];k0=k1;k1=k;sign=-sign;const t=r-q*s;r=s;s=t}
 return total
}

function factor(n){
 if(!Number.isInteger(n)||n<1||n>100000)throw Error("squarefree parameter range");
 const ps=[];let r=n;for(let p=2;p*p<=r;p++)if(r%p===0){r/=p;ps.push(p);if(r%p===0)throw Error("not squarefree")}if(r>1)ps.push(r);return ps
}

function character(n){
 const ps=factor(n),D=n%4===1?n:4*n,m=n%2?n:n/2,odd=ps.filter(p=>p!==2);
 const tables=odd.map(p=>{const t=new Int8Array(p);t.fill(-1);t[0]=0;for(let x=1;x<p;x++)t[x*x%p]=1;return {p,t}});
 const residues=[];
 for(let b=0;b<D;b++){
  let sign=1;
  if(D%2===0){
   if(b%2===0)continue;
   if(m%4===3&&b%4===3)sign=-sign;
   if(n%2===0&&(b%8===3||b%8===5))sign=-sign;
  }
  for(const {p,t} of tables){sign*=t[b%p];if(!sign)break}
  if(sign)residues.push([b,sign])
 }
 if(!residues.length)throw Error("empty primitive character");
 return {n,D,residues}
}

function twisted(B,C,a,b){
 if(!b)return 0;if(b<0){a=-a;b=-b}
 if(!Number.isSafeInteger(b*C.D)||b*C.D>2**49)throw Error("cusp denominator overflow");
 a=mod(a,b);
 const den=b*C.D,offset=a*C.D;
 let sum=0;for(const [r,s] of C.residues){let x=offset+r*b;if(x>=den)x-=den;sum+=s*baseValue(B,x,den)}
 return sum
}

function ap(n,p){let c=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(y*y-x*x*x+(n%p)**2*x,p)===0)c++;return p+1-c}

function pow(a,e,m){let r=1;a=mod(a,m);while(e){if(e%2)r=r*a%m;a=a*a%m;e=Math.floor(e/2)}return r}

function unitRoot(a,p,k){
 let x=mod(a,p),m=p;if(!x)throw Error("not ordinary");
 for(let j=1;j<k;j++){const next=p*m;let y=-1;for(let t=0;t<p;t++){const z=x+t*m;if(mod(z*z-a*z+p,next)===0){if(y!==-1)throw Error("ambiguous root");y=z}}if(y<0)throw Error("unit root lift");x=y;m=next}
 if(mod(x*x-a*x+p,m)!==0||x%p===0)throw Error("invalid unit root");return x
}

function jet(B,C,p,k){
 if(![5,13,17,29,37].includes(p)||C.n%p===0||!Number.isInteger(k)||k<2||p**k>100000)throw Error("unsupported p-adic level");
 const den=p**k,M=den/p,a=ap(C.n,p),alpha=unitRoot(a,p,k-1),ainv=inv(alpha,M),A=pow(ainv,k,M),R=A*ainv%M;
 if(a%p===0||(p+1-a)%p===0)throw Error("not ordinary nonanomalous");
 const exps=new Int32Array(den);exps.fill(-1);
 const g=pow(1+p,p-1,den);let z=1;
 for(let e=0;e<M;e++){if(exps[z]>=0)throw Error("short exponent cycle");exps[z]=e;z=z*g%den}
 if(z!==1)throw Error("wrong exponent order");
 const low=new Map(),res=[0,0,0];
 for(let r=1;2*r<den;r++){
  if(r%p===0)continue;
  const s=r%M,t=Math.min(s,M-s);
  if(!low.has(t))low.set(t,twisted(B,C,t,M));
  const x=twisted(B,C,r,den),y=low.get(t),mu=mod(A*mod(x,M)-R*mod(y,M),M);
  const e=exps[pow(r,p-1,den)];if(e<0)throw Error("principal unit exponent missing");
  const bin=[1,e,mod(e*(e-1)/2,M)];
  for(let j=0;j<3;j++)res[j]=mod(res[j]+2*mu*bin[j],M);
 }
 const center=twisted(B,C,0,1);
 if(res[0]!==mod(mod((1-ainv)**2,M)*mod(center,M),M))throw Error("mass formula mismatch "+C.n+" p="+p);
 return {p,depth:k,modulus:M,ap:a,alpha,coefficients:res};
}

function tunnell(n){
 const [a,b,c,d]=n%2?[2,1,32,8]:[8,2,64,16];
 const cnt=k=>{let s=0;for(let x=0;a*x*x<=n;x++)for(let y=0;a*x*x+b*y*y<=n;y++){const z=n-a*x*x-b*y*y;if(z%k===0){const t=Math.floor(Math.sqrt(z/k));if(t*t*k===z)s+=(x?2:1)*(y?2:1)*(t?2:1)}}return s};
 return 2*cnt(c)-cnt(d)
}

function centerCheck(B,C){
 const d=tunnell(C.n);
 if(d%2)throw Error("Tunnell parity");
 const r=d/2,expected=(C.D===C.n?1:2)*(C.n%2?1:2)*r*r,got=twisted(B,C,0,1);
 if(got!==expected)throw Error("central normalization mismatch n="+C.n+" got="+got+" expected="+expected);
 return got
}

function sameReduction(a,b){
 if(a.p!==b.p||b.modulus%a.modulus||b.depth<=a.depth||a.coefficients.some((x,i)=>mod(b.coefficients[i],a.modulus)!==x))throw Error("incompatible precision");
}

function selftest(){
 const B=base();
 if(baseValue(B,0,1)!==1)throw Error("base normalization");
 for(let i=0;i<48;i++){const [c,d]=rep(i),v=i<32?baseValue(B,0,1)-baseValue(B,1,c):baseValue(B,-1,d)-baseValue(B,0,1);if(v!==B.weights[i])throw Error("Manin path mismatch "+i)}
 for(const p of [3,5,7,13,17,29])for(let b=1;b<=16;b++)for(let a=-b;a<=b;a++){
  const z=baseValue(B,a,b);
  if(z!==baseValue(B,a+b,b)||z!==baseValue(B,-a,b))throw Error("period or plus symmetry");
  let s=baseValue(B,p*a,b);for(let j=0;j<p;j++)s+=baseValue(B,a+j*b,p*b);
  if(s!==ap(1,p)*z)throw Error("Hecke regression "+p)
 }
 let checked=0;
 for(let n=1;n<=1000;n++){
  let ps;try{ps=factor(n)}catch{continue}
  const C=character(n);centerCheck(B,C);checked++;
  if(n<=50){
   const cs=new Map(C.residues),chi=x=>cs.get(mod(x,C.D))||0;
   for(let x=0;x<C.D;x++){if(chi(x)!==chi(-x))throw Error("character sign");for(let y=0;y<Math.min(C.D,12);y++)if(chi(x*y)!==chi(x)*chi(y))throw Error("character multiplicativity")}
   for(const p of [3,5,7,13])if(n%p)for(let b=1;b<=3;b++)for(let a=0;a<b;a++){
    let sum=twisted(B,C,p*a,b);for(let j=0;j<p;j++)sum+=twisted(B,C,a+j*b,p*b);
    if(sum!==ap(n,p)*twisted(B,C,a,b))throw Error("twisted Hecke "+n+" "+p)
   }
  }
 }
 for(const n of [1,6,17,34,41,113]){
  const C=character(n),p=5,j=jet(B,C,p,2),h=jet(B,C,p,3);sameReduction(j,h);
  if([34,41].includes(n)&&h.coefficients.slice(0,2).some(Boolean))throw Error("unexpected lower coefficient");
 }
 return {baseWeights:B.weights,centralValuesChecked:checked};
}

function selectPrime(n){const p=[5,13,17,29,37].find(p=>n%p);if(!p)throw Error("no small split prime");return p}

function run(s2,s20,s22,maxN=1000){
 if(!Number.isInteger(maxN)||maxN<1000||maxN>10000)throw Error("unsupported run range");
 const B=base(),controls=[1,2,17,113,337,482,939],local=new Map(s22.rows.map(r=>[r.n,r])),prior=new Map(s20.rows.map(r=>[r.n,r]));
 const ns=[...new Set([...controls,...s20.rows.filter(r=>r.n<=maxN).map(r=>r.n)])].sort((a,b)=>a-b);
 const summary={parameterLimit:maxN,centralVanishingCandidates:ns.length-controls.length,rankZeroControls:controls.length,certifiedOddPrimeSelmerDimensionTwo:0,withNonzeroLocalRestriction:0,rankTwoWithFiniteOddPrimarySha:0,onePointWithKatoNonvanishing:0,withoutKnownPoint:0,unresolved:[],rankZeroChecks:0,depthDistribution:{}};
 const rows=[];
 for(const n of ns){
  const r=prior.get(n),C=character(n),p=selectPrime(n),center=centerCheck(B,C);
  if(local.has(n)&&local.get(n).p!==p)throw Error("prime mismatch");
  if(Boolean(r)!==(center===0))throw Error("candidate center mismatch "+n);
  let prev=null,jets=[],upper=null;
  for(const k of [2,3,4]){
   if(p**k>100000||C.residues.length*(p**k)/2>2000000)break;
   const q=jet(B,C,p,k);if(prev)sameReduction(prev,q);prev=q;jets.push(q);
   const u=q.coefficients.findIndex(x=>x!==0);
   if(u>=0){upper=u;break}
  }
  if(!jets.length)throw Error("empty jet");
  const rankLower=r?r.rank:0;
  if(center===0){
   if(upper!==null&&upper!==2)throw Error("contradiction to lower corank bound n="+n);
   if(upper===2){
    summary.certifiedOddPrimeSelmerDimensionTwo++;
    if(rankLower>0)summary.withNonzeroLocalRestriction++;
    if(rankLower===2)summary.rankTwoWithFiniteOddPrimarySha++;
    else if(rankLower===1)summary.onePointWithKatoNonvanishing++;
    else summary.withoutKnownPoint++;
   }else summary.unresolved.push(n);
  }else{
   if(upper!==null&&upper!==0)throw Error("nonzero central control gave positive jet order "+n);
   summary.rankZeroChecks++;
  }
  summary.depthDistribution[prev.depth]=(summary.depthDistribution[prev.depth]||0)+1;
  rows.push({n,p,center,rankLower,jets,upper,selmerCorank:center===0&&upper===2?2:center!==0?0:null,katoNonvanishingByTheorem:center===0&&upper===2&&rankLower>0});
 }
 if(summary.centralVanishingCandidates!==summary.certifiedOddPrimeSelmerDimensionTwo+summary.unresolved.length)throw Error("census accounting");
 return {summary,baseWeights:B.weights,rows}
}

export {base,character,twisted,jet,centerCheck,sameReduction,selftest,run};

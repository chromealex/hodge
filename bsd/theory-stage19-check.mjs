import {readFileSync} from "node:fs";

function ck(ok,msg){if(!ok)throw Error(msg)}

function mod(x,p){return ((x%p)+p)%p}

function prime(p){return Number.isSafeInteger(p)&&p>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,i)=>i+2).every(d=>p%d)}

function pow(a,n,p){let r=1;a=mod(a,p);while(n){if(n%2)r=r*a%p;a=a*a%p;n=Math.floor(n/2)}return r}

function homogeneousCertificate(p,jet){
 ck(prime(p)&&p>=5&&p<=10000,"prime range");
 ck(Array.isArray(jet)&&jet.length>=1&&jet.length<=64&&jet.every((row,i)=>Array.isArray(row)&&row.length===i+1&&row.every(Number.isSafeInteger)),"complete triangular jet required: row d indexed by exponent of X");
 const d=jet.findIndex(row=>row.some(x=>mod(x,p)!==0));
 ck(d>=0,"zero jet: insufficient precision");
 const H=jet[d].map(x=>mod(x,p));
 const dirs=Array.from({length:p},(_,a)=>[a,1]).concat([[1,0]]);
 const values=dirs.map(([a,b])=>({direction:[a,b],value:H.reduce((z,c,i)=>mod(z+c*pow(a,i,p)*pow(b,d-i,p),p),0)}));
 const roots=values.filter(x=>x.value===0).map(x=>x.direction);
 let n0=0,e=p-1;while(e<=d){n0++;e*=p;}
 return {p,d,homogeneous:H,roots,allDirections:values.length,anisotropic:roots.length===0,maxPossibleTorsionConductorExponent:roots.length?null:n0,onlyTrivialTorsionZeroPossible:roots.length===0&&n0===0}
}

function bin(a,k){let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(a-i+1)/BigInt(i);return z}

function cyclotomicControl(p,n,poly){
 const N=p**n,e=N-N/p,jet=Array.from({length:Math.max(...poly.map(t=>t[0]+t[1]))+1},(_,d)=>Array(d+1).fill(0));
 for(const [a,b,c] of poly)jet[a+b][a]+=c;
 const cert=homogeneousCertificate(p,jet),D=cert.d;
 const mul=(a,b)=>{const c=new Int32Array(e);for(let i=0;i<e;i++)if(a[i])for(let j=0;j+i<e;j++)if(b[j])c[i+j]=mod(c[i+j]+a[i]*b[j],p);return c};
 const one=new Int32Array(e);one[0]=1;
 const maxDegree=Math.max(...poly.flatMap(t=>t.slice(0,2)));
 const basis=[];
 for(let a=0;a<N;a++){const x=new Int32Array(e);for(let k=1;k<e&&k<=a;k++)x[k]=Number(bin(a,k)%BigInt(p));
 const v=[one];for(let j=1;j<=maxDegree;j++)v.push(mul(v[j-1],x));basis.push(v)}
 let checked=0,predicted=0,ambiguous=0,zeros=0;
 for(let a=0;a<N;a++)for(let b=0;b<N;b++){
  if(a%p===0&&b%p===0)continue;
  const z=new Int32Array(e);
  for(const [i,j,c] of poly){const C=mod(c,p);if(!C)continue;const t=mul(basis[a][i],basis[b][j]);for(let k=0;k<e;k++)z[k]=mod(z[k]+C*t[k],p)}
  const h=cert.homogeneous.reduce((s,c,i)=>mod(s+c*pow(a,i,p)*pow(b,D-i,p),p),0);
  const k=z.findIndex(v=>v!==0);
  if(D<e&&h){ck(k===D&&z[D]===h,"uniformizer leading valuation");predicted++}
  else {ck(k===-1||k>D||D>=e,"cancellation");ambiguous++}
  if(k===-1)zeros++;
  checked++;
 }
 return {p,n,e,checked,predicted,ambiguous,zeroModuloP:zeros,certificate:cert}
}

function flatProjectorControl(p,r){
 const n=p**r;
 // Characters of (Z/p^r)^2 indexed by (a,b), evaluated via exponents.
 // Flat x=primitive p^j-th root or y=primitive p^k-th root.
 const j=1,k=r;
 const order=e=>{e=mod(e,n);if(!e)return 0;let v=0;while(e%p===0){e/=p;v++}return r-v};
 const n1=p**(j-1),n2=p**(k-1);
 // exact cyclotomic factor sum exponents in Z/p^r
 const factor=(a,s)=>Array.from({length:p},(_,t)=>mod(a*s*t,n));
 const vanishes=es=>{const counts=new Int32Array(n);for(const t of es)counts[t]++;
 // Phi_{p^r}(Z)=sum Z^(i*p^(r-1)); polynomial of degree <p^r
 // vanishes at primitive root iff coefficients constant on these cosets.
 return Array.from({length:n/p},(_,i)=>Array.from({length:p},(_,j)=>counts[i+j*n/p]).every(v=>v===counts[i])).every(Boolean)};
 let support=0,killed=0;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++){
  const A=order(a)===j,B=order(b)===k;
  if(!A&&!B)continue;support++;
  ck(vanishes(factor(a,n1))===A,"first flat");
  ck(vanishes(factor(b,n2))===B,"second flat");
  const es=factor(a,n1).flatMap(x=>factor(b,n2).map(y=>mod(x+y,n)));
  ck(vanishes(es),"translated flat product");killed++
 }
 ck(!vanishes(Array(p*p).fill(0)),"augmentation nonzero");
 return {p,r,groupOrder:n*n,flatCharacters:support,killed,augmentation:p*p,loss:2}
}

function run(){
 const polyA=[[2,0,1],[1,1,2],[0,2,-1],[0,0,5],[1,0,10],[3,0,1],[1,2,3]];
 const polyB=[[2,0,1],[0,2,-1],[2,1,1],[1,2,-1]]; // (X-Y)(X+Y+XY)
 const poly13=[[2,0,1],[1,1,2],[0,2,-1],[0,0,13],[3,1,7]];
 const jets=[cyclotomicControl(5,1,polyA),cyclotomicControl(5,2,polyA),cyclotomicControl(13,1,poly13),cyclotomicControl(5,1,polyB),cyclotomicControl(5,2,polyB)];
 ck(jets.slice(0,3).every(x=>x.predicted===x.checked&&x.certificate.onlyTrivialTorsionZeroPossible),"anisotropic controls");
 ck(jets[3].certificate.roots.length===2&&jets[4].ambiguous>0,"split leading form");
 const flat=[flatProjectorControl(5,1),flatProjectorControl(5,2),flatProjectorControl(5,3),flatProjectorControl(13,1)];
 return {jetControls:jets,flatControls:flat,valuationChecks:jets.reduce((s,x)=>s+x.checked,0),flatCharacterChecks:flat.reduce((s,x)=>s+x.killed,0),tests:"PASS",arithmeticInput:"synthetic series only; no actual two-variable CM Selmer annihilator supplied"}
}

const args=process.argv.slice(2);
if(args.length){const a=JSON.parse(readFileSync(args[0],"utf8"));console.log(JSON.stringify(homogeneousCertificate(a.p,a.jet),null,2))}else console.log(JSON.stringify(run(),null,2));

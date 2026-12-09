// AR39 exact finite-field and formal-series regression.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const abs=a=>a<0n?-a:a;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 const labels=[1,4,8,13],primes=[7,11,13,17,19],rows=[];
 let fieldCount=0,fieldElements=0,pointCounts=0,newtonChecks=0,torsionChecks=0,cmChecks=0,seriesChecks=0,integralChecks=0,minorChecks=0,permutationChecks=0;
 function field(l,d){
  const mod=x=>(x%l+l)%l,N=l**d;
  const digits=(x,n=d)=>{let a=[];for(let i=0;i<n;i++){a.push(x%l);x=Math.floor(x/l)}return a};
  const encode=a=>a.reduceRight((s,c)=>s*l+mod(c),0);
  function rem(a,b){a=[...a];for(let i=a.length-1;i>=b.length-1;i--){let c=a[i];for(let j=0;j<b.length;j++)a[i-b.length+1+j]=mod(a[i-b.length+1+j]-c*b[j]);}return a.slice(0,b.length-1)}
  let P=null;
  for(let k=1;k<N;k++){const a=[...digits(k),1];if(!a[0])continue;let ok=true;
   for(let e=1;e<=Math.floor(d/2)&&ok;e++)for(let j=0;j<l**e;j++){if(rem(a,[...digits(j,e),1]).every(x=>x===0)){ok=false;break}}
   if(ok){P=a;break}}
  assert(P,"irreducible modulus");fieldCount++;
  const mul=(x,y)=>{const a=digits(x),b=digits(y),r=Array(2*d-1).fill(0);for(let i=0;i<d;i++)for(let j=0;j<d;j++)r[i+j]+=a[i]*b[j];for(let i=r.length-1;i>=d;i--){let c=mod(r[i]);for(let j=0;j<d;j++)r[i-d+j]-=c*P[j]}return encode(r.slice(0,d))};
  const pow=(x,e)=>{let a=1;while(e){if(e&1)a=mul(a,x);e=Math.floor(e/2);if(e)x=mul(x,x)}return a};
  const minus=(x,y)=>encode(digits(x).map((a,i)=>a-digits(y)[i]));
  return {N,P,pow,minus};
 }
 for(const l of primes){
  const counts=labels.map(()=>[]),polys=[];
  for(let d=1;d<=4;d++){
   const N=l**d;
   if((N-1)%3!==0||(N-1)%5!==0){for(let i=0;i<labels.length;i++)counts[i].push(N+1);polys.push(null);continue}
   const F=field(l,d),h3=Array(N).fill(0),h5=Array(N).fill(0);polys.push(F.P);
   for(let x=0;x<N;x++){h3[F.pow(x,3)]++;h5[F.pow(x,5)]++;fieldElements++}
   assert(h3.reduce((a,b)=>a+b,0)===N&&h5.reduce((a,b)=>a+b,0)===N,"histograms");
   for(let i=0;i<labels.length;i++){const c=2**labels[i]%l;let n=1;for(let a=0;a<N;a++)n+=h3[a]*h5[F.minus(c,a)];counts[i].push(n)}
  }
  for(let i=0;i<labels.length;i++){let c=[1n],P=counts[i].map((n,d)=>BigInt(l)**BigInt(d+1)+1n-BigInt(n));
   for(let j=1;j<=4;j++){assert(P[j-1]**2n<=64n*BigInt(l)**BigInt(j),"Weil bound");pointCounts++;let v=0n;for(let k=1;k<=j;k++)v+=c[j-k]*P[k-1];assert(v%BigInt(j)===0n,"Newton");c.push(-v/BigInt(j));newtonChecks++}
   for(let j=5;j<=8;j++)c.push(BigInt(l)**BigInt(j-4)*c[8-j]);
   const J=c.reduce((a,b)=>a+b,0n);rows.push({s:labels[i],l,counts:counts[i],c:c.map(String),J:String(J),polys});
  }
 }
 const expected=[[2493,16880,28848,83760,120699],[2493,11555,28848,83760,120699],[2388,18875,28263,83760,142704],[2493,18875,28848,83760,120699]];
 const torsion=labels.map((s,i)=>{const a=rows.filter(x=>x.s===s);
  assert(a.every((x,j)=>BigInt(x.J)===BigInt(expected[i][j])),"replay order table");
  assert(a.reduce((g,r)=>gcd(g,BigInt(r.J)),0n)===1n,"gcd torsion");torsionChecks++;
  for(const l of primes){assert(a.some(x=>x.l!==l&&BigInt(x.J)%BigInt(l)!==0n),"prime-to-l torsion certificate");torsionChecks++}
  return {s,torsionOrder:1,orders:a.map(x=>Number(x.J))}
 });
 const forms=[[0,4],[1,4],[0,3],[0,2]],type=forms.map(([i,j])=>(5*(i+1)-3*j+15)%15).sort((a,b)=>a-b);
 assert(type.join(",")==="8,11,13,14","CM type");
 const units=[1,2,4,7,8,11,13,14];
 assert([...type,...type.map(x=>15-x)].sort((a,b)=>a-b).join(",")===units.join(","),"full primitive eigenvalues");
 for(const u of units){assert((type.map(x=>x*u%15).sort((a,b)=>a-b).join(",")===type.join(","))===(u===1),"CM stabilizer");cmChecks++}
 // Exact series in Z= t^15, sufficient to evaluate primitives modulo 2^128.
 const N=12,precision=128n,M=2n**precision;
 const mod=(a,m=M)=>(a%m+m)%m;
 function mul(a,b){let v=Array(N+1).fill(0n);for(let i=0;i<=N;i++)for(let j=0;i+j<=N;j++)v[i+j]+=(a[i]||0n)*(b[j]||0n);return v}
 function pow(a,n){let v=[1n,...Array(N).fill(0n)];for(let i=0;i<n;i++)v=mul(v,a);return v}
 function v2(a){a=abs(a);assert(a>0n,"nonzero valuation");let v=0n;while(a%2n===0n){a/=2n;v++}return v}
 function eg(a,b){if(!b)return[a,1n,0n];const[g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
 function inv(a){const[g,x]=eg(mod(a),M);assert(g===1n,"odd inverse");return mod(x)}
 function perms(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
 function combinations(a,m){if(m===0)return [[]];if(a.length<m)return [];return [ ...combinations(a.slice(1),m-1).map(v=>[a[0],...v]),...combinations(a.slice(1),m)]}
 const degrees=[1n,2n,4n,7n];
 for(const s of labels){
  const c=2n**BigInt(s),h=Array(N+1).fill(0n);h[0]=1n;
  for(let j=1;j<=N;j++)h[j]=-c*pow(h,6)[j-1];
  const h6=pow(h,6);for(let j=1;j<=N;j++){assert(h[j]===-c*h6[j-1],"implicit power series");seriesChecks++}
  const ih=Array(N+1).fill(0n);ih[0]=1n;
  for(let j=1;j<=N;j++)for(let i=1;i<=j;i++)ih[j]-=h[i]*ih[j-i];
  assert(mul(h,ih).every((a,i)=>a===(i===0?1n:0n)),"inverse series");
  const dh=h.map((a,i)=>15n*BigInt(i)*a),dhi=mul(dh,ih),hh=mul(h,h),hd=mul(h,dh);
  const a0=dhi.map((a,i)=>-2n*a-(i===0?5n:0n)),a3=h.map((a,i)=>5n*a+2n*dh[i]),a6=hh.map((a,i)=>-5n*a-2n*hd[i]),series=[a0,a0,a3,a6];
  assert(series.map(a=>String(a[0])).join(",")==="-5,-5,5,-5","leading differentials");
  // For omitted terms d+15j>=196, exponent-v2(exponent)>128; general proof in note.
  assert(196n-8n>precision,"tail at minimum k");
  function integrals(t){return series.map((a,i)=>{const d=degrees[i];let out=0n;for(let j=0;j<=N;j++){const e=d+15n*BigInt(j),v=v2(e);out=mod(out+a[j]*(t**e/2n**v)*inv(e/2n**v))}
    const k=v2(t);assert(out!==0n&&v2(out)===d*k-v2(d),"primitive leading valuation");integralChecks++;return out})}
  const ks=[1n,2n,3n,4n,5n,6n],vectors=ks.map(k=>integrals(3n*2n**k));
  for(const k of ks)integrals(-5n*2n**k);
  for(let m=1;m<=4;m++)for(const inds of combinations([0,1,2,3,4,5],m))for(const ds of combinations([0,1,2,3],m)){
   let min=null,num=0,det=0n;
   for(const p of perms([...Array(m).keys()])){
    let w=0n,term=1n,sign=1n;
    for(let i=0;i<m;i++){w+=degrees[ds[i]]*ks[inds[p[i]]]-v2(degrees[ds[i]]);term=mod(term*vectors[inds[p[i]]][ds[i]]);for(let j=0;j<i;j++)if(p[j]>p[i])sign=-sign}
    if(min===null||w<min){min=w;num=1}else if(w===min)num++;
    det=mod(det+sign*term);permutationChecks++;
   }
   assert(num===1&&min<precision&&det!==0n&&v2(det)===min,"valuation independence minor");minorChecks++;
  }
 }
 assert(torsion.length===4&&minorChecks>0&&fieldElements>0,"coverage");
 return {status:"PASS",pointCounts,fieldCount,fieldElements,newtonChecks,torsionChecks,cmChecks,seriesChecks,integralChecks,minorChecks,permutationChecks,torsion,rows};
}
console.log(JSON.stringify(verify(),null,2));

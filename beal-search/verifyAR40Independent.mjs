// Independent full class-group and local descent certificate.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const data=`4033333333413333333344333333334533333333463333333343133333334343333333435333333343633333334330333333
4331333333433313333343335333334333323333433333133343333323334333335333433333633343333331334333333433
4333333633433333331343333333234333333353433333333443333333363403333333334336333333334633331332232533
1533115555141244342425122545112324234343321442154553253332421144222134531145535122243313334524535455
5544511224541223333124513212323523234415514552244252452213532353334342445451413332344122325532255531
3153511543514134542333113155432353533333411442334421343512552241432243245233311434115431533434424423
1413423131142245432342454132443211422531524412341342252425152144315234444321511323255354412141211451
1434324524345423533414451221134354452453122514244322135242325145434112152321254422432334211152323115
2432421524132342312144512454411311432424444331133433432144424332432423554421135344423311152323314151
4352413514524531142132323244351135141135143145325351434521241243453424151452525452222331435555141422
4211523314252144131143244415342351242445325343322512351234335533152144351342521554125545553312124125
5451515412312442143454314153341344121254332242235421214343553552522331235435522341431444212231521314
1315342543241323133345212445445533251431131143322325234342323522154423522421212312554132254155215552
3535352143435544443415242315531355242335532551311524412543122511145553334412555231335512122451545254
5514314435231112433232441214533145433334245253455312212511555325425233413315255333214245323143445125
5124315241242332412523112154241455221155352121512433254133524515343252443235331254245455355324223243
3145154215341125123425452544523232424313413125542512252454445123312122231253244514222211533412323212
4413531343323112451322325224342323452445231532451333523134144535322143354551345454225133452123142545
1244113211255342323255431453223114555455125513232132113353251131552325554134253435252153453121354323
3423343314`.replace(/\s/g,"");
 const mod=(a,l)=>(a%l+l)%l,zero=a=>a.every(x=>x===0),fact=n=>{let v=1n;for(let i=2n;i<=n;i++)v*=i;return v};
 const D=3n**5n*(5n**5n*2n**4n)**2n;
 assert(D===607500000000n&&780000n**2n>D&&4n**5n*fact(10n)*780000n<1200n*3n**5n*10n**10n,"Minkowski bound");
 function digits(k,l,d){let a=[];for(let j=0;j<d;j++){a.push(k%l);k=Math.floor(k/l)}return a}
 function red(a,f,l){a=a.map(x=>mod(x,l));const d=f.length-1;while(a.length>d){const x=a.pop(),i=a.length-d;for(let j=0;j<d;j++)a[i+j]=mod(a[i+j]-x*f[j],l)}while(a.length<d)a.push(0);return a}
 function mulmod(a,b,f,l){const v=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)v[i+j]+=a[i]*b[j];return red(v,f,l)}
 const primes=[];for(let l=2;l<=1200;l++)if(!primes.some(p=>p*p<=l&&l%p===0))primes.push(l);
 const ideals=[],byP=new Map();let testedPolys=0;
 for(const l of primes){const ps=[];byP.set(l,ps);
  for(let d=1;d<=5&&l**d<=1200;d++)for(let j=0;j<l**d;j++){
   const f=[...digits(j,l,d),1];testedPolys++;
   if(!zero(red([-2,0,0,0,0,1],f,l)))continue;
   let irreducible=true;
   for(let e=1;e<=Math.floor(d/2)&&irreducible;e++)for(let k=0;k<l**e;k++)if(zero(red(f,[...digits(k,l,e),1],l))){irreducible=false;break}
   if(!irreducible)continue;
   let zs=[];
   if(l===3)zs=[digits(1,l,d)];
   else if(l%3===1){for(let z=0;z<l;z++)if((z*z+z+1)%l===0)zs.push(digits(z,l,d))}
   else if(d%2===1)zs=[null];
   else for(let k=0;k<l**d;k++){const z=digits(k,l,d),w=mulmod(z,z,f,l);if(w.every((x,i)=>mod(x+z[i]+(i===0?1:0),l)===0))zs.push(z)}
   for(const z of zs){const degree=z===null?2*d:d;if(l**degree>1200)continue;const i=ideals.length;ideals.push({l,f,z,degree});ps.push(i)}
  }
 }
 assert(ideals.length===191&&data.length===1910,"complete ideal list");
 function addRank(rows,v){v=v.map(x=>mod(x,3));for(const j of [...rows.keys()].sort((a,b)=>a-b))if(v[j]){const k=v[j],row=rows.get(j);v=v.map((x,i)=>mod(x-k*row[i],3))}const j=v.findIndex(x=>x!==0);if(j<0)return false;const k=v[j];rows.set(j,v.map(x=>mod(x*k,3)));return true}
 const perms=[];
 function walk(a){if(a.length===5){let sign=1n;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(a[i]>a[j])sign=-sign;perms.push([a,sign]);return}for(let i=0;i<5;i++)if(!a.includes(i))walk([...a,i])}walk([]);
 function cm(a,b){return [a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]]}
 function normK(a){a=a.map(BigInt);let n=[0n,0n];for(const [p,sign] of perms){let w=[sign,0n];for(let i=0;i<5;i++){const j=p[i],k=(i-j+5)%5,c=i<j?2n:1n;w=cm(w,[c*a[k],c*a[k+5]])}n=[n[0]+w[0],n[1]+w[1]]}return n}
 function norm(a){const [x,y]=normK(a);return x*x-x*y+y*y}
 function vanishes(a,P){const {l,f,z}=P,A=red(a.slice(0,5),f,l),B=red(a.slice(5),f,l);if(z===null)return zero(A)&&zero(B);const w=mulmod(B,z,f,l);return A.every((x,i)=>mod(x+w[i],l)===0)}
 const matrix=new Map();let normChecks=0,valuationChecks=0,omittedChecks=0;
 for(let j=0;j<data.length;j+=10){const a=[...data.slice(j,j+10)].map(x=>Number(x)-3),n=norm(a);assert(n>1n,"relation norm");let left=n,row=Array(ideals.length).fill(0);
  for(const l of primes){const L=BigInt(l);if(left%L!==0n)continue;let e=0;while(left%L===0n){left/=L;e++}
   const ps=byP.get(l).filter(i=>vanishes(a,ideals[i])),deg=ps.reduce((s,i)=>s+ideals[i].degree,0);
   if(deg===e){for(const i of ps)row[i]=1;valuationChecks+=ps.length}
   else{assert(ps.length===1&&deg>0&&e%deg===0&&L**BigInt(e-deg)<=1200n,"unique ideal, omitted norm guard");row[ps[0]]=e/deg;valuationChecks++;omittedChecks++}
   if(left===1n)break;
  }
  assert(left===1n,"smooth norm");let prod=1n;for(let i=0;i<row.length;i++)if(row[i])prod*=BigInt(ideals[i].l)**BigInt(row[i]*ideals[i].degree);
  assert(prod===n,"full norm product");normChecks++;assert(addRank(matrix,row),"independent relation");
 }
 assert(matrix.size===191,"Cl/3 trivial");
 const M=243;
 function algebra(d,sign){
  const one=Array(2*d).fill(0);one[0]=1;const z=Array(2*d).fill(0);z[d]=1;const t=Array(2*d).fill(0);t[1]=1;
  const add=(a,b)=>a.map((x,i)=>mod(x+b[i],M)),sub=(a,b)=>a.map((x,i)=>mod(x-b[i],M));
  function mul(a,b){const v=Array(2*d).fill(0);for(let i=0;i<2*d;i++)for(let j=0;j<2*d;j++){
   const k=i%d+j%d,zp=Math.floor(i/d)+Math.floor(j/d),w=a[i]*b[j]*(k>=d?sign:1),h=k%d;
   if(zp===2){v[h]-=w;v[h+d]-=w}else v[h+zp*d]+=w;
  }return v.map(x=>mod(x,M))}
  function pow(a,e){let v=one;while(e){if(e%2===1)v=mul(v,a);e=Math.floor(e/2);if(e)a=mul(a,a)}return v}
  const lam=sub(one,z);
  function divide(a,n){a=[...a];for(let j=0;j<n;j++){if(a.slice(0,d).some((x,i)=>mod(x+a[i+d],3)!==0))return null;
   const b=a.slice(0,d).map((x,i)=>(2*x-a[i+d])/3),c=a.slice(0,d).map((x,i)=>(x+a[i+d])/3);
   assert(b.every(Number.isInteger)&&c.every(Number.isInteger),"exact lambda division");a=[...b,...c];
  }return a.slice(0,d).map((x,i)=>mod(x+a[i+d],3))}
  return {d,one,z,t,add,sub,mul,pow,lam,divide};
 }
 const R=algebra(5,2),S=algebra(2,-1),invs=[];
 const eq=(a,b)=>a!==null&&b!==null&&a.length===b.length&&a.every((x,i)=>x===b[i]);
 for(const n of [1,2])for(let i=0;i<5;i++){const x=R.add(R.one,R.mul(R.pow(R.lam,n),R.pow(R.t,i)));let term=R.one,v=R.one;const a=R.sub(R.one,x);
  for(let j=1;j<=10;j++){term=R.mul(term,a);v=R.add(v,term)}assert(eq(R.mul(x,v),R.one),"unit inverse");invs.push(v)
 }
 function trace(a,f){const d=f.length-1;let v=Array(d).fill(0),x=red(a,f,3);
  for(let j=0;j<d;j++){v=v.map((y,i)=>mod(y+x[i],3));x=mulmod(mulmod(x,x,f,3),x,f,3)}assert(v.slice(1).every(x=>x===0),"trace");return v[0]}
 // Explicitly check irreducibility of quartic residue factor.
 const quartic=[1,2,1,2,1];
 for(let d=1;d<=2;d++)for(let j=0;j<3**d;j++)assert(!zero(red(quartic,[...digits(j,3,d),1],3)),"quartic irreducible");
 function coord(a){let x=R.pow(a.map(y=>mod(y,M)),80);
  const a1=R.divide(R.sub(x,R.one),1);if(!a1)return null;
  for(let i=0;i<5;i++)x=R.mul(x,R.pow(invs[i],a1[i]));
  const a2=R.divide(R.sub(x,R.one),2);assert(a2,"second layer");
  for(let i=0;i<5;i++)x=R.mul(x,R.pow(invs[5+i],a2[i]));
  const a3=R.divide(R.sub(x,R.one),3);assert(a3,"third layer");
  return [...a1,...a2,trace(a3,[1,1]),trace(a3,quartic)];
 }
 function cube2(a){const r=S.divide(S.sub(S.pow(a,8),S.one),3);return r!==null&&r[0]===0}
 const U=[
 [[1,1,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,1,2,2,0,2,1]],
 [[1,1,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,2,2,1,2]],
 [[-1,1,1,0,-1,-2,0,1,1,0],[0,1,0,2,2,0,1,2,0,1,2,1]],
 [[-1,-1,1,1,0,0,1,1,0,-1],[0,1,1,0,1,0,2,2,0,2,2,1]]
 ];
 const global=new Map(),unitCoordinates=[];
 for(const [a,expected] of U){const [x,y]=normK(a);assert((x===1n||x===-1n)&&y===0n,"unit with relative norm a cube");const v=coord(a);assert(eq(v,expected)&&addRank(global,v),"global unit class");unitCoordinates.push(v)}
 assert(global.size===4,"unit norm kernel basis");
 const inputs=[
 [1,1,[[0,4,0,0],[1,4,6,0],[2,4,6,3],[4,4,3,0]]],
 [4,8,[[0,4,0,0],[1,2,0,0],[2,4,0,0],[4,1,6,6]]],
 [8,2,[[0,1,3,3],[1,1,6,6],[2,4,6,0],[4,4,3,3]]],
 [13,1,[[0,4,0,0],[1,4,6,0],[2,4,6,3],[4,4,3,0]]]
 ];
 let localPointChecks=0,localDegree2Checks=0,homChecks=0,cubeChecks=0;
 const summaries=[];
 for(const [s,y,points] of inputs){const theta=R.pow(R.t,s),l=new Map(),joint=new Map(global),coordinates=[];
  const scalar=(a,b=0)=>[mod(a,M),0,0,0,0,mod(b,M),0,0,0,0];
  const val=scalar(mod(y**5-2**s,M));assert(zero(coord(val)||[1]),"K_3 rational point cube");localPointChecks++;
  let v=coord(R.sub(scalar(y),theta));assert(v&&addRank(l,v),"rational point descent");addRank(joint,v);coordinates.push(v);
  for(const a of points){const rhs=S.sub(S.pow(a,5),[mod(2**s,M),0,0,0]);assert(cube2(rhs),"local quadratic point exists");localDegree2Checks++;
   const w=R.sub(scalar(a[0],a[2]),theta),b=scalar(a[1],a[3]),image=R.add(R.mul(w,w),R.mul(b,b));
   v=coord(image);assert(v&&addRank(l,v),"local norm class independent");addRank(joint,v);coordinates.push(v);
  }
  assert(l.size===5&&joint.size===7,"local image and combined ranks");
  summaries.push({s,globalDimension:global.size,localDimension:l.size,combinedDimension:joint.size,rankUpper:global.size+l.size-joint.size,coordinates});
 }
 let seed=40;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%M};
 for(let j=0;j<150;j++){const a=Array.from({length:10},rand),b=Array.from({length:10},rand),x=coord(a),y=coord(b);if(x){assert(zero(coord(R.pow(a,3))),"cube zero");cubeChecks++}if(x&&y){assert(eq(coord(R.mul(a,b)),x.map((v,i)=>mod(v+y[i],3))),"additivity");homChecks++}}
 assert(homChecks>0&&cubeChecks>0,"local coverage");
 return {status:"PASS",minkowskiBound:1200,primeIdeals:ideals.length,testedPolys,normChecks,valuationChecks,omittedChecks,relationRank:matrix.size,globalUnitRank:global.size,localPointChecks,localDegree2Checks,homChecks,cubeChecks,unitCoordinates,summaries};
}
console.log(JSON.stringify(verify(),null,2));

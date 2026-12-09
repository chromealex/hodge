function auditF64(){
 const ck=(v,msg)=>{if(!v)throw Error(msg)};
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function val(a,p){a=abs(a);ck(a!==0n,"zero valuation");let k=0;while(a%p===0n){a/=p;k++}return k}
 function bin(n,k){if(k<0||n<k)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-k+i)/BigInt(i);return v}
 function det(A){A=A.map(r=>r.slice());let d=1n,sgn=1n;for(let k=0;k<A.length-1;k++){let j=k;while(j<A.length&&!A[j][k])j++;if(j===A.length)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];sgn=-sgn}let a=A[k][k];for(let i=k+1;i<A.length;i++){for(let j=k+1;j<A.length;j++){let v=A[i][j]*a-A[i][k]*A[k][j];ck(v%d===0n,"Bareiss");A[i][j]=v/d}A[i][k]=0n}d=a}return sgn*A.at(-1).at(-1)}
 function rankcols(A,p){let B=A.map(r=>r.map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p)))),n=A.length,idx=[];for(let j=0;j<A[0].length&&idx.length<n;j++){let k=idx.length,i=k;while(i<n&&!B[i][j])i++;if(i===n)continue;[B[k],B[i]]=[B[i],B[k]];let u=1;while(u*B[k][j]%p!==1)u++;for(let t=j;t<B[k].length;t++)B[k][t]=B[k][t]*u%p;for(let i=k+1;i<n;i++){let c=B[i][j];for(let t=j;t<B[i].length;t++)B[i][t]=(B[i][t]-c*B[k][t]%p+p)%p}idx.push(j)}return idx}
 function rat(a,b){let g=gcd(a,b);a/=g;b/=g;return b<0n?[-a,-b]:[a,b]}
 const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
 function rp(a,k){if(k<0){a=[a[1],a[0]];k=-k}return rat(a[0]**BigInt(k),a[1]**BigInt(k))}
 function indices(m,K){let out=[];function go(a,k){if(a.length===m){out.push(a);return}for(let j=0;j<=k;j++)go([...a,j],k-j)}go([],K);return out.sort((a,b)=>a.reduce((s,x)=>s+x,0)-b.reduce((s,x)=>s+x,0)||a.join(",").localeCompare(b.join(",")))}
 const sum=y=>y.reduce((a,b)=>a+b,0),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),eligible=(y,b)=>b.every((v,i)=>y[i]>=v);
 let pairGeometryChecks=0,unimodularChecks=0;
 // Geometric pairing over many valid lattice parameters, independently of any units.
 for(let m=2;m<=4;m++)for(let ell of [2,3,5])for(let sign of [0,1]){
  let D=(m+1)*ell,K=D+ell,v=Array.from({length:m},(_,i)=>sign&&i?i-m:i);
  ck(v.every((x,i)=>(x-i)%m===0&&Math.abs(x)<=m*ell/2),"v");
  for(let b of indices(m,D-1)){let x=Math.ceil(-dot(v,b)/(m*ell));ck(m*ell*x+dot(v,b)>=0&&m*ell*x+dot(v,b)<m*ell&&sum(b)<=K,"pair in V");pairGeometryChecks++;}
 }
 const X=729n,Y=3200000n,z=[-X,Y],Q=7n,m=2,ell=2,D=6,K=8;
 ck(gcd(X,Y)===1n&&(X+Y)%Q**BigInt(ell)===0n,"fixture");
 const T=indices(m,2),n=T.length,primes=[2n,3n,5n,11n,13n];
 function matching(cols,weights,op){
  let states=Array(1<<n).fill(null);states[0]=op==="max"?1n:0;
  for(let i of cols){let next=states.slice();for(let mask=0;mask<states.length;mask++)if(states[mask]!==null)for(let j=0;j<n;j++)if(!(mask>>j&1)&&weights[j][i]!==null){let to=mask|1<<j,v=op==="max"?states[mask]*weights[j][i]:states[mask]+weights[j][i];if(next[to]===null||(op==="max"?v>next[to]:v<next[to]))next[to]=v;}states=next}
  ck(states.at(-1)!==null,"matching");return states.at(-1)
 }
 let fixtures=[];
 for(let v of [[0,1],[2,1],[0,-1],[-2,1]])for(let w of [[[1n,1n],[1n,1n]],[[X,1n],[1n,Y]],[[1n,X],[Y,1n]],[[9n,20n],[81n,400n]]]){
  let S=[],map=new Map();for(let y of indices(m,K))for(let x=-K;x<=K;x++){let k=m*ell*x+dot(v,y);if(k>=0&&k<K)for(let d of [0,1]){let key=[x+d,...y].join(",");if(!map.has(key)){map.set(key,S.length);S.push({x:x+d,y})}}}
  let pairs=T.map(b=>{let x=Math.ceil(-dot(v,b)/(m*ell));return [map.get([x,...b].join(",")),map.get([x+1,...b].join(","))]});let pairCols=pairs.flat();ck(new Set(pairCols).size===2*n&&pairCols.every(i=>i!==undefined),"disjoint pairs");
  let raw=S.map(s=>mul(mul(rp(z,s.x),rp(w[0],s.y[0])),rp(w[1],s.y[1]))),lcm=raw.reduce((a,b)=>a*b[1]/gcd(a,b[1]),1n),coords=raw.map(x=>x[0]*(lcm/x[1])),g=coords.reduce((a,b)=>gcd(a,b),0n);coords=coords.map(x=>x/g);
  let rho=w.map(a=>{for(let r=1n;r<Q;r++)if((r*a[0]-a[1])%Q===0n)return r;throw Error("inverse")});
  let A=[],rowIds=new Map();for(let r=0;r*ell<D;r++)for(let b of indices(m,D-1-r*ell)){rowIds.set([r,...b].join(","),A.length);A.push(S.map(s=>bin(s.x+Math.ceil(K/2),r)*b.reduce((p,k,i)=>p*bin(s.y[i],k),1n)))}
  let pairRows=[...T.map(b=>rowIds.get([0,...b].join(","))),...T.map(b=>rowIds.get([1,...b].join(",")))];
  ck(abs(det(pairRows.map(j=>pairCols.map(i=>A[j][i]))))===1n,"paired polynomial minor");unimodularChecks++;
  let C=T.map(b=>S.map((s,i)=>eligible(s.y,b)?coords[i]*b.reduce((p,k,j)=>p*bin(s.y[j],k)*rho[j]**BigInt(s.y[j]-k),1n):0n));
  let rows=[...A,...C],order=[...pairCols,...S.map((_,i)=>i).filter(i=>!pairCols.includes(i))],idx;
  for(let p of [101,103,107,109,113,127,131]){idx=rankcols(rows.map(r=>order.map(i=>r[i])),p);if(idx.length===rows.length)break}
  ck(idx.length===rows.length&&idx.slice(0,2*n).every((j,i)=>j===i),"extension");let J=idx.map(i=>order[i]);
  let delta=det(rows.map(r=>J.map(i=>r[i])));ck(delta!==0n,"minor");let qdiv=Q**BigInt(T.reduce((s,b)=>s+D-sum(b),0));ck(delta%qdiv===0n,"original divisor");
  let result={v,w:w.map(x=>x.map(String)),rows:rows.length,columns:S.length,correctionRows:n,minorDigits:String(abs(delta)).length,sets:[]};
  for(let [label,cols] of [["S",S.map((_,i)=>i)],["J",J]]){
   for(let mode of ["coordinates","entries"]){
    let W=T.map((b,j)=>S.map((s,i)=>eligible(s.y,b)?abs(mode==="coordinates"?coords[i]:C[j][i]):null));
    let G=1n,Mpair=1n;for(let j=0;j<n;j++){let [i,k]=pairs[j],u=W[j][i],v=W[j][k];let d=gcd(u,v);ck(u===Y*d&&v===X*d,"pair quotient");G*=d;Mpair*=u;}
    let E=1n,exponents=[];for(let p of primes){let k=matching(cols,W.map(r=>r.map(a=>a===null?null:val(a,p))),"min");E*=p**BigInt(k);exponents.push(k)}
    let M=matching(cols,W,"max");ck(G%E===0n&&M>=Mpair&&Mpair===Y**BigInt(n)*G&&M>=Y**BigInt(n)*E,"height floor");ck(delta%(qdiv*E)===0n,"extra divisor");
    result.sets.push({label,mode,exponents,divisorDigits:String(E).length,maxProductDigits:String(M).length,pairGcdDigits:String(G).length,residualAtLeast:String(Y**BigInt(n))})
   }
  }
  fixtures.push(result);
 }
 return {status:"PASS",pairGeometryChecks,unimodularChecks,fixtureCount:fixtures.length,matchingChecks:fixtures.length*4,fixtures,scope:"Exact paired-column and support-assignment identities; no Beal exclusion"};
}
console.log(JSON.stringify(auditF64(),null,2));

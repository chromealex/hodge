// AR46 exact uniform formal-series regression.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,M)=>(a%M+M)%M;
 const abs=a=>a<0n?-a:a;
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function val(a,l){a=abs(a);assert(a!==0n,"zero valuation");let v=0;while(a%l===0n){a/=l;v++}return v}
 const N=8,prec=24;
 function mul(a,b){const r=Array(N+1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length&&i+j<=N;j++)r[i+j]+=a[i]*b[j];return r}
 const one=[1n,...Array(N).fill(0n)];
 function inverse(a){assert(a[0]===1n,"unit series");const r=[1n,...Array(N).fill(0n)];for(let j=1;j<=N;j++)for(let i=1;i<=j;i++)r[j]-=a[i]*r[j-i];return r}
 function pow(a,e){if(e<0)return pow(inverse(a),-e);let r=one;while(e){if(e%2)r=mul(r,a);e=Math.floor(e/2);if(e)a=mul(a,a)}return r}
 function eg(a,b){if(!b)return [a,1n,0n];const [g,x,y]=eg(b,a%b);return [g,y,x-a/b*y]}
 function inv(a,M){const [g,x]=eg(mod(a,M),M);assert(g===1n,"modular inverse");return mod(x,M)}
 function permutations(xs){if(!xs.length)return [[]];return xs.flatMap((x,i)=>permutations(xs.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
 let pairChecks=0,gapChecks=0,smallExceptions=0,seriesChecks=0,identityChecks=0,orientationChecks=0,dominanceChecks=0,minorChecks=0,consecutiveChecks=0,primitiveDepthChecks=0,denominatorChecks=0,tailChecks=0;
 const summaries=[];
 for(const [P,Q] of [[3,4],[4,5],[3,5],[3,7],[3,11],[5,7],[5,8],[7,11],[11,13]]){
  assert(gcd(P,Q)===1,"coprime");
  const g=(P-1)*(Q-1)/2,M0=Math.max(P,Q),pq=P*Q,largest=pq-P-Q;
  const gaps=[];for(let d=1;d<=largest;d++){let inS=false;for(let i=0;P*i<=d;i++)if((d-P*i)%Q===0)inS=true;if(!inS)gaps.push(d)}
  assert(gaps.length===g&&gaps[0]===1&&gaps[gaps.length-1]===largest,"gap count");gapChecks+=gaps.length;
  for(let d=1;d<Math.min(P,Q);d++)assert(gaps[d-1]===d,"consecutive initial gaps");
  assert(BigInt(largest+2*pq)<2n**BigInt(2*M0),"dominance j=2");
  assert(largest+3*pq<2**Math.min(M0,20)*(largest+2*pq),"induction step");
  for(const d of gaps){if(d+pq>=2**Math.min(M0,30)){assert(P===3&&Q===4&&d===5&&d+pq===17,"small exceptional integer");smallExceptions++}}
  for(const l0 of [2,3,5,7,11]){
   const l=BigInt(l0);let p=P,q=Q;if(q%l0===0)[p,q]=[q,p];assert(q%l0!==0,"orientation");orientationChecks++;
   let a=-1;while((1+q*a)%p!==0)a--;const b=(-1-q*a)/p;
   assert(a<0&&a>-p&&b>0&&q*a+p*b===-1,"Bezout");
   const signX=b%2?-1n:1n,signY=Math.abs(a)%2?-1n:1n,signYq=signY**BigInt(q),m=-a*q;
   assert(signX**BigInt(p)===-signYq,"opposite signs");
   const h=one.slice();for(let j=1;j<=N;j++)h[j]=-signYq*pow(h,m)[j-1];
   const rhs=pow(h,m);for(let j=1;j<=N;j++){assert(h[j]===-signYq*rhs[j-1],"implicit recursion");seriesChecks++}
   const X=pow(h,-b*p).map(v=>v*signX**BigInt(p)),Y=pow(h,a*q).map(v=>v*signYq);
   assert(X.every((v,i)=>v+Y[i]===(i===1?1n:0n)),"x^p+y^q coefficient identity");identityChecks++;
   assert(mul(pow(h,-b*a),pow(h,a*b)).every((v,i)=>v===one[i]),"parameter h cancels");identityChecks++;
   const dh=h.map((v,j)=>BigInt(pq*j)*v),logdh=mul(dh,inverse(h)),base=logdh.map((v,j)=>-BigInt(b)*v-(j===0?BigInt(q):0n));
   const ds=[];
   for(let i=0;i<p-1;i++)for(let j=0;j<q-1;j++){
    const d=pq-p-q-i*q-j*p;if(d<=0)continue;
    const c=mul(base,pow(h,-b*(i+1)+a*(j-q+1)));
    assert(c[0]===-BigInt(q),"leading coefficient");
    ds.push({d,c});
   }
   ds.sort((a,b)=>a.d-b.d);assert(ds.map(x=>x.d).join(",")===gaps.join(","),"differential basis gaps");
   const M=l**BigInt(prec);
   for(const [s,K] of [[M0,0],[M0-pq,1],[M0+pq,-1],[M0+2,0]]){
    const H=s+pq*K;assert(H>=M0,"depth");primitiveDepthChecks++;
    const unit=l===2n?-3n:-2n;assert(unit%l!==0n,"coefficient unit");
    const minTail=(N+1)*H-(largest+pq*(N+1)).toString(2).length;
    assert(minTail>=prec,"normalized tail safe");tailChecks++;
    function normalized(row,u){let out=mod(u**BigInt(row.d),M);
     for(let j=1;j<=N;j++){const e=row.d+pq*j,v=val(BigInt(e),l),w=val(BigInt(row.d),l);
      assert(H*j+w-v>0,"strict leading dominance");dominanceChecks++;
      const num=row.c[j]*unit**BigInt(j)*l**BigInt(H*j-v+w)*(BigInt(row.d)/l**BigInt(w));
      const den=row.c[0]*(BigInt(e)/l**BigInt(v));
      out=mod(out+num*inv(den,M)*mod(u**BigInt(e),M),M);
     }return out
    }
    const selected=ds.slice(0,Math.min(3,ds.length)),us=[1n,l,l*l],V=selected.map(row=>us.map(u=>normalized(row,u)));
    for(let i=0;i<selected.length;i++)for(let j=0;j<us.length;j++){
     const target=selected[i].d*j;if(target<prec)assert(V[i][j]!==0n&&val(V[i][j],l)===target,"valuation at distinct depths")
    }
    let determinant=0n,minimum=Infinity,number=0;
    for(const pi of permutations([...Array(selected.length).keys()])){
     let sign=1n,term=1n,w=0;for(let i=0;i<pi.length;i++){for(let j=i+1;j<pi.length;j++)if(pi[i]>pi[j])sign=-sign;term=mod(term*V[i][pi[i]],M);w+=selected[i].d*pi[i]}
     determinant=mod(determinant+sign*term,M);if(w<minimum){minimum=w;number=1}else if(w===minimum)number++
    }
    assert(number===1&&minimum<prec&&determinant!==0n&&val(determinant,l)===minimum,"distinct-depth determinant");minorChecks++;
    const u1=1n,u2=1n+l**3n;
    const f1=normalized(ds[0],u1),f2=normalized(ds[0],u2),g1=normalized(ds[1],u1),g2=normalized(ds[1],u2);
    const det2=mod(f1*g2-f2*g1,M);
    assert(det2!==0n&&val(det2,l)===val(u1*u2*(u2-u1),l),"same-depth Vandermonde");consecutiveChecks++;
    for(const r of [M0,M0+pq,M0+2*pq])for(const e of [1,2]){
     const k=Math.floor(r/pq),s0=r-pq*k;assert(s0*e+pq*k*e===r*e&&r*e>=M0,"primitive invariant depth");denominatorChecks++
    }
   }
  }
  pairChecks++;summaries.push({p:P,q:Q,genus:g,gaps});
 }
 assert(orientationChecks>0&&minorChecks>0&&smallExceptions>0&&consecutiveChecks>0,"coverage");
 return {status:"PASS",pairChecks,gapChecks,smallExceptions,orientationChecks,seriesChecks,identityChecks,primitiveDepthChecks,dominanceChecks,minorChecks,consecutiveChecks,denominatorChecks,tailChecks,summaries};
}
console.log(JSON.stringify(verify(),null,2));

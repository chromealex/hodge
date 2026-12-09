// Exact synthetic matrix and finite Gauss identities; no global arithmetic root-number computations.
function verifyAR80(){
  const assert=(ok,m)=>{if(!ok)throw Error(m)};
  const mod=(a,p)=>(a%p+p)%p;
  const pow=(a,n,p)=>{let b=1;a=mod(a,p);while(n){if(n%2)b=b*a%p;a=a*a%p;n=Math.floor(n/2)}return b};
  const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
  let determinantChecks=0,dualityChecks=0,tensorChecks=0,orbitChecks=0,gaussChecks=0,gaussTerms=0;
  const summaries=[];
  for(const q of [3,5,7,11,13,17,31]){
    let l=2*q+1;while(!prime(l))l+=2*q;
    const z=Array.from({length:l-2},(_,i)=>i+2).find(a=>pow(a,q,l)===1);
    assert(z&&z!==1,"primitive root");
    const scale=(A,s)=>A.map(a=>mod(a*s,l));
    const det=A=>mod(A[0]*A[3]-A[1]*A[2],l);
    const tr=A=>mod(A[0]+A[3],l);
    const inv=A=>scale([A[3],-A[1],-A[2],A[0]],pow(det(A),l-2,l));
    const matrices=[];
    for(let b=0;b<l&&b<5;b++)for(let c=0;c<l&&c<5;c++)matrices.push([mod(1+b*c,l),b,c,1]);
    for(const A of matrices)for(let k=0;k<q;k++)for(let j=1;j<q;j++){
      const s=pow(z,mod(k*j,q),l), B=scale(A,s),C=scale(A,pow(s,l-2,l));
      assert(det(B)===pow(z,mod(2*k*j,q),l),"sector determinant");determinantChecks++;
      const recover=pow(det(B),pow(2*j,q-2,q),l);
      assert(recover===pow(z,k,l),"determinant character recovery");determinantChecks++;
      assert(tr(inv(B))===tr(C)&&det(inv(B))===det(C),"dual characteristic polynomial");dualityChecks++;
      const mul=(X,Y)=>[mod(X[0]*Y[0]+X[1]*Y[2],l),mod(X[0]*Y[1]+X[1]*Y[3],l),mod(X[2]*Y[0]+X[3]*Y[2],l),mod(X[2]*Y[1]+X[3]*Y[3],l)];
      const J=[0,1,0,0];
      assert(mul(mul(A,J),inv(A)).join(",")===mul(mul(B,J),inv(B)).join(","),"adjoint invariance");tensorChecks++;
    }
    for(let a=1;a<q;a++){
      const H=new Set([1]);let b=a;while(b!==1){H.add(b);b=b*a%q}
      const seen=new Set(),orbits=[];
      for(let j=1;j<q;j++)if(!seen.has(j)){const O=[...H].map(h=>j*h%q).sort((a,b)=>a-b);O.forEach(x=>seen.add(x));orbits.push(O)}
      for(const O of orbits){
        const neg=O.map(x=>q-x).sort((a,b)=>a-b);
        assert(orbits.some(T=>T.join(",")===neg.join(",")),"negative orbit");
        assert((O.join(",")===neg.join(","))===H.has(q-1),"self-pair iff minus one");orbitChecks++;
      }
    }
  }
  for(const [q,f] of [[3,1],[5,1],[7,1],[11,1],[13,1],[17,1],[3,2],[5,2],[7,2],[11,2]]){
    const Q=q**f, n=f===2?Array.from({length:q-1},(_,i)=>i+1).find(x=>pow(x,(q-1)/2,q)===q-1):0;
    const split=x=>[x%q,Math.floor(x/q)], pack=(a,b)=>mod(a,q)+q*mod(b,q);
    const add=(x,y)=>{const [a,b]=split(x),[c,d]=split(y);return f===1?mod(a+c,q):pack(a+c,b+d)};
    const mul=(x,y)=>{const [a,b]=split(x),[c,d]=split(y);return f===1?mod(a*c,q):pack(a*c+n*b*d,a*d+b*c)};
    const neg=x=>f===1?mod(-x,q):pack(-(x%q),-Math.floor(x/q));
    const pwr=(x,e)=>{let y=1;while(e){if(e%2)y=mul(y,x);x=mul(x,x);e=Math.floor(e/2)}return y};
    const trace=x=>mod((f===1?1:2)*(x%q),q), eta=x=>x===0?0:pwr(x,(Q-1)/2)===1?1:-1;
    const canonical=v=>v.slice(0,q-1).map(x=>x-v[q-1]);
    const equal=(a,b)=>canonical(a).join(",")===canonical(b).join(",");
    const mon=(k,c)=>{const a=Array(q).fill(0);a[mod(k,q)]=c;return a};
    const conv=(a,b)=>{const c=Array(q).fill(0);for(let i=0;i<q;i++)for(let j=0;j<q;j++)c[(i+j)%q]+=a[i]*b[j];return c};
    const choices=f===1?[...Array(Q-1)].map((_,i)=>i+1):[1,2,q,q+1,Q-1];
    let wild=0,tame=0;
    for(const B of choices){
      const G=Array(q).fill(0);
      for(let x=1;x<Q;x++){G[trace(mul(B,x))]+=eta(x);gaussTerms++}
      assert(equal(conv(G,G),mon(0,eta(neg(1))*Q)),"quadratic Gauss square");gaussChecks++;tame++;
      for(const A of [0,1,Q-1])for(const c of choices){
        const S=Array(q).fill(0),T=Array(q).fill(0);
        for(let x=1;x<Q;x++)for(let t=0;t<Q;t++){
          const e=trace(add(mul(A,x),mul(add(mul(B,x),neg(c)),t)));
          const e2=trace(add(mul(A,x),mul(add(mul(B,x),c),t)));
          S[e]+=eta(x);T[e2]+=eta(x);gaussTerms+=2;
        }
        const x=mul(c,pwr(B,Q-2));
        assert(equal(S,mon(trace(mul(A,x)),Q*eta(x))),"wild closed form");
        assert(equal(T,mon(trace(mul(A,neg(x))),Q*eta(neg(x)))),"dual wild closed form");
        assert(equal(conv(S,T),mon(0,Q*Q*eta(neg(1)))),"wild duality");
        gaussChecks+=3;wild++;
      }
    }
    summaries.push({q,f,residueSize:Q,tame,wild});
  }
  return {status:"PASS_EXACT_AR80_IDENTITIES",determinantChecks,dualityChecks,tensorChecks,orbitChecks,gaussChecks,gaussTerms,summaries};
}
console.log(JSON.stringify(verifyAR80(),null,2));

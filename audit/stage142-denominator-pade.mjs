// Stage 142: factored log/arctan embedding, denominator checks, exact type-I and base-function type-II Pade.
// This is not a special-value independence proof or an asymptotic height estimate.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
const z=()=>Q(0),zero=n=>Array.from({length:n+1},z);
const N=15; // includes one extra coefficient for division by s
const arr=(n,v)=>{let a=zero(n);a[0]=Q(v);return a};
const plus=(a,b)=>a.map((v,i)=>add(v,b[i])),minus=(a,b)=>a.map((v,i)=>sub(v,b[i])),scale=(a,b)=>a.map(v=>mul(v,b)),prod=(a,b)=>{let c=zero(a.length-1);for(let i=0;i<a.length;i++)if(a[i][0])for(let j=0;j+i<a.length;j++)if(b[j][0])c[i+j]=add(c[i+j],mul(a[i],b[j]));return c};
const epsProd=(a,b)=>prod(a,b);
function series(x){
  const A=Array.from({length:5},()=>zero(N));let row=arr(4,1),xp=Q(1);
  for(let n=0;n<=N;n++){
    for(let k=0;k<5;k++)A[k][n]=mul(row[k],xp);
    if(n===N)break;
    // row(eps) times prod_l (n+l/6-eps)/(n+1-eps), one quotient per l
    for(let l=1;l<=5;l++){
      let num=arr(4,0);num[0]=Q(6*n+l,6);num[1]=Q(-1);
      const inv=Array.from({length:5},(_,k)=>Q(1,BigInt(n+1)**BigInt(k+1)));
      row=epsProd(row,epsProd(num,inv));
    }
    xp=mul(xp,x);
  }
  return A;
}
function rref(A){
  A=A.map(r=>r.slice());const n=A[0].length,piv=[];let k=0;
  for(let j=0;j<n&&k<A.length;j++){
    const i=A.findIndex((r,i)=>i>=k&&r[j][0]);if(i<0)continue;
    [A[i],A[k]]=[A[k],A[i]];const q=A[k][j];A[k]=A[k].map(v=>div(v,q));
    for(let i=0;i<A.length;i++)if(i!==k&&A[i][j][0]){const f=A[i][j];A[i]=A[i].map((v,l)=>sub(v,mul(f,A[k][l])))}
    piv.push(j);k++;
  }return{A,piv};
}
function solve(x){
  const A=series(x),D=A.map(a=>a.map((v,n)=>mul(v,Q(-6*n))));
  // x=8/1331: 6^6/x=198^3, 198=2*3^4*(11/9).
  // x=27/125: 6^6/x=60^3, 60=2^2*3^2*(5/3).
  const first=x[0]===8n, M=first?198n:60n;
  const terms=first?[[1n,3n],[4n,2n],[1n,10n]]:[[2n,3n],[2n,2n],[1n,4n]];
  let product=Q(1);
  for(const [w,d] of terms)product=mul(product,pow(Q(d+1n,d-1n),Number(w)));
  ck(product[0]===M*product[1],"log factorization");
  ck(mul(x,Q(M**3n))[0]===6n**6n&&mul(x,Q(M**3n))[1]===1n,"hypergeometric scaling");
  const base=first?5n*M**3n:M**3n;
  const L=zero(N),P=zero(N);
  for(let n=1;n<=N;n+=2){
    L[n]=mul(Q(6,n),terms.reduce((s,[w,d])=>add(s,Q(w,d**BigInt(n))),Q(0)));
    const sign=((n-1)/2)%2?-1n:1n;
    P[n]=mul(Q(4n*sign,n),add(Q(1n,2n**BigInt(n)),Q(1n,3n**BigInt(n))));
  }
  const p2=prod(P,P),p4=prod(p2,p2),l2=prod(L,L),l3=prod(l2,L),l4=prod(l2,l2);
  // T_j coefficients of exp(L e-5/2 P^2 e^2-43/12 P^4 e^4)
  const T=[arr(N,1),L,minus(scale(l2,Q(1,2)),scale(p2,Q(5,2))),minus(scale(l3,Q(1,6)),scale(prod(L,p2),Q(5,2))),plus(minus(scale(l4,Q(1,24)),scale(prod(l2,p2),Q(5,4))),scale(p4,Q(-11,24)))];
  // P^4 coeff 25/8 -43/12=-11/24.
  const B=[],DB=[];
  for(let j=0;j<5;j++){
    let b=zero(N),d=zero(N);
    for(let l=0;l<=j;l++){b=plus(b,prod(T[j-l],A[l]));d=plus(d,prod(T[j-l],D[l]))}
    B.push(b);DB.push(j?plus(d,scale(B[j-1],Q(6))):d);
  }
  const W=j=>minus(prod(B[j],DB[1]),prod(DB[j],B[1]));
  const fs=[W(4),prod(p2,W(2)),prod(p4,W(0))];ck(fs.every(f=>!f[0][0]),"common zero");
  // Before dividing by s all three have weight at most five in harmonic denominators.
  let checked=0;
  for(let n=0;n<=N;n++){
    let d=1n;for(let i=1n;i<=6n*BigInt(n);i++)d=lcm(d,i);
    const fact=[1n,1n,2n,6n,24n];
    for(let j=0;j<5;j++){
      ck((base**BigInt(n)*d**BigInt(j))%A[j][n][1]===0n,"S denominator");checked++;
      for(const row of [B[j],DB[j]]){ck((fact[j]*base**BigInt(n)*d**BigInt(j))%row[n][1]===0n,"B denominator");checked++}
    }
    for(const f of fs){ck((24n*base**BigInt(n)*d**5n)%f[n][1]===0n,"Wronskian denominator");checked++}
  }
  // Rational moment construction for the unperturbed hypergeometric function.
  const moments=A[0].map((v,n)=>div(v,pow(x,n)));
  let orthogonalChecks=0;
  for(let n=1;n<=4;n++){
    const H=Array.from({length:n},(_,i)=>[...Array.from({length:n},(_,j)=>moments[i+j]),neg(moments[i+n])]);
    const {A:R,piv}=rref(H);
    ck(piv.length===n&&piv.every((v,i)=>v===i),"Hankel invertibility");
    const pn=[...R.map(row=>row[n]),Q(1)];
    for(let k=0;k<n;k++){
      ck(pn.reduce((a,v,j)=>add(a,mul(v,moments[j+k])),Q(0))[0]===0n,"moment orthogonality");
      orthogonalChecks++;
    }
    const norm=pn.reduce((a,v,i)=>pn.reduce((b,w,j)=>add(b,mul(mul(v,w),moments[i+j])),a),Q(0));
    ck(norm[0]>0n&&norm[0]*16n**BigInt(n)<=4n*norm[1],"monic norm bound");
  }
  const F=fs.map(f=>f.slice(1)); // divide by s
  const trials=[];
  for(const n of [1,2,3,4]){
    const m=3*n,cols=3*(n+1);ck(m<F[0].length,"precision");
    const mat=Array.from({length:m},(_,i)=>Array.from({length:cols},(_,j)=>{let l=j%(n+1),f=Math.floor(j/(n+1));return i<l?z():F[f][i-l]}));
    const {A:R,piv}=rref(mat),free=Array.from({length:cols},(_,i)=>i).filter(i=>!piv.includes(i));
    const ints=free.map(j=>{const v=zero(cols-1);v[j]=Q(1);for(let i=0;i<piv.length;i++)v[piv[i]]=neg(R[i][j]);let d=v.reduce((s,[a,b])=>lcm(s,b),1n),w=v.map(([a,b])=>a*(d/b)),g=w.reduce((s,a)=>gcd(s,a),0n);return w.map(a=>a/g)});
    const coeff=(v,i)=>v.reduce((sum,w,j)=>{let l=j%(n+1),f=Math.floor(j/(n+1));return l>i?sum:add(sum,mul(Q(w),F[f][i-l]))},z());
    for(const v of ints)for(let i=0;i<m;i++)ck(coeff(v,i)[0]===0n,"remainder order");
    const evalRows=ints.map(v=>Array.from({length:3},(_,f)=>v.slice(f*(n+1),(f+1)*(n+1)).reduce((a,b)=>a+b,0n)));
    const er=rref(evalRows.map(v=>v.map(w=>Q(w)))).piv.length;
    ck(er===3,"rank of evaluated integer rows");
    const heights=ints.map(v=>v.reduce((s,w)=>abs(w)>s?abs(w):s,0n).toString().length);
    const orders=ints.map(v=>{for(let i=m;i<F[0].length;i++)if(coeff(v,i)[0])return i;return `>=${F[0].length}`});
    trials.push({n,constraints:m,rank:piv.length,kernelDimension:free.length,evalRank:er,coefficientHeightDigits:heights,firstNonzeroOrders:orders});
  }
  return{x:x.join("/"),denominatorBase:String(base),denominatorChecks:checked,orthogonalChecks,trials};
}
return {status:"PASS",terms:N+1,fibers:[solve(Q(8,1331)),solve(Q(27,125))]};
}
console.log(JSON.stringify(audit(),null,2));

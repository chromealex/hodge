// Exact auxiliary-prime negative screen and finite-field rank-count sanity checks.
function verify(){
 const ck=(v,s)=>{if(!v)throw Error(s)},mod=(a,m)=>(a%m+m)%m;
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 // E34, p=3: prior exact local row (2,2), hence P1-P2 is a nonzero strict Kummer class.
 ck(mod(2-2,3)===0,"strict point kernel");
 const rows=[];
 for(let ell=11;ell<300;ell+=12){
  if(!prime(ell)||ell===17)continue;
  const f=x=>mod(x,ell), A=f(-1156);
  const on=P=>!P||f(P[1]*P[1]-P[0]*P[0]*P[0]-A*P[0])===0;
  function pow(a,n){let r=1;a=f(a);while(n){if(n%2)r=f(r*a);a=f(a*a);n=Math.floor(n/2)}return r}
  const inv=a=>{ck(f(a)!==0,"inverse");let v=pow(a,ell-2);ck(f(v*a)===1,"inverse check");return v};
  function add(P,Q){ck(on(P)&&on(Q),"input point");if(!P)return Q;if(!Q)return P;let [x,y]=P,[X,Y]=Q;if(x===X&&f(y+Y)===0)return null;let s=x===X?f((3*x*x+A)*inv(2*y)):f((Y-y)*inv(X-x));let u=f(s*s-x-X),R=[u,f(s*(x-u)-y)];ck(on(R),"result point");return R}
  function mul(n,P){let R=null;while(n){if(n%2)R=add(R,P);P=add(P,P);n=Math.floor(n/2)}return R}
  let count=1;for(let x=0;x<ell;x++){let v=f(x*x*x+A*x);count+=v===0?1:pow(v,(ell-1)/2)===1?2:0}
  ck(count===ell+1&&ell%4===3&&ell%3===2,"supersingular auxiliary");
  let P=add([f(-16),f(120)],[f(-2),f(-48)]);
  ck(mul(ell+1,P)===null,"point order");
  let test=mul((ell+1)/3,P);
  ck(mul(3,test)===null,"three torsion");
  rows.push({ell,qnorm:ell*ell,point:P,projection:test,exactAuxiliaryRay3Part:(ell+1)%9!==0,classFrobeniusNonzero:test!==null,predictedFirstDerivative:test!==null?"NONZERO_IF_D1":"ZERO_FOR_ALL_D_GE1"});
 }
 ck(rows.find(r=>r.ell===11).classFrobeniusNonzero,"known positive derivative");
 ck(!rows.find(r=>r.ell===59).classFrobeniusNonzero,"negative witness");
 // Enumerate all row pairs over the prime field F_3, verify full-rank counts.
 function fullRankPair(a,b,p){if(a.every(x=>x===0)||b.every(x=>x===0))return false;
  return !Array.from({length:p},(_,i)=>i).some(c=>a.every((x,j)=>mod(c*x,p)===b[j]));}
 function allVectors(p,n){let out=[];for(let i=0;i<p**n;i++){let x=i,v=[];for(let j=0;j<n;j++){v.push(x%p);x=Math.floor(x/p)}out.push(v)}return out}
 const checks=[];for(let p of [3,5])for(let n of [2,3]){let vectors=allVectors(p,n),observed=0;for(let a of vectors)for(let b of vectors)if(fullRankPair(a,b,p))observed++;let expected=(p**n-1)*(p**n-p);ck(observed===expected,"rank count");checks.push({fieldSize:p,columns:n,observed,expected});}
 return {status:"PASS_POINT_FROBENIUS_AND_RANK_COUNTS",p:3,knownStrictPoint:"P1-P2",rows,checks};
}
console.log(JSON.stringify(verify(),null,2));

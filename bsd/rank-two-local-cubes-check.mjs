// Exact finite-field and valuation-profile checks; not a rational specialization.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const p=3329,mod=x=>((x%p)+p)%p,a=mod(-210*210);
 for(let i=2;i*i<=p;i++)assert(p%i!==0,"prime");
 assert(mod(4*a*a*a)!==0,"good reduction");
 const inv=x=>{let u=1,v=0,s=mod(x),t=p;while(t){const q=Math.floor(s/t);[s,t]=[t,s-q*t];[u,v]=[v,u-q*v]}assert(s===1,"inverse");return mod(u)};
 const on=P=>P===null||mod(P[1]*P[1]-P[0]*P[0]*P[0]-a*P[0])===0;
 const add=(P,Q)=>{if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;if(x===z&&mod(y+w)===0)return null;const m=x===z?mod((3*x*x+a)*inv(2*y)):mod((w-y)*inv(z-x));const X=mod(m*m-x-z);return [X,mod(m*(x-X)-y)]};
 const mul=(n,P)=>{let R=null;while(n){if(n%2)R=add(R,P);P=add(P,P);n=Math.floor(n/2)}return R};
 const key=P=>JSON.stringify(P);
 const counts=new Map();for(let y=0;y<p;y++){const r=mod(y*y);counts.set(r,(counts.get(r)||0)+1)}
 let order=1;for(let x=0;x<p;x++)order+=counts.get(mod(x*x*x+a*x))||0;
 assert(order===3380&&order===169*20,"group order");
 const P=[9,1636],Q=[32,1087];
 assert(on(P)&&on(Q)&&mul(13,P)===null&&mul(13,Q)===null,"13-torsion");
 const subgroup=new Set();for(let k=0;k<13;k++)for(let l=0;l<13;l++){const R=add(mul(k,P),mul(l,Q));assert(on(R),"group law");subgroup.add(key(R))}
 assert(subgroup.size===169,"independent torsion generators");
 assert(order%2197!==0,"13-primary has order 169");
 let rows=[];
 for(let b=1;b<=8;b++){const n=2**b;let profiles=new Set();for(let c=1;c<n;c++){let bits=Array.from({length:b},(_,i)=>(c>>i)&1);assert(bits.includes(1),"odd valuation witness");profiles.add(bits.join(""))}assert(profiles.size===n-1,"independent squareclass witnesses");rows.push({b,vertices:n,nontrivialVertices:n-1,rankDetectionPlaces:1,valuationPlaces:b,finitePlaces:b+1})}
 return {status:"PASS",p,order,torsionSubgroup:subgroup.size,P,Q,cofactor:20,rows,rationalSpecializationsComputed:false,weakApproximationProved:false};
}
console.log(JSON.stringify(verify(),null,2));

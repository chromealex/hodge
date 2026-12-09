// Independent lower-precision dyadic height replay using only the first sigma coefficient.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const abs=a=>a<0n?-a:a,mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function inv(a,m){a=mod(a,m);let b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1n,"inverse");return mod(u,m)}
 function f(a,b=1n){ok(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),sc=(a,n)=>mul(a,f(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 function isqrt(x){ok(x>=0n,"nonnegative");if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
 function val(a,p=2n){ok(a!==0n,"valuation");let v=0;while(a%p===0n){a/=p;v++}return v}
 function reduce(a,M){let [x,y]=a;if(!x)return 0n;let v=val(y),q=1n<<BigInt(v);ok(x%q===0n,"integral rational");return mod((x/q)*inv(y/q,M),M)}
 const M=1n<<20n,MM=1n<<26n;
 function unit(a,p=2n,m=MM){let [x,y]=a,vx=val(x,p),vy=val(y,p);return {v:vx-vy,u:mod((x/p**BigInt(vx))*inv(y/p**BigInt(vy),m),m)}}
 function logU(u){u=mod(u,M);if(u%4n===3n)u=mod(-u,M);let z=u-1n,r=0n;ok(z%4n===0n,"principal unit");for(let k=1n;k<=20n;k++){let term=reduce(f(z**k,k),M);r=mod(r+(k%2n?term:-term),M)}return r}
 const cases=[[34n,[[9n,8n],[25n,9n]],[17n],[[311189986816n,950506462976n],[950506462976n,667272311808n]],[791142019245n,1007215431023n],11],[210n,[[5n,2n],[6n,1n]],[3n,5n,7n],[[1009882162048n,80452613632n],[80452613632n,825813799552n]],[761804429739n,1001712431411n],9]];
 return {status:"PASS",precision:20,rows:cases.map(([D,params,bad,oldH,oldL,expected])=>{
 const A=D*D, on=P=>eq(sq(P[1]),sub(mul(sq(P[0]),P[0]),sc(P[0],A)));
 function plus(P,Q){let [x,y]=P,[u,v]=Q;let k=eq(x,u)?div(sub(sc(sq(x),3n),f(A)),sc(y,2n)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(k),x),u);return[X,sub(mul(k,sub(x,X)),y)]}
 let [P,Q]=params.map(([m,n])=>{let s=isqrt(m*n*(m*m-n*n)/D);ok(m*n*(m*m-n*n)===D*s*s,"triangle");return[f(D*m,n),f(A*s,n*n)]});
 let rows=[P,Q,plus(P,Q)].map(R=>{
  ok(on(R),"point");
  for(let i=0;i<3;i++){R=plus(R,R);ok(on(R),"doubling")}
  for(let p of bad){let x=unit(R[0],p,p),y=unit(R[1],p,p);if(x.v<0)ok(3*x.v===2*y.v,"formal bad");else {let X=x.v===0?x.u:0n,Y=y.v===0?y.u:0n;ok(y.v>=0&&(mod(2n*Y,p)!==0n||mod(3n*X*X-A,p)!==0n),"smooth bad")}}
  let t=neg(div(R[0],R[1])),d=isqrt(R[0][1]),ut=unit(t),ud=unit(f(d));
  ok(d*d===R[0][1]&&ut.v===ud.v&&ut.v>=3,"formal and denominator");
  // For v>=3 all sigma terms j>=2 have valuation >=25,
  // and all elliptic-log terms j>=2 have valuation >=32.
  let t2=sq(t),t4=sq(t2);
  let h=mod(logU(mod(ut.u*inv(ud.u,MM),MM))+reduce(mul(f(-5n*A,12n),t4),M),M);
  let l=reduce(add(t,mul(f(-2n*A,5n),mul(t4,t))),MM);
  return{h,l,v:ut.v}
 });
 let v=Math.min(rows[0].v,rows[1].v),l=rows.slice(0,2).map(r=>mod(r.l>>BigInt(v),M));
 let [a,c,s]=rows.map(r=>r.h),b=mod(s-a-c,M),H=[[mod(2n*a,M),b],[b,mod(2n*c,M)]];
 ok(H.every((row,i)=>row.every((x,j)=>x===mod(oldH[i][j],M)))&&l.every((x,i)=>x===mod(oldL[i],M)),"independent lower-precision replay");
 let q=[l[1],mod(-l[0],M)],hq=H.map(r=>mod(r[0]*q[0]+r[1]*q[1],M)),fine=mod(hq[0]*q[0]+hq[1]*q[1],M);
 ok(val(fine)===expected,"fine height valuation");
 return {D:String(D),H:H.map(r=>r.map(String)),log:l.map(String),fine:String(fine),fineValuationBeforeDividing64:val(fine),fineHeightValuation:val(fine)-6};
 })};
}
console.log(JSON.stringify(verify(),null,2));

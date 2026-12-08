// Stage 238: finite-field parabolic traces and exact Frobenius polynomial certificates.
// This does not realize ordinary Hodge factors as compatible arithmetic systems.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const sf=n=>{let t=n,r=1n;for(let p=2n;p*p<=t;p++){let k=0;while(t%p===0n){t/=p;k++}if(k%2)r*=p}return r*t};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const prime=p=>{if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true};
function trace(p,r,degree){
 const q=p**degree, mod=x=>(x%p+p)%p;
 const squares=new Set(Array.from({length:p-1},(_,i)=>mod((i+1)*(i+1))));let d=2;while(squares.has(d))d++;
 const add=(a,b)=>mod(a%p+b%p)+p*mod(Math.floor(a/p)+Math.floor(b/p));
 const neg=a=>mod(-(a%p))+p*mod(-Math.floor(a/p));
 const sub=(a,b)=>add(a,neg(b));
 const mul=(a,b)=>{let x=a%p,y=Math.floor(a/p),z=b%p,w=Math.floor(b/p);return mod(x*z+d*y*w)+p*mod(x*w+y*z)};
 const pow=(a,n)=>{let v=1;while(n){if(n%2)v=mul(v,a);a=mul(a,a);n=Math.floor(n/2)}return v};
 test(prime(p)&&!squares.has(d),"field definition");
 const inv=Array.from({length:q},(_,i)=>i?pow(i,q-2):0);
 test(inv.every((v,i)=>!i||mul(i,v)===1),"inverse field table");
 const chi=Array(q).fill(-1);chi[0]=0;for(let i=1;i<q;i++)chi[mul(i,i)]=1;
 test(chi.filter(x=>x===1).length===(q-1)/2,"quadratic character");
 const i27=inv[27%p],i4=inv[4],x3=Array.from({length:q},(_,u)=>mul(mul(u,u),u));
 const tr1=t=>{let s=0;for(let u=0;u<q;u++)s-=chi[sub(add(sub(x3[u],mul(3,u)),2),mul(4,t))];return s};
 const tr2=t=>{let s=0,k=mul(t,i27);for(let u=0;u<q;u++){let v=add(u,k);s-=chi[add(x3[u],mul(mul(v,v),i4))]}return s};
 let total=0;for(let v=0;v<q;v++){if(v===0||v===1||v===r)continue;total-=tr1(mul(v,inv[sub(v,1)]))*tr2(mul(r,inv[sub(r,v)]));}
 total-=(q+1)*(chi[3]*chi[neg(inv[12%p])]+chi[neg(3)]);
 test(Number.isSafeInteger(total),"exact integer trace");
 return BigInt(total);
}
const rows=[];
for(const [zn,zd,p,expected,sfExpected] of [[1331,8,17,[132,-5628],166],[1331,8,29,[150,-31440],27433],[1331,8,31,[243,-67927],193],[125,27,13,[36,-5152],166],[125,27,31,[243,-67927],193]]){
 test(zn%p!==0&&zd%p!==0&&(zn-zd)%p!==0,"Dwork good parameter");
 let roots=[];for(let r=1;r<p;r++)if((zd*(1-r)**2+4*zn*r)%p===0)roots.push(r);
 test(roots.length===2&&roots.every(r=>r!==1&&r!==p-1)&&roots[0]*roots[1]%p===1,"two good split reciprocal roots");
 const rrows=[];
 for(const r of roots){
  const T=trace(p,r,1),T2=trace(p,r,2),m=BigInt(p)**3n;
  test(T*T===BigInt(expected[0])**2n&&T2===BigInt(expected[1]),"spin trace witness");
  test((T*T-T2)%2n===0n,"Newton parity");let B=(T*T-T2)/2n,delta=T*T-4n*(B-2n*m);
  test(delta>0n&&sf(delta)===BigInt(sfExpected),"real trace field");
  test(sf(delta)>1n,"nonsquare delta");
  test(T*T<16n*m&&B+2n*m>0n&&(B+2n*m)**2n>4n*T*T*m,"strict real trace root bounds");
  const pp=BigInt(p),val=a=>{let v=0;while(a&&a%pp===0n){a/=pp;v++}return a?v:Infinity};
  test([m*m,-m*T,B,-T,1n].map(val).join(",")==="6,3,1,0,0","distinct Newton slopes");
  // For finite power fixtures, test that the trace-difference coefficient stays nonzero.
  const a=T,b=B-2n*m;
  const mulF=([r,s],[t,u])=>[r*t-b*s*u,r*u+s*t+a*s*u];
  let prev=[2n,0n],cur=[0n,1n];
  for(let k=1;k<=8;k++){
   test(cur[1]!==0n,"powered real trace remains quadratic");
   let w=mulF([0n,1n],cur);let next=[w[0]-m*prev[0],w[1]-m*prev[1]];prev=cur;cur=next;
  }
  rrows.push({r,T:String(T),T2:String(T2),B:String(B),delta:String(delta),realField:String(sf(delta)),coefficients:[String(m*m),String(-m*T),String(B),String(-T),"1"]});
 }
 rows.push({z:zn+"/"+zd,p,roots:rrows});
}
for(const ds of [[166n,27433n,193n],[166n,193n]]){
 for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++)test(gcd(ds[i],ds[j])===1n,"independent squareclasses coprime");
 for(let mask=1;mask<(1<<ds.length);mask++){let t=1n;for(let i=0;i<ds.length;i++)if(mask>>i&1)t*=ds[i];test(sf(t)>1n,"independent squareclass products")}
}
return {status:"PASS",checks,rows,minimumRealCoefficientDegree:[8,4]};
}
console.log(JSON.stringify(audit(),null,2));

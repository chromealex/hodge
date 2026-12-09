// Exact minimal-conductor Weber residue certificate for good split primes.
// Witnesses generated separately; validity is checked without assuming their construction.
const fixtures=[
 {p:5,pi:[1,2],l:"2890001",i:"2888301",Q:["698139","1546238"]},
 {p:13,pi:[2,3],l:"528264257",i:"528241273",Q:["275184776","401146302"]},
 {p:29,pi:[2,5],l:"29434206097",i:"29434034533",Q:["17794576657","20739063569"]}
];
function verify({p,pi,l:ls,i:is,Q:qs}){
 const B=BigInt, mod=(x,m)=>(x%m+m)%m, pow=(a,n,m)=>{let r=1n;a=mod(a,m);while(n){if(n%2n)r=r*a%m;a=a*a%m;n/=2n}return r};
 const prime=n=>{if(n<2n)return false;for(let i=2n;i*i<=n;i+=i===2n?1n:2n)if(n%i===0n)return false;return true};
 const check=(v,m)=>{if(!v)throw Error(m)};
 check(Number.isSafeInteger(p)&&p<=10000&&p!==17&&p%4===1&&prime(B(p)),"good split prime");
 let [aa,bb]=pi;check(aa*aa+bb*bb===p,"Gaussian factor");
 const P=B(p),m=P**3n,l=B(ls),ii=B(is),Q=qs.map(B);
 check(prime(l)&&l!==P&&l!==17n&&l!==2n&&(l-1n)%m===0n,"auxiliary prime");
 const rt=mod(-B(aa)*pow(B(bb),P-2n,P),P);
 const primitive=(()=>{for(let g=2n;g<P;g++){let s=new Set(),x=1n;for(let j=0;j<p-1;j++){s.add(x);x=x*g%P}if(s.size===p-1)return g}})();
 const logs=new Map();let w=1n;for(let j=0;j<p-1;j++){logs.set(w,j);w=w*primitive%P}
 const jac=(a,n)=>{let s=1;a=(a%n+n)%n;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0};
 const md=(a,m)=>(a%m+m)%m,gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const reps=[],counts=Array(p-1).fill(0);
 for(let a=0;a<68;a++)for(let b=0;b<68;b++){
  if(gcd(a*a+b*b,68)!==1)continue;
  if(a*68+b!==Math.min(...[[a,b],[md(-b,68),a],[md(-a,68),md(-b,68)],[b,md(-a,68)]].map(([x,y])=>x*68+y)))continue;
  let x=a,y=b,u=0;while(!(md(x,2)===1&&md(y,2)===0&&md(x+y,4)===1)){[x,y]=[-y,x];u++}
  for(let k=0;k<p;k++){let A=a+68*k,t=mod(B(A)+rt*B(b),P);if(!t)continue;let c=mod(pow(rt,B(u),P)*B(jac(34,A*A+b*b))*t,P);let e=logs.get(c);check(e!==undefined,"char");reps.push([A,b,e]);counts[e]++}
 }
 check(reps.length===512*(p-1)&&counts.every(x=>x===512),"ray quotient");
 const f=x=>mod(x,l),inv=x=>{check(f(x)!==0n,"zero divisor");return pow(x,l-2n,l)};
 check(f(ii*ii)===l-1n&&f(Q[1]**2n-Q[0]**3n+Q[0])===0n,"CM point");
 function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[X,Y]=Q;if(x===X&&f(y+Y)===0n)return null;let t=x===X?f((3n*x*x-1n)*inv(2n*y)):f((Y-y)*inv(X-x));let u=f(t*t-x-X);return [u,f(t*(x-u)-y)]}
 function mul(n,P){if(n<0n)return mul(-n,P?[P[0],f(-P[1])]:null);let R=null;while(n){if(n%2n)R=add(R,P);P=add(P,P);n/=2n}return R}
 function cm(a,b,Q){return add(mul(a,Q),mul(b,Q?[f(-Q[0]),f(ii*Q[1])]:null))}
 function gdiv([a,b],[c,d]){let n=c*c+d*d,x=a*c+b*d,y=b*c-a*d;check(x%n===0n&&y%n===0n,"Gaussian division");return [x/n,y/n]}
 const piB=[B(aa),B(bb)],F=[68n*B(aa),68n*B(bb)],factors=[[1n,1n],[4n,1n],[4n,-1n],piB];
 check(cm(...F,Q)===null&&factors.every(v=>cm(...gdiv(F,v),Q)!==null),"primitive Gaussian torsion");
 let WF=Array(p-1).fill(1n);for(let [a,b,e] of reps){let T=cm(B(a),B(b),Q);check(T&&T[0]!==0n,"Weber residue");WF[e]=f(WF[e]*T[0]*T[0])}
 let h=1n;for(let g=2n;h===1n;g++){let x=pow(g,(l-1n)/m,l);if(pow(x,m/P,l)!==1n)h=x}
 check(pow(h,m,l)===1n&&pow(h,m/P,l)!==1n,"log generator");
 let step=1n;while(step*step<m)step++;
 const table=new Map();let t=1n;for(let j=0n;j<step;j++){table.set(t,j);t=f(t*h)}let stride=inv(t);
 const dl=z=>{let v=z;for(let i=0n;i<=step;i++){if(table.has(v)){let j=(i*step+table.get(v))%m;check(pow(h,j,l)===z,"log");return j}v=f(v*stride)}throw Error("log absent")};
 const n=(p-1)/2,r=WF.map((x,j)=>dl(pow(f(x*inv(WF[(j+n)%(p-1)])),(l-1n)/m,l)));
 check(r.every((v,j)=>(v+r[(j+n)%(p-1)])%m===0n),"minus");
 let z=primitive;for(let k=0;k<2;k++)z=pow(z,P,m);check(pow(z,B(p-1),m)===1n&&pow(z,B(n),m)===m-1n,"Teich lift");
 const dft=Array.from({length:n},(_,i)=>r.slice(0,n).reduce((s,v,j)=>(s+v*pow(z,B((2*i+1)*j),m))%m,0n));
 const val=x=>{if(!x)return 3;let n=0;while(x%P===0n){n++;x/=P}return n};
 let v=dft.map(val),sum=v.reduce((a,b)=>a+b,0);
 // Direct determinant over Z, independent of the Fourier diagonalization.
 let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>r[(i+j)%(2*n)])),prev=1n,sgn=1n,zero=false;
 for(let k=0;k<n-1;k++){let j=k;while(j<n&&A[j][k]===0n)j++;if(j===n){zero=true;break}if(j!==k){[A[j],A[k]]=[A[k],A[j]];sgn=-sgn}
  let pivot=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let v=pivot*A[i][j]-A[i][k]*A[k][j];check(v%prev===0n,"Bareiss");A[i][j]=v/prev}A[i][k]=0n}prev=pivot}
 const det=zero?0n:mod(sgn*A[n-1][n-1],m);check(val(det)===Math.min(3,sum),"determinant valuation");
 return {status:sum<3?"PASS_RELATIVE_INDEX_BOUND":"INCONCLUSIVE",p,pi,rootI:rt.toString(),rayClasses:reps.length,cosetSize:counts[0],l:ls,i:is,Q:qs,logGenerator:String(h),relativeLogs:r.slice(0,n).map(String),eigenvalues:dft.map(String),valuations:v,determinantModP3:String(det),relativeClassNumberValuationUpper:sum<3?sum:null};
}
console.log(JSON.stringify(fixtures.map(verify),null,2));

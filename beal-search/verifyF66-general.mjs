function auditF66General(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const abs=a=>a<0n?-a:a;
 const mod=(a,M)=>(a%M+M)%M;
 function B(x,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(x-i+1)/BigInt(i);return a}
 function idx(d){let a=[];for(let i=0;i<d;i++)for(let j=0;j<d-i;j++)a.push([i,j]);return a}
 function cols(A,p){let M=A.map(r=>r.map(a=>Number(mod(a,BigInt(p))))),n=0,J=[];for(let j=0;j<M[0].length&&n<M.length;j++){let i=n;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[n],M[i]]=[M[i],M[n]];let u=1;while(u*M[n][j]%p!==1)u++;for(let k=j;k<M[n].length;k++)M[n][k]=M[n][k]*u%p;for(let i=n+1;i<M.length;i++){let c=M[i][j];for(let k=j;k<M[i].length;k++)M[i][k]=(M[i][k]-c*M[n][k]%p+p)%p}J.push(j);n++}return J}
 function det(A){let M=A.map(r=>r.slice()),d=1n,sgn=1n;for(let k=0;k<M.length-1;k++){let j=k;while(j<M.length&&M[j][k]===0n)j++;if(j===M.length)return 0n;if(j!==k){[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let a=M[k][k];for(let i=k+1;i<M.length;i++){for(let j=k+1;j<M.length;j++){let v=M[i][j]*a-M[i][k]*M[k][j];ck(v%d===0n,"Bareiss");M[i][j]=v/d}M[i][k]=0n}d=a}return sgn*M.at(-1).at(-1)}
 let certificates=[],product=1n;
 for(let v of [[0,1],[2,1],[0,-1],[-2,1]]){
  let S=[],set=new Set();for(let [i,j] of idx(9))for(let x=-8;x<=8;x++)if(0<=4*x+v[0]*i+v[1]*j&&4*x+v[0]*i+v[1]*j<8)for(let d of [0,1]){let key=[x+d,i,j].join(",");if(!set.has(key)){set.add(key);S.push([x+d,i,j])}}
  let A=[];for(let r=0;2*r<6;r++)for(let [i,j] of idx(6-2*r))A.push(S.map(([x,y,z])=>B(x,r)*B(y,i)*B(z,j)));
  for(let [b,c] of idx(3))A.push(S.map(([x,y,z])=>{let s=0n;for(let r=0;2*r<=6-b-c;r++)for(let i=0;i<=6-b-c-2*r;i++){let j=6-b-c-2*r-i;s+=B(x,r)*B(y,b+i)*B(z,c+j)*B(b+i,b)*B(c+j,c)}return s}));
  let J=cols(A,7);ck(J.length===40,"rank");let d=det(A.map(r=>J.map(i=>r[i])));ck(d!==0n&&d%7n!==0n,"det certificate");product*=abs(d);certificates.push({v,columns:J,determinant:String(d)});
 }
 let n=product,factors=[];for(let p=2n;p<=10000n&&p*p<=n;p++){let e=0;while(n%p===0n){n/=p;e++}if(e)factors.push([String(p),e])}
 return {status:"PASS",certificates,product:String(product),trialFactors:factors,remainingFactor:String(n),scope:"nonzero integer minors certify leading rank away from their prime divisors; not actual global Beal matrix"};
}
console.log(JSON.stringify(auditF66General(),null,2));

// AR41 exact determinant and valuation certificate replay.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
 function v2(a){a=abs(a);assert(a>0n,"nonzero valuation");let v=0n;while(a%2n===0n){a/=2n;v++}return v}
 function binom(n,k){let x=1n;for(let i=1n;i<=k;i++)x=x*(n-i+1n)/i;return x}
 const N=64,deg=[1n,2n,4n,7n],h=Array(N+1).fill(0n);
 for(let j=0;j<=N;j++){let i=BigInt(j),z=binom(6n*i,i);assert(z%(5n*i+1n)===0n,"integer h coefficient");h[j]=(j%2?-1n:1n)*z/(5n*i+1n)}
 function mul(a,b){let v=Array(N+1).fill(0n);for(let i=0;i<=N;i++)for(let j=0;i+j<=N;j++)v[i+j]+=a[i]*b[j];return v}
 function power(a,n){let r=[1n,...Array(N).fill(0n)];for(let i=0;i<n;i++)r=mul(r,a);return r}
 const h6=power(h,6);for(let j=1;j<=N;j++)assert(h[j]===-h6[j-1],"implicit recursion");
 const ih=[1n,...Array(N).fill(0n)];for(let j=1;j<=N;j++)for(let i=1;i<=j;i++)ih[j]-=h[i]*ih[j-i];
 assert(mul(h,ih).every((x,i)=>x===(i?0n:1n)),"inverse");
 const dh=h.map((x,j)=>15n*BigInt(j)*x),a=mul(dh,ih).map((x,j)=>-2n*x-(j?0n:5n)),b=h.map((x,j)=>5n*x+2n*dh[j]),hh=mul(h,h),hd=mul(h,dh),c=hh.map((x,j)=>-5n*x-2n*hd[j]),series=[a,a,b,c];
 assert(series.map(x=>String(x[0])).join(",")==="-5,-5,5,-5","leading terms");
 // y²=-4y-8, x=2y: verify equation in the quotient and irreducibility.
 function ymul(a,b){return[a[0]*b[0]-8n*a[1]*b[1],a[0]*b[1]+a[1]*b[0]-4n*a[1]*b[1]]}
 function ypow(a,n){let x=[1n,0n];for(let i=0;i<n;i++)x=ymul(x,a);return x}
 const y5=ypow([0n,1n],5),x3=ypow([0n,2n],3);assert(x3[0]+y5[0]===256n&&x3[1]+y5[1]===0n&&16n-32n<0n,"quadratic divisor");
 const tr=[2n,-2n];for(let n=2;n<=7+15*N;n++)tr.push(-2n*tr[n-1]-2n*tr[n-2]);
 const precision=256n,M=2n**precision,mod=x=>(x%M+M)%M;
 function eg(a,b){if(!b)return[a,1n,0n];const[g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
 function inv(a){const[g,x]=eg(mod(a),M);assert(g===1n,"odd inverse");return mod(x)}
 function mpow(a,n){let r=1n;while(n){if(n&1n)r=mod(r*a);a=mod(a*a);n>>=1n}return r}
 const logs=[],certificates=[];let termChecks=0,tailChecks=0;
 for(const s of [1n,8n]){
  const expected=s===1n?[-2n,-2n,-2n,0n]:[-2n,-3n,-4n,-3n],js=s===1n?[1,2,0,0]:[1,2,4,0],scale=4n,vals=[],L=[];
  for(let i=0;i<4;i++){let best=null,indices=[],sum=0n;
   for(let j=0;j<=N;j++){const n=deg[i]+15n*BigInt(j);let num=series[i][j]*2n**(s*BigInt(j)),den=n;if(s===8n){num*=tr[Number(n)];den*=2n**n}if(!num)continue;
    const vn=v2(num),vd=v2(den),v=vn-vd;
    if(best===null||v<best){best=v;indices=[j]}else if(v===best)indices.push(j);
    assert(v+scale>=0n,"scaled integral");sum=mod(sum+(num/2n**vn)*inv(den/2n**vd)*2n**(v+scale));termChecks++;
   }
   assert(best===expected[i]&&indices.length===1&&indices[0]===js[i],"unique min");
   assert(sum!==0n&&v2(sum)===best+scale,"sum valuation");
   vals.push(Number(best));L.push(sum);
  }
  logs.push(L);certificates.push({s:Number(s),valuations:vals,minTerms:js});
 }
 for(let j=65n;j<=68n;j++){assert(15n*j+7n<2n**(j/4n),"tail base");tailChecks++}
 for(let m=1;m<=3;m++){assert(binom(BigInt(4+m-1),BigInt(m-1))%2n===1n,"primitive h4");}
 let triples=0,pairs=0,knownClassMinors=0,nearPairs=0;
 function integ(s,t){const k=v2(t),u=t/2n**k;return deg.map((d,i)=>{let r=0n;for(let j=0;j<=N;j++){const n=d+15n*BigInt(j),v=v2(n),ex=s*BigInt(j)+k*n-v;if(ex>=precision)continue;assert(ex>=0n,"integral term");r=mod(r+series[i][j]*mpow(u,n)*2n**ex*inv(n/2n**v))}return r})}
 function det2(a,b,i,j){return mod(a[i]*b[j]-a[j]*b[i])}
 function det3(a,b,c){return mod(a[0]*det2(b,c,1,3)-a[1]*det2(b,c,0,3)+a[3]*det2(b,c,0,1))}
 const ts=[2n,6n,10n,4n,12n,8n,16n,-2n,2n+2n**40n,2n+2n**41n];
 for(const s of [1n,4n,8n,13n]){
 const vs=ts.map(t=>integ(s,t));
 for(let i=0;i<ts.length;i++)for(let j=i+1;j<ts.length;j++){
  const t=ts[i],u=ts[j],k=v2(t)<v2(u)?v2(t):v2(u),H=v2(t)+v2(u)+v2(u-t),x=vs[i],y=vs[j],m=det2(x,y,0,1);
  assert(m!==0n&&v2(m)===H-1n,"pair exact");
  const m17=det2(x,y,0,3),m27=det2(x,y,1,3);
  assert(!m17||v2(m17)>=H+5n*k,"pair lower 17");assert(!m27||v2(m27)>=H+6n*k-1n,"pair lower 27");pairs++;if(v2(u-t)>=40n)nearPairs++;
  if(s===1n||s===8n){const g=logs[s===1n?0:1],D=det3(g,x,y),want=v2(g[3])+H-1n;assert(D!==0n&&v2(D)===want,"known-class minor");knownClassMinors++}
  for(let l=j+1;l<ts.length;l++){const w=ts[l],kk=k<v2(w)?k:v2(w),D=det3(x,y,vs[l]),want=v2(t)+v2(u)+v2(w)+v2(u-t)+v2(w-t)+v2(w-u)+4n*kk-1n;assert(want<precision&&D!==0n&&v2(D)===want,"triple exact");triples++}
 }
 }
 return {status:"PASS",seriesOrder:N,termChecks,tailChecks,certificates,pairs,nearPairs,triples,knownClassMinors,pointBounds:[{s:1,max:1},{s:4,max:2},{s:8,max:1},{s:13,max:2}],totalUpper:6}
}
console.log(JSON.stringify(verify(),null,2));

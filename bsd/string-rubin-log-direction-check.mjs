import {readFileSync} from 'node:fs';
function audit(h,comparison){
 const ck=(b,s)=>{if(!b)throw Error(s)},mod=(a,m)=>(a%m+m)%m;
 function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"inverse");return mod(u,m)}
 function pow(a,n,m){let r=1n;for(a=mod(a,m);n;n>>=1n,a=mod(a*a,m))if(n&1n)r=mod(r*a,m);return r}
 function logDigit(x,y,N,p){const m=p*p,A=-1156n,w=mod(2n*y,m),v=mod(w**4n,m),f=new Map([[0,0n],[1,1n],[2,1n],[3,mod(3n*x**4n+6n*A*x*x-A*A,m)],[4,mod(2n*(x**6n+5n*A*x**4n-5n*A*A*x*x-A**3n),m)]]);
 function F(n){if(f.has(n))return f.get(n);let j=Math.floor(n/2),r;if(n%2){let L=F(j+2)*F(j)**3n,R=F(j-1)*F(j+1)**3n;r=j%2?L-v*R:v*L-R}else r=F(j)*(F(j+2)*F(j-1)**2n-F(j-2)*F(j+1)**2n);r=mod(r,m);f.set(n,r);return r}
 const psi=n=>mod(F(n)*(n%2?1n:w),m);
 let phi=mod(x*psi(N)**2n-psi(N-1)*psi(N+1),m),om=mod((F(N+2)*F(N-1)**2n-F(N-2)*F(N+1)**2n)*(N%2?y:inv(2n,m)),m);
 ck(phi%p!==0n&&om%p!==0n&&psi(N)%p===0n,"formal");let t=mod(-phi*psi(N)*inv(om,m),m);ck(t%p===0n,"t");return mod(t/p*inv(BigInt(N),p),p)}
 let rows=h.rows.map(r=>{let p=BigInt(r.p),N=r.N,a=mod(-2n*BigInt(r.hs[0]),p),b=mod(-2n*BigInt(r.cross),p),c=mod(-2n*BigInt(r.hs[1]),p),D=mod(a*c-b*b,p);ck(D===mod(4n*BigInt(r.det),p),"det");let L=[logDigit(-16n,120n,N,p),logDigit(-2n,48n,N,p)];ck(L.every((l,j)=>l===logDigit(j?-2n:-16n,j?48n:120n,2*N,p)),"scaling");ck(L.some(l=>l!==0n),"primitive local");let q=mod(a*L[1]**2n-2n*b*L[0]*L[1]+c*L[0]**2n,p),odd=D===0n&&BigInt(r.det)%p===0n&&BigInt(r.det)%(p*p)!==0n,nonsquare=pow(D,(p-1n)/2n,p)===p-1n,delta=nonsquare||odd;
 let prior=comparison.relativeRows.find(t=>t.p===r.p);ck(prior&&prior.lhs===prior.rhs&&prior.lhs!==0&&prior.v===(odd?1:0),"inherited leading valuation");
 if(nonsquare)ck(q!==0n,"anisotropic strict");
 return {p:r.p,L:L.map(Number),strict:Number(q),det:Number(D),nonsquare,odd,delta,primitiveRubin:delta&&q!==0n};
 });
 let counts={total:rows.length,nonsquare:rows.filter(r=>r.nonsquare).length,odd:rows.filter(r=>r.odd).length,strictUnit:rows.filter(r=>r.strict!==0).length,deltaCertified:rows.filter(r=>r.delta).length,primitiveRubin:rows.filter(r=>r.primitiveRubin).length};
 ck(JSON.stringify(counts)==='{"total":146,"nonsquare":74,"odd":1,"strictUnit":145,"deltaCertified":75,"primitiveRubin":75}',"regression");
 return {status:"PASS_EXACT_RUBIN_LOG_DIRECTION",rows,counts,exceptions:rows.filter(r=>!r.strict).map(r=>r.p),scalingChecks:rows.length*2}
}
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
console.log(JSON.stringify(audit(read('./string-fast-height-check.json'),read('./string-relative-moment-check.json')),null,2));

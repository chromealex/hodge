function auditF63(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function val(a,p){a=abs(a);if(!a)throw Error("zero val");let k=0;while(a%p===0n){a/=p;k++}return k}
 function bin(n,k){if(k<0||n<k)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-k+i)/BigInt(i);return v}
 function det(A){A=A.map(r=>r.slice());let d=1n,sgn=1n;for(let k=0;k<A.length-1;k++){let j=k;while(j<A.length&&!A[j][k])j++;if(j===A.length)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];sgn=-sgn}let a=A[k][k];for(let i=k+1;i<A.length;i++){for(let j=k+1;j<A.length;j++){let v=A[i][j]*a-A[i][k]*A[k][j];ck(v%d===0n,"Bareiss");A[i][j]=v/d}A[i][k]=0n}d=a}return sgn*A.at(-1).at(-1)}
 function rankcols(A,p){let B=A.map(r=>r.map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p)))),n=A.length,idx=[];for(let j=0;j<A[0].length&&idx.length<n;j++){let k=idx.length,i=k;while(i<n&&!B[i][j])i++;if(i===n)continue;[B[k],B[i]]=[B[i],B[k]];let u=1;while(u*B[k][j]%p!==1)u++;for(let t=j;t<B[k].length;t++)B[k][t]=B[k][t]*u%p;for(let i=k+1;i<n;i++){let c=B[i][j];for(let t=j;t<B[i].length;t++)B[i][t]=(B[i][t]-c*B[k][t]%p+p)%p}idx.push(j)}return idx}
 function rat(a,b){let g=gcd(a,b);a/=g;b/=g;return b<0n?[-a,-b]:[a,b]}
 const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
 function rp(a,k){if(k<0){a=[a[1],a[0]];k=-k}return rat(a[0]**BigInt(k),a[1]**BigInt(k))}
 function matrix(a,b,p,q,ell,Q,w,v,betacut){
  let X=BigInt(a)**BigInt(p),Y=BigInt(b)**BigInt(q),z=[-X,Y];ck((X+Y)%BigInt(Q)**BigInt(ell)===0n&&gcd(X*Y,BigInt(Q))===1n,"z congruence");
  let D=3*ell,K=D+ell,S=[],seen=new Set();for(let x=-K;x<=K;x++)for(let y=0;y<=K;y++)for(let t=0;t+y<=K;t++){let k=2*ell*x+v[0]*y+v[1]*t;if(k>=0&&k<K)for(let dx of [0,1]){let key=[x+dx,y,t].join(",");if(!seen.has(key)){seen.add(key);S.push([x+dx,y,t])}}}
  const residues=(x)=>{let Qb=BigInt(Q);for(let r=1n;r<=Qb;r++)if(gcd(r,Qb)===1n&&(r*x[0]-x[1])%Qb===0n)return r;throw Error("correction")};
  let rho=w.map(residues),ps=S.map(([x,y,t])=>mul(mul(rp(z,x),rp(w[0],y)),rp(w[1],t))),L=ps.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),coords=ps.map(x=>x[0]*(L/x[1])),G=coords.reduce((s,x)=>gcd(s,x),0n);coords=coords.map(x=>x/G);
  let rows=[],betas=[];for(let r=0;r*ell<D;r++)for(let y=0;y+r*ell<D;y++)for(let t=0;t+y+r*ell<D;t++)rows.push(S.map(([x,i,j])=>bin(x+Math.ceil(K/2),r)*bin(i,y)*bin(j,t)));
  let N0=rows.length;for(let y=0;y<betacut;y++)for(let t=0;t+y<betacut;t++){betas.push([y,t]);rows.push(S.map(([x,i,j],k)=>i<y||j<t?0n:coords[k]*bin(i,y)*bin(j,t)*rho[0]**BigInt(i-y)*rho[1]**BigInt(j-t)))}
  let idx=[];for(let r of [101,103,107,109,113,127,131]){idx=rankcols(rows,r);if(idx.length===rows.length)break}ck(idx.length===rows.length,"rank");
  let delta=det(rows.map(r=>idx.map(i=>r[i])));ck(delta!==0n,"minor");
  let gain=betas.reduce((s,x)=>s+D-x[0]-x[1],0),base=BigInt(Q)**BigInt(gain);ck(delta%base===0n,"source divisor");
  let supports=[];for(let prime of [2n,3n,5n,7n,11n,13n,17n,19n])if(X*Y%prime===0n){
   let vv=coords.map(c=>val(c,prime)),chosen=idx.map(i=>vv[i]).sort((a,b)=>a-b),sorted=vv.slice().sort((a,b)=>a-b);
   let h=sorted.slice(0,betas.length).reduce((a,b)=>a+b,0),hc=chosen.slice(0,betas.length).reduce((a,b)=>a+b,0);
   let dp=Array(1<<betas.length).fill(Infinity);dp[0]=0;
   for(let i of idx){let next=dp.slice();for(let mask=0;mask<dp.length;mask++)if(Number.isFinite(dp[mask]))for(let j=0;j<betas.length;j++)if(!(mask>>j&1)&&S[i][1]>=betas[j][0]&&S[i][2]>=betas[j][1])next[mask|1<<j]=Math.min(next[mask|1<<j],dp[mask]+vv[i]);dp=next}
   let matched=dp.at(-1),actual=val(delta,prime);ck(Number.isFinite(matched)&&actual>=matched&&matched>=hc&&hc>=h,"support divisibility");base*=prime**BigInt(matched);supports.push({prime:Number(prime),full:h,minor:hc,matching:matched,actual});
  }ck(delta%base===0n,"combined");
  return {a,b,p,q,ell,Q,v,w:w.map(x=>x.map(String)),columns:S.length,rows:rows.length,correctionRows:betas.length,baseExponent:gain,supports,combinedDigits:String(base).length,minorDigits:String(abs(delta)).length}
 }
 let pair;for(let a=2;a<=20&&!pair;a++)for(let b=2;b<=20;b++)if(gcd(BigInt(a),BigInt(b))===1n&&BigInt(a*b)%7n&&((BigInt(a)**3n+BigInt(b)**5n)%49n===0n)){pair=[a,b];break}
 ck(pair,"pair");
 let [a,b]=pair,X=BigInt(a)**3n,Y=BigInt(b)**5n;
 let fixtures=[];
 for(let v of [[0,1],[2,1],[0,-1],[-2,1]])for(let w of [[[1n,1n],[1n,1n]],[[X,1n],[1n,Y]],[[1n,X],[Y,1n]]])fixtures.push(matrix(a,b,3,5,2,7,w,v,3));
 let binomialChecks=0;
 for(let D=1;D<=100;D++)for(let b=0;b<=D;b++)for(let p of [2,3,5,7,11,13]){
   let k=0,n=p;while(n<=D){k++;n*=p}ck(val(bin(D,b),BigInt(p))<=k,"binomial carry ceiling");binomialChecks++;
 }
 return {status:"PASS",fixtureCount:fixtures.length,fixtures,binomialChecks,positiveFull:fixtures.filter(f=>f.supports.some(s=>s.full>0)).length,positiveMatching:fixtures.filter(f=>f.supports.some(s=>s.matching>0)).length,matchingImproves:fixtures.filter(f=>f.supports.some(s=>s.matching>s.minor)).length};
}
console.log(JSON.stringify(auditF63(),null,2));

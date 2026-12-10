// QM-46: finite reversible bridge identities and high-girth path arithmetic.
let algebra=0,walk=0,scale=0;
const ck=(b,m)=>{if(!b)throw Error(m)};
let seed=413;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
for(const d of [2,3,5,8])for(let q=0;q<40;q++){
 const A=Array.from({length:d},()=>Array(d).fill(0));
 for(let x=0;x<d;x++)for(let y=x+1;y<d;y++)A[x][y]=A[y][x]=rnd()/(2*d);
 for(let x=0;x<d;x++)A[x][x]=1-A[x].reduce((s,v)=>s+v,0);
 const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0)));
 const P=mul(A,A),P2=mul(P,P),f=Array.from({length:d},()=>2*rnd()-1),mean=f.reduce((s,v)=>s+v,0)/d;
 for(let x=0;x<d;x++)f[x]-=mean;
 const mv=(M,v)=>M.map(r=>r.reduce((s,p,i)=>s+p*v[i],0));
 const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0)/d;
 const pf=mv(P,f),g=pf.map(()=>0);
 const M=P2.map((r,i)=>[...r.map((v,j)=>v+(i===j?1:0)),pf[i]]);
 for(let i=0;i<d;i++){let p=M[i][i];for(let j=i;j<=d;j++)M[i][j]/=p;for(let k=0;k<d;k++)if(k!==i){let v=M[k][i];for(let j=i;j<=d;j++)M[k][j]-=v*M[i][j];}}
 for(let i=0;i<d;i++)g[i]=M[i][d];
 let B=0,W=0,H=0;
 for(let y=0;y<d;y++)for(let z=0;z<d;z++){
  let p=P2[y][z]/d,avg=0,sq=0;
  for(let x=0;x<d;x++){let v=P[x][y]*P[x][z]/(d*p);avg+=v*f[x];sq+=v*f[x]*f[x];}
  B+=p*(sq-avg*avg);
 }
 for(let x=0;x<d;x++)for(let u=0;u<d;u++){
  let w=0,h=0;for(let y=0;y<d;y++){h+=Math.sqrt(P[x][y]*P[u][y]);for(let z=0;z<d;z++)w+=P[x][y]*P[u][y]*P[x][z]*P[u][z]*d/P2[y][z];}
  ck(w+1e-10>=h**4,"affinity");algebra++;
  W+=w*(f[x]-f[u])**2/(2*d*d);H+=h**4*(f[x]-f[u])**2/(2*d*d);
 }
 ck(Math.abs(B-W)<1e-10,"bridge pair");algebra++;
 ck(B+1e-10>=H,"affinity form");algebra++;
 ck(B<=dot(f,f)-2*dot(pf,g)+1e-10,"linear predictor");algebra++;
 ck(B<=dot(f,f)-dot(pf,pf)+1e-10,"one endpoint");algebra++;
}
for(const d of [2,3,4,8,16,64,256])for(let n=1;n<=12;n++){
 let p=(1-1/d)**(4*n-1);
 ck(1-p<=(4*n-1)/d+1e-12,"union");walk++;
 if(n===1&&d<=16){let total=0,good=0;
 for(let a=0;a<d;a++)for(let b=0;b<d;b++)for(let c=0;c<d;c++)for(let e=0;e<d;e++){total++;if(a!==b&&b!==c&&c!==e)good++}
 ck(Math.abs(good/total-p)<1e-12,"nonbacktracking");walk++;}
 const eps=1/(d*d*n),r=(1-2*eps)*4*(d-1)/(d*d)+eps;
 ck(r>=0&&r<=1,"PSD bound");scale++;
 ck(1-(1-2*eps)**(2*n)*p<=(4*n-1)/d+4*n*eps+1e-12,"refresh");scale++;
}
console.log(JSON.stringify({status:"PASS",algebra,walk,scale,total:algebra+walk+scale}));
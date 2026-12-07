function ck(ok,msg){if(!ok)throw Error(msg)}

function mod(a,n){return ((a%n)+n)%n}

function mul(a,b,n){return mod(a*b,n)}

function pow(a,b,n){let r=1;for(;b;b=Math.floor(b/2),a=mul(a,a,n))if(b%2)r=mul(r,a,n);return r}

function inv(a,n){for(let x=1;x<n;x++)if(mul(a,x,n)===1)return x;throw Error("nonunit")}

function choose(a,k){if(k<0)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*(BigInt(a)-BigInt(i-1))/BigInt(i);return v}

function bin(a,k,q){return Number((choose(a,k)%BigInt(q)+BigInt(q))%BigInt(q))}

function floorLog(p,j){let t=0;while(j>=p){j=Math.floor(j/p);t++}return t}

function checkJet(p,m,j){
 const q=p**m,r=m+floorLog(p,j),N=p**r;
 for(let k=1;k<=j;k++)ck(bin(N,k,q)===0,"cyclic relation");
 let periodic=0,vandermonde=0;
 for(let a=0;a<N;a++){
  for(let k=0;k<=j;k++){
   ck(bin(a+N,k,q)===bin(a,k,q),"periodicity");periodic++
  }
  for(const b of [0,1,N-1,Math.floor(N/2)])for(let k=0;k<=j;k++){
   let x=0;for(let l=0;l<=k;l++)x=mod(x+bin(a,l,q)*bin(-b,k-l,q),q);
   ck(x===bin(a-b,k,q),"Vandermonde");vandermonde++
  }
 }
 return {p,m,j,depth:r,periodic,vandermonde}
}

function checkGroup(p,m,j){
 const q=p**m,N=p**(m+floorLog(p,j)),d=p-1;
 const teich=Array.from({length:q-1},(_,i)=>i+1).find(t=>t%p&&pow(t,d,q)===1&&Array.from({length:d-1},(_,i)=>i+1).every(k=>pow(t,k,q)!==1));
 ck(teich!==undefined,"teich generator");
 const G=[];for(let a=0;a<d;a++)for(let b=0;b<N;b++)for(let c=0;c<p;c++)G.push([a,b,c]);
 const chi=g=>mul(pow(teich,g[0],q),pow(1+p,g[1],q),q),weight=(g,k)=>mul(bin(g[1],k,q),inv(chi(g),q),q);
 const add=(g,h)=>[mod(g[0]+h[0],d),mod(g[1]+h[1],N),mod(g[2]+h[2],p)],sub=(g,h)=>add(g,h.map(x=>-x));
 let translations=0,factorizations=0,normCoefficients=0;
 for(const g of G)for(const h of [[0,0,0],[1,1,1],[d-1,N-1,p-1],[0,Math.floor(N/2),0]])for(let k=0;k<=j;k++){
   let rhs=0;for(let l=0;l<=k;l++)rhs=mod(rhs+bin(-h[1],k-l,q)*weight(g,l),q);
   ck(weight(sub(g,h),k)===mul(chi(h),rhs,q),"equivariance");translations++;
 }
 for(const g of G)for(let k=0;k<=j;k++){
  const h=[g[0],0,g[2]],s=[0,g[1],0];
  ck(add(h,s).join()===g.join(),"decompose");
  ck(weight(g,k)===mul(weight(s,k),weight(h,0),q),"two-stage moment");factorizations++;
  for(const lift of [[0,0,0],[1,0,1]]){
   const s2=add(s,lift),h2=sub(h,lift);
   ck(weight(g,k)===mul(weight(s2,k),weight(h2,0),q),"lift independence");factorizations++;
  }
  // An extra p-layer on which the two characters are trivial: the
  // coefficient of each lifted conjugate equals the base coefficient.
  for(let extra=0;extra<p;extra++){
   const lift=[g[0],g[1]+extra*N,g[2]];
   ck(weight(lift,k)===weight(g,k),"norm pullback");normCoefficients++;
  }
 }
 return {p,m,j,depth:m+floorLog(p,j),groupSize:G.length,translations,factorizations,normCoefficients}
}

function run(){
 const jets=[[3,1,1],[3,2,1],[5,1,1],[3,1,3],[3,2,4],[5,1,5],[5,2,2]].map(a=>checkJet(...a));
 const groups=[[3,1,1],[3,2,1],[5,1,1],[3,1,3],[5,1,5]].map(a=>checkGroup(...a));
 return {jets,groups,checks:jets.reduce((s,x)=>s+x.periodic+x.vandermonde,0)+groups.reduce((s,x)=>s+x.translations+x.factorizations+x.normCoefficients,0),tests:"PASS"}
}

console.log(JSON.stringify(run(),null,2));

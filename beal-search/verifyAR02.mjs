function auditAR02(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const abs=x=>x<0n?-x:x;
 const mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function inv(a,m){let x=0n,y=1n,b=m;a=mod(a,m);while(a){let q=b/a;[b,a]=[a,b%a];[x,y]=[y,x-q*y]}ck(b===1n,"inverse");return mod(x,m)}
 function matrix(p,q,r){
  let i=inv(q*r,p),j=inv(p*r,q),k=(1n-q*r*i-p*r*j)/(p*q);
  let M=[[p,0n,-r],[0n,q,-r],[i,j,k]];
  let cof=M.map((row,a)=>row.map((_,b)=>{let ix=[0,1,2].filter(v=>v!==a),jx=[0,1,2].filter(v=>v!==b);return ((a+b)%2?-1n:1n)*(M[ix[0]][jx[0]]*M[ix[1]][jx[1]]-M[ix[0]][jx[1]]*M[ix[1]][jx[0]])}));
  let det=M[0].reduce((s,v,b)=>s+v*cof[0][b],0n);ck(det===1n,"unimodular");
  let I=cof[0].map((_,b)=>cof.map(row=>row[b]));
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)ck(M[a].reduce((s,v,j)=>s+v*I[j][b],0n)===(a===b?1n:0n),"inverse matrix");
  ck(I[0][2]===q*r&&I[1][2]===p*r&&I[2][2]===p*q,"weights");
  return {M,I};
 }
 function factor(x){let out={};for(let l=2n;l*l<=x;l++){let h=0n;while(x%l===0n){x/=l;h++}if(h)out[String(l)]=h}if(x>1n)out[String(x)]=1n;return out}
 function val(x,l){let h=0n;while(x%l===0n){x/=l;h++}return h}
 function rat(a,b=1n){let g=gcd(a,b);a/=g;b/=g;return b<0n?[-a,-b]:[a,b]}
 function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
 function pow(a,n){if(n<0n){a=[a[1],a[0]];n=-n}return rat(a[0]**n,a[1]**n)}
 function eq(a,b){return a[0]*b[1]===a[1]*b[0]}
 function mon(v,e){return v.reduce((s,a,i)=>mul(s,pow(a,e[i])),[1n,1n])}
 let matrices=0,lifts=0,localChecks=0,scaleChecks=0,roundTrips=0,defectChecks=0,examples=[];
 const exps=[3n,4n,5n,7n,8n,9n,11n,13n];
 for(let p of exps)for(let q of exps)for(let r of exps){if(gcd(p,q)!==1n||gcd(p,r)!==1n||gcd(q,r)!==1n)continue;let {M,I}=matrix(p,q,r);matrices++;
  if(p<=7n&&q<=7n&&r<=7n)for(let z=2n;z<=24n;z++)for(let x=1n;x<=z/2n;x++){
   let y=z-x;if(gcd(x,y)!==1n)continue;
   let fs=[factor(x),factor(y),factor(z)],keys=[...new Set(fs.flatMap(f=>Object.keys(f)))],n=p*q*r,ps=[p,q,r];
   let D=1n,a=1n,b=1n,c=1n;
   for(let l of keys){
    let h=fs.map(f=>f[l]||0n);
    let j=h.findIndex(v=>v>0n);ck(j>=0&&h.filter(v=>v>0n).length===1,"primitive support");
    let e=mod(-h[j]*inv(n/ps[j],ps[j]),ps[j])*(n/ps[j]);
    ck(e>=0n&&e<n,"least residue");
    for(let i=0;i<3;i++){ck((e+h[i])%ps[i]===0n,"CRT");localChecks++}
    if(e>0n)ck(e>=n/ps[j],"positive defect quantum");defectChecks++;
    let L=BigInt(l);D*=L**e;a*=L**((e+h[0])/p);b*=L**((e+h[1])/q);c*=L**((e+h[2])/r);
   }
   ck(a**p===D*x&&b**q===D*y&&c**r===D*z,"lift");
   ck(gcd(gcd(a**p,b**q),c**r)===D,"term gcd");
   ck((gcd(gcd(a,b),c)===1n)===(D===1n),"primitive equivalence");
   for(let m of [1n,2n,3n]){
    let A=a*m**(q*r),B=b*m**(p*r),C=c*m**(p*q),scale=D*m**n;
    ck(A**p===scale*x&&B**q===scale*y&&C**r===scale*z,"scaled family");scaleChecks++;
   }
   if(z<=8n){
    let v=[[a,1n],[b,1n],[c,1n]],u=M.map(row=>mon(v,row));
    ck(eq(u[0],rat(x,z))&&eq(u[1],rat(y,z)),"ratios");
    ck(I.every((row,i)=>eq(mon(u,row),v[i])),"monomial round trip");roundTrips++;
   }
   if(p===3n&&q===5n&&r===7n&&z<=5n)examples.push({p:String(p),q:String(q),r:String(r),X:String(x),Y:String(y),Z:String(z),D:String(D),bases:[String(a),String(b),String(c)]});
   lifts++;
  }
 }
 return {status:"PASS",matrices,lifts,localChecks,scaleChecks,roundTrips,defectChecks,examples,scope:"exact unimodular and CRT lift identities; not a descent or exclusion of Beal solutions"};
}
console.log(JSON.stringify(auditAR02(),null,2));

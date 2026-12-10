// QM-40: compact-positive comparison tested on explicit finite matrices.
let spectral=0, powers=0, flat=0, obstruction=0;
const ck=x=>{if(!x)throw Error("QM40 assertion")};
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,k)=>s+v*B[k][j],0)));
const norm=A=>Math.max(...A.map((r,i)=>Math.abs(r[i])+Math.abs(r[1-i])));
const sub=(A,B)=>A.map((r,i)=>r.map((v,j)=>v-B[i][j]));
const pow=(A,n)=>{let R=[[1,0],[0,1]];for(let i=0;i<n;i++)R=mul(R,A);return R};
const eig=A=>{let t=A[0][0]+A[1][1],q=Math.hypot(A[0][0]-A[1][1],2*A[0][1]);return [(t+q)/2,(t-q)/2]};
for(let i=0;i<=100;i++)for(let r of [0,.001,.02,.2,.6,.999,1]){
 const th=i*Math.PI/200,c=Math.cos(th),s=Math.sin(th),P=[[c*c+r*s*s,(1-r)*c*s],[(1-r)*c*s,s*s+r*c*c]],G=[[1,0],[0,0]],B=mul(mul(G,P),G),d=P[1][1];
 const l=eig(P),m=eig(B);
 for(let j=0;j<2;j++){ck(l[j]>=m[j]-1e-12&&l[j]<=m[j]+d+1e-12);spectral++}
 for(let n of [1,2,3,7,32,100]){let err=norm(sub(mul(mul(G,pow(P,n)),G),pow(B,n)));ck(err<=(n-1)*d+1e-10);powers++}
}
for(let i=0;i<=100;i++)for(let r of [.001,.2,.7,.999,1])for(let w of [.0001,.01,.3,.9]){
 const th=i*Math.PI/200,c=Math.cos(th),s=Math.sin(th);
 const b=c*c+w*s*s,d=s*s+w*c*c;
 const l=[1,r,w].sort((a,b)=>b-a),m=[b,r,0].sort((a,b)=>b-a);
 for(let j=0;j<3;j++){ck(l[j]-m[j]>=-1e-12&&l[j]-m[j]<=d+1e-12);spectral++}
 const gg=1-m[1]/m[0],g=1-l[1];ck(Math.abs(gg-g)<=d+1e-12);spectral++;
 for(let a of [.001,.02,.1,1])for(let j of [0,1]){
  const E=-Math.log(l[j])/a,Eg=-Math.log(m[j]/m[0])/a;
  if(d<1&&d/l[j]<1){ck(Eg-E>=Math.log1p(-d)/a-1e-9&&Eg-E<=-Math.log1p(-d/l[j])/a+1e-9);spectral++}
 }
}
const qmul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const qpow=(q,n)=>{let p=[1,0,0,0];for(let j=0;j<n;j++)p=qmul(p,q);return p};
for(let N of [4,8,16,32,64])for(let j=0;j<=32;j++){
 const theta=j*Math.PI/32,angles=[theta,theta/2,-theta/3],U=angles.map(t=>[Math.cos(t/N),Math.sin(t/N),0,0]);
 for(let i=0;i<3;i++){ck(Math.abs(qpow(U[i],N)[0]-Math.cos(angles[i]))<1e-12);flat++;
 for(let k=0;k<3;k++)if(i!==k){const p=qmul(qmul(qmul(U[i],U[k]),inv(U[i])),inv(U[k]));ck(Math.abs(p[0]-1)<1e-12);flat++;
 const s1=qmul(qmul(U[k],U[i]),inv(U[k])),s2=qmul(qmul(inv(U[k]),U[i]),U[k]);ck(Math.abs(Math.hypot(...s1.map((v,j)=>v+s2[j]))-2)<1e-12);flat++;}}
}
for(let a of [.1,.01,.001,.0001]){const r=Math.exp(-a*a);ck(Math.abs(-Math.log(r)/a-a)<1e-11);obstruction++}
console.log(JSON.stringify({status:"PASS",spectral,powers,flat,obstruction,total:spectral+powers+flat+obstruction}));
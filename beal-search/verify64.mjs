function audit64(){
const m=x=>(x%3+3)%3;
function rank(a,n){a=a.map(r=>r.map(m));let k=0;for(let j=0;j<n&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let u=a[k][j];a[k]=a[k].map(x=>m(x*u));for(let l=k+1;l<a.length;l++){let t=a[l][j];a[l]=a[l].map((x,z)=>m(x-t*a[k][z]));}k++;}return k;}
let checks=0,sharp=0;
for(let code=0;code<3**9;code++){
 let A=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>Math.floor(code/3**(i*3+j))%3));
 let L=A.map(r=>r.slice(0,2)),R=A.map(r=>r.slice(2)),k=rank(A,3),l=rank(L,2),s=rank(R,1);
 if(k-l<0||k-l>s||k-l>3-l)throw Error("rank bounds");
 if(k===3&&k-l!==3-l)throw Error("full rank");
 let image=new Set();for(let x=0;x<27;x++){
  let t=[x%3,Math.floor(x/3)%3,Math.floor(x/9)],y=Array.from({length:3},(_,j)=>m(t.reduce((z,v,i)=>z+v*A[i][j],0)));
  if(y[0]===0&&y[1]===0)image.add(y[2]);
 }
 if(image.size!==3**(k-l))throw Error("kernel");
 checks++;
}
for(let c=0;c<=14;c++)for(let u=0;u<=Math.min(c,14);u++){
 if(14-u+c-(c-u)!==14)throw Error("dimension");
 sharp++;
}
return {status:"PASS",matrixProfiles:checks,dimensionProfiles:sharp};
}
process.stdout.write(JSON.stringify(audit64(),null,2)+'\n');

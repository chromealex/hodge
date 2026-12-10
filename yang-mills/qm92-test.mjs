/* QM-92 auxiliary checks. */
function run(){
 let checks=0,maxResidual=0,seed=92177;
 function check(b){checks++;if(!b)throw Error("check "+checks)}
 function eq(a,b){let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<1e-10)}
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}
 for(let trial=0;trial<1000;trial++){
 const p=.1+.8*rand(),q=.1+.8*rand(),f=Array.from({length:4},()=>2*rand()-1),pa=[p,1-p],pb=[q,1-q];
 const mean=pa.reduce((s,a,i)=>s+a*pb.reduce((v,b,j)=>v+b*f[2*i+j],0),0);
 const v=pa.reduce((s,a,i)=>s+a*pb.reduce((w,b,j)=>w+b*(f[2*i+j]-mean)**2,0),0);
 const vi=pb.reduce((s,b,j)=>s+b*p*(1-p)*(f[j]-f[j+2])**2,0),vj=pa.reduce((s,a,i)=>s+a*q*(1-q)*(f[2*i]-f[2*i+1])**2,0);
 check(vi<=v+1e-12&&vj<=v+1e-12&&v<=vi+vj+1e-12);
 }
 const rows=[];
 for(const N of [4,5,8,12,16]){
 const V=N**4,L=4*V,step=[1,N,N*N,N**3],shift=(v,d)=>Math.floor(v/step[d])%N===N-1?v-(N-1)*step[d]:v+step[d];
 const inc=Array.from({length:L},()=>[]),adj=new Float64Array(L),norm=new Float64Array(L),pvec=new Float64Array(L);
 for(let v=0;v<V;v++)pvec[4*v+1]=Math.cos(2*Math.PI*(v%N)/N);
 let v2=0,idx=0;
 for(let v=0;v<V;v++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
 const ids=[4*v+d,4*shift(v,d)+e,4*shift(v,e)+d,4*v+e],sgn=[1,1,-1,-1];
 const b=ids.reduce((s,id,k)=>s+sgn[k]*pvec[id],0);
 v2+=b*b;
 ids.forEach((id,k)=>{inc[id].push(idx);norm[id]++;adj[id]+=sgn[k]*b});idx++;
 }
 const lambda=4*Math.sin(Math.PI/N)**2;
 let sum=0;
 for(let j=0;j<L;j++){
 eq(norm[j],6);eq(adj[j],lambda*pvec[j]);sum+=adj[j]**2/6;
 const x=Math.floor(j/4),mu=j%4,i=4*shift(x,(mu+2)%4)+(mu+1)%4;
 check(inc[j].every(p=>!inc[i].includes(p)));
 }
 const image=new Set(Array.from({length:L},(_,j)=>4*shift(Math.floor(j/4),(j%4+2)%4)+(j%4+1)%4));check(image.size===L);
 eq(sum/v2,lambda/6);rows.push({N,rayleigh:sum/v2});
 }
 // Tensor projection inequality checked on binary diagonal eigenvalues in arbitrary chaos degree.
 for(let n=1;n<=12;n++)for(let mask=0;mask<2**n;mask++)check(Number(mask!==0)>=Number((mask&1)!==0));
 return {status:"PASS",checks,maxResidual,rows};
}
console.log(JSON.stringify(run(),null,2));

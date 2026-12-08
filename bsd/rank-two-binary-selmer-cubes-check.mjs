// Exact Monsky cube and Tunnell counterexample; finite group-ring regression.
function verify(){
 const mod=(a,p)=>(a%p+p)%p;
 function jac(a,p){a=mod(a,p);let s=1;while(a){while(a%2===0){a/=2;if(p%8===3||p%8===5)s=-s;}[a,p]=[p,a];if(a%4===3&&p%4===3)s=-s;a%=p;}return p===1?s:0;}
 function prime(p){if(p<2)return false;for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true;}
 const old=[3,5,7],fresh=[];for(let p=5;fresh.length<12;p+=8)if(!old.includes(p)&&prime(p)&&[...old,...fresh].every(q=>jac(p,q)===1&&jac(q,p)===1))fresh.push(p);
 function mons(ps){let n=ps.length,R=ps.map((p,i)=>ps.map((q,j)=>i===j?0:+(jac(q,p)===-1)));for(let i=0;i<n;i++)R[i][i]=R[i].reduce((a,b)=>a^b,0);let M=Array.from({length:2*n},()=>Array(2*n).fill(0));for(let i=0;i<n;i++){let u=+(jac(2,ps[i])===-1);M[i][i]=u;M[n+i][n+i]=+(jac(-1,ps[i])===-1);for(let j=0;j<n;j++)M[i][n+j]=M[n+j][i]=R[i][j]^(i===j?u:0);}return M;}
 function kernelDim(M){M=M.map(r=>r.slice());let r=0;for(let j=0;j<M.length;j++){let i=r;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];for(let k=r+1;k<M.length;k++)if(M[k][j])for(let t=j;t<M.length;t++)M[k][t]^=M[r][t];r++;}return M.length-r;}
 const base=mons(old);if(kernelDim(base)!==2)throw Error("base");
 let vertices=0,blockChecks=0;for(let mask=0;mask<64;mask++){let ps=old.concat(fresh.filter((_,i)=>mask>>(i>>1)&1)),M=mons(ps),n=ps.length;
 if(kernelDim(M)!==2)throw Error("dimension");
 let perm=[0,1,2,n,n+1,n+2];for(let j=3;j<n;j++)perm.push(j,n+j);
 for(let i=0;i<2*n;i++)for(let j=0;j<2*n;j++){let want=i<6&&j<6?base[i][j]:i>=6&&j>=6&&((i-6)>>1)===((j-6)>>1)?+(i%2===0||j%2===0):0;if(M[perm[i]][perm[j]]!==want)throw Error("block");blockChecks++;}
 vertices++;}
 let D=210*fresh[0]*fresh[1],n=D/2,counts=[0,0],sq=new Uint8Array(n+1);for(let y=0;y*y<=n;y++)sq[y*y]=y===0?1:2;
 for(let z=0;8*z*z<=n;z++){let k=n-8*z*z;for(let x=0;4*x*x<=k;x++)counts[z%2]+=(z?2:1)*(x?2:1)*sq[k-4*x*x];}
 if(D!==9636690||counts.join()!=="2144,2272"||vertices!==64||blockChecks!==22272)throw Error("certificate");
 return {status:"PASS",fresh,vertices,blockChecks,firstD:D,tunnellCounts:counts};
}
function verifyInterpolation(){
 const b=7,N=1<<b,mask=3;
 const parity=x=>{let s=0;while(x){s^=1;x&=x-1;}return s;};
 let state=123456789;const rnd=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state>>>24;};
 let checks=0,min=N,max=0;
 for(let trial=0;trial<128;trial++){
  let a=Array.from({length:N},()=>rnd()-128),c=Array.from({length:N},()=>rnd()-128);
  const evals=(v,x)=>v.reduce((s,t,j)=>s+(parity(x&j)?-t:t),0);
  let u=evals(a,0),v=evals(c,0),hits=0;
  for(let x=0;x<N;x++)if(((evals(a,x)-u)&mask)===0&&((evals(c,x)-v)&mask)===0)hits++;
  if(hits<2||hits%2)throw Error("common zero");
  min=Math.min(min,hits);max=Math.max(max,hits);checks++;
 }
 return {checks,min,max};
}
console.log(JSON.stringify({cube:verify(),interpolation:verifyInterpolation()},null,2));

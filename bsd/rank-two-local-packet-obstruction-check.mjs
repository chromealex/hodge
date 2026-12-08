// Exact one-packet rank and mixed-packet obstruction checks.
function verify(){
 const mod=(a,p)=>(a%p+p)%p;
 function jac(a,p){a=mod(a,p);let s=1;while(a){while(a%2===0){a/=2;if(p%8===3||p%8===5)s=-s;}[a,p]=[p,a];if(a%4===3&&p%4===3)s=-s;a%=p;}return p===1?s:0;}
 const bit=(a,p)=>{let j=jac(a,p);if(!j)throw Error("zero symbol");return +(j===-1);};
 function prime(n){if(n<2||!Number.isSafeInteger(n))return false;if(n%2===0)return n===2;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true;}
 function reduce(A){A=A.map(r=>r.slice());let r=0,cols=[];for(let j=0;j<A[0].length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];for(let k=0;k<A.length;k++)if(k!==r&&A[k][j])for(let t=j;t<A[0].length;t++)A[k][t]^=A[r][t];cols.push(j);r++;}return {rank:r,cols,A};}
 function nullity(M){return M.length-reduce(M).rank;}
 function zero(M,v){return M.every(row=>row.reduce((s,x,i)=>s^(x&v[i]),0)===0);}
 function finalize(J,p){let w=p.map(x=>bit(-1,x));for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if((J[i][j]^J[j][i])!==(w[i]&w[j]))throw Error("reciprocity");for(let i=0;i<p.length;i++)J[i][i]=J[i].reduce((x,y)=>x^y,0);return J;}
 function mons(J,p){let n=p.length,u=p.map(x=>bit(2,x)),w=p.map(x=>bit(-1,x)),M=Array.from({length:2*n},()=>Array(2*n).fill(0));for(let i=0;i<n;i++){M[i][i]=u[i];M[n+i][n+i]=w[i];for(let j=0;j<n;j++)M[i][n+j]=M[n+j][i]=J[i][j]^(i===j?u[i]:0);}return M;}
 const co=[[1,0],[0,1],[210,-1],[210,1],[630,-1],[630,1]],a=11,n=71,m=210*a,p=[3,5,7,...co.map(([A,B])=>mod(A*a+B*n,840)),mod(3*m*m+n*n,840)];
 let d=p.slice(3).reduce((x,y)=>x*y%840,1);if(d!==361||d%8!==1||[3,5,7].some(l=>jac(d,l)!==1))throw Error("local residue");
 const w=p.map(x=>bit(-1,x)),base=Array.from({length:10},()=>Array(10).fill(0));
 for(let i=0;i<10;i++)for(let j=0;j<10;j++){if(i===j)continue;if(i<3||j<3)base[i][j]=bit(p[j],p[i]);else if(j===9)base[i][j]=bit([1,3,4,4,12,12][i-3],p[i]);else if(i===9)base[i][j]=base[j][i]^(w[i]&w[j]);else {let [A,B]=co[i-3],[C,D]=co[j-3];base[i][j]=bit(B===0?D:(C*B-D*A)*B,p[i]);}}
 const mats=[],kernels=["00011010111100","00100110101001"].map(s=>s.split("").map(Number));
 let z=kernels[0].map((x,i)=>x^kernels[1][i]),ix=[3,4,5,6,7,8,9,13,14,15,16,17,18,19],core=[0,1,2,10,11,12];
 for(let e=0;e<2;e++){let b=[e];for(let i=1;i<6;i++)b[i]=e^base[3][i+3]^base[i+3][3]^(w[3]&w[i+3]);let J=base.map(row=>row.slice());for(let i=3;i<9;i++)for(let j=3;j<9;j++)if(i!==j)J[i][j]^=b[i-3];finalize(J,p);let M=mons(J,p),B=ix.map(i=>ix.map(j=>M[i][j])),C=core.map(i=>ix.map(j=>M[i][j]));
 if(nullity(M)!==2||nullity(B)!==2||kernels.some(v=>!zero(B,v)||!zero(C,v)))throw Error("packet radical");
 for(let v of kernels)for(let k of [0,7])if(w.slice(3).reduce((s,x,i)=>s^(x&v[k+i]),0)!==1)throw Error("pairing bits");
 for(let k of [0,7])if(w.slice(3).reduce((s,x,i)=>s^(x&z[k+i]),0)!==0)throw Error("common radical");
 mats.push(J);}
 const aa=16811,nn=91631,mm=210*aa,pp=[3,5,7,aa,nn,mm-nn,mm+nn,3*mm-nn,3*mm+nn,3*mm*mm+nn*nn];
 if(!pp.every(prime)||new Set(pp).size!==10||aa%840!==11||nn%840!==71||mm<=nn)throw Error("actual primes");
 let J=finalize(pp.map((q,i)=>pp.map((v,j)=>i===j?0:bit(v,q))),pp),e=bit(nn,aa);
 if(JSON.stringify(J)!==JSON.stringify(mats[e])||nullity(mons(J,pp))!==2)throw Error("actual");
 let D=pp.reduce((s,p)=>s*BigInt(p),2n),dd=D/210n;
 if(D!==16899288422947071858330846873039740304870426396349410n||dd%840n!==361n)throw Error("actual D");
 const M0=BigInt(mm),N0=BigInt(nn),Q=3n*M0*M0+N0*N0,B0=(M0+N0)*(3n*M0-N0);
 for(let [x,u,y,v] of [[D*Q,4n*M0*N0,D*D,8n*M0*M0*N0*N0],[-D*Q,B0,2n*D*D,B0*B0]])if(y*y*u**3n!==v*v*(x**3n-D*D*x*u*u))throw Error("point");
 let small=[];
 for(let l of [11,13,17,19,23,29,31,37,41,43,47]){let plus=0,witness=null;for(let t=0;t<l;t++){let v=BigInt(t),f=v*(v*v-1n)*(9n*v*v-1n)*(3n*v*v+1n);if(jac(Number(f%BigInt(l)),l)*jac(210,l)===1){plus++;witness??=t;}}if(!plus)throw Error("local obstruction");small.push({p:l,plus,witness});}
 if(53-7<=6*Math.sqrt(53)||1000000<=441*Math.sqrt(1000000)+448)throw Error("Weil thresholds");
 function mixed(es){let b=es.length,n=3+7*b,ps=p.slice(0,3).concat(es.flatMap(()=>p.slice(3))),J=Array.from({length:n},()=>Array(n).fill(0)),w=ps.map(q=>bit(-1,q));for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)J[i][j]=mats[0][i][j];for(let k=0;k<b;k++){let idx=[0,1,2,...Array.from({length:7},(_,i)=>3+7*k+i)];for(let i=0;i<10;i++)for(let j=0;j<10;j++)if(i!==j&&(i>=3||j>=3))J[idx[i]][idx[j]]=mats[es[k]][i][j];}for(let i=3;i<n;i++)for(let j=3;j<i;j++)if(Math.floor((i-3)/7)!==Math.floor((j-3)/7))J[i][j]=w[i]*w[j];finalize(J,ps);let M=mons(J,ps);for(let k=0;k<b;k++){let v=Array(2*n).fill(0);for(let j=0;j<7;j++){v[3+7*k+j]=z[j];v[n+3+7*k+j]=z[7+j];}if(!zero(M,v))throw Error("mixed radical");}let s=nullity(M);if(s<b||b===2&&s!==4)throw Error("mixed rank");return s;}
 let hist=[],checks=0;for(let b=1;b<=6;b++){let h={};for(let k=0;k<2**b;k++){let s=mixed(Array.from({length:b},(_,i)=>(k>>i)&1));h[s]=(h[s]||0)+1;checks++;}hist.push({b,h});}
 return {status:"PASS",residues:p,dResidue:d,matrices:mats.map(J=>J.map(r=>r.join(""))),commonRadical:z.join(""),actual:{a:aa,n:nn,m:mm,primes:pp,D:String(D),d:String(dd),epsilon:e,monskyNullity:2},small,checks,hist};
}
console.log(JSON.stringify(verify(),null,2));

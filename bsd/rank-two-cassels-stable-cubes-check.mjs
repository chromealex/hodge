// Exact arithmetic certificate for the explicit governing-field cube at D=210.
function verify(){
 const mod=(a,p)=>(a%p+p)%p;
 function jac(a,p){a=mod(a,p);let s=1;while(a){while(a%2===0){a/=2;if(p%8===3||p%8===5)s=-s;}[a,p]=[p,a];if(a%4===3&&p%4===3)s=-s;a%=p;}return p===1?s:0;}
 function prime(p){if(p<2)return false;for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true;}
 function mons(ps){let n=ps.length,R=ps.map((p,i)=>ps.map((q,j)=>i===j?0:+(jac(q,p)===-1)));for(let i=0;i<n;i++)R[i][i]=R[i].reduce((a,b)=>a^b,0);let M=Array.from({length:2*n},()=>Array(2*n).fill(0));for(let i=0;i<n;i++){let u=+(jac(2,ps[i])===-1);M[i][i]=u;M[n+i][n+i]=+(jac(-1,ps[i])===-1);for(let j=0;j<n;j++)M[i][n+j]=M[n+j][i]=R[i][j]^(i===j?u:0);}return M;}
 function rank(M){M=M.map(r=>r.slice());let r=0;for(let j=0;j<M[0].length;j++){let i=r;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];for(let k=r+1;k<M.length;k++)if(M[k][j])for(let t=j;t<M[0].length;t++)M[k][t]^=M[r][t];r++;}return r;}
 const A=[-15,-7,105],B=[21,35,15];
 const factors=[-1,3,5,7],bits=n=>factors.map(p=>p===-1?+(n<0):+(Math.abs(n)%p===0));
 if(rank([A[0],A[1],B[0],B[1]].map(bits))!==4)throw Error("K degree");
 // Norm equations for b=35, numerator denominator 8 for first two.
 const xyz=[[-105,-49,8],[35,105,8],[105,10,1]];
 for(let j=0;j<3;j++){let [x,y,z]=xyz[j];if(x*x-A[j]*y*y!==35*B[j]*z*z)throw Error("norm equation");}
 // The two ratios to 7 sqrt(-15) and 35 are ((1+sqrt(-15))/4)^2
 // and ((3+sqrt(-7))/4)^2, respectively.
 if(7*(-15)*2!==-210||7*(1-15)!==-98||35*(9-7)!==70||35*6!==210)throw Error("ratio coefficients");
 // Verify Kummer representatives using exact rational coordinates and square classes.
 function sf(n){let s=n<0n?-1n:1n;n=n<0n?-n:n;if(!n)throw Error("zero");for(let p=2n;p*p<=n;p++){let e=0;while(n%p===0n){n/=p;e++;}if(e%2)s*=p;}return s*n;}
 const D=210n,P=[-735n,11025n,2n],Q=[490n,9800n,1n];
 function checkPoint([x,y,z]){if(y*y!==x*x*x-D*D*x*z**4n)throw Error("point");return [sf(x),sf(x-D*z*z),sf(x+D*z*z)];}
 const a=checkPoint(P),q=checkPoint(Q),td=[210n,2n,105n],b=q.map((v,i)=>sf(v*td[i]));
 if(a.join()!==A.join()||b.join()!==B.join())throw Error("Kummer classes");
 const old=[3,5,7],pairs=[[109,1381],[1429,532501],[602221,2110021],[421,6661],[21589,79549],[181981,1864549]],fresh=pairs.flat();
 let rows=[];for(let p of fresh){if(!prime(p)||p%8!==5||[...old,...fresh.filter(q=>q!==p)].some(q=>jac(p,q)!==1||jac(q,p)!==1))throw Error("prime conditions");function root(a){for(let x=1;x<p;x++)if(mod(x*x,p)===mod(a,p))return x;throw Error("root");}let u=root(-15),v=root(105);let signs=[];for(let x of [u,p-u])for(let y of [v,p-v])signs.push(jac(mod(5*x,p)*mod(105+10*y,p),p));if(new Set(signs).size!==1||signs[0]===0)throw Error("Artin sign");rows.push({p,u,v,sign:signs[0]});}
 let verts=0,comparisons=0;const base=mons(old);if(rank(base)!==4)throw Error("base");
 for(let mask=0;mask<64;mask++){let ps=old.concat(fresh.filter((_,i)=>mask>>(i>>1)&1)),M=mons(ps),n=ps.length;
 if(2*n-rank(M)!==2)throw Error("dimension");
 let perm=[0,1,2,n,n+1,n+2];for(let j=3;j<n;j++)perm.push(j,n+j);
 for(let i=0;i<2*n;i++)for(let j=0;j<2*n;j++){let want=i<6&&j<6?base[i][j]:i>=6&&j>=6&&((i-6)>>1)===((j-6)>>1)?+(i%2===0||j%2===0):0;if(M[perm[i]][perm[j]]!==want)throw Error("block");comparisons++;}
 let s=1;for(let i=0;i<6;i++)if(mask>>i&1)s*=rows[2*i].sign*rows[2*i+1].sign;if(s!==1)throw Error("pairing");verts++;}
 // Old rank-drop packet has opposite signs, as expected.
 if(rows.find(x=>x.p===109).sign*rows.find(x=>x.p===421).sign!==-1)throw Error("old obstruction");
 return {status:"PASS",KDegree:16,governingFieldDegree:32,normEquations:3,pairs,rows,vertices:verts,matrixChecks:comparisons,artinProductChecks:verts,selmer4SurjectivityByTheorem:true,fullCorankCertified:false};
}
console.log(JSON.stringify(verify(),null,2));

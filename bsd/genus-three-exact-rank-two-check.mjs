// Exact symbolic and concrete Monsky checks; see theory-constructive-genus-three-exact-rank-two.md.
const mod=(a,m)=>((a%m)+m)%m;
function jac(a,b){a=mod(a,b);let s=1;while(a){while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s;}[a,b]=[b,a];if(a%4===3&&b%4===3)s=-s;a%=b;}return b===1?s:0;}
function bit(x,p){const j=jac(x,p);if(!j)throw Error("zero symbol");return j===1?0:1;}
function reduce(J,p){let u=p.map(x=>bit(2,x)),w=p.map(x=>bit(-1,x));let M=Array.from({length:20},()=>Array(20).fill(0));for(let i=0;i<10;i++){M[i][i]=u[i];M[i+10][i+10]=w[i];for(let j=0;j<10;j++){let v=J[i][j]^(i===j?u[i]:0);M[i][j+10]=v;M[j+10][i]=v;}}
let r=0;for(let j=0;j<20;j++){let i=r;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];for(let k=0;k<M.length;k++)if(k!==r&&M[k][j])for(let t=j;t<20;t++)M[k][t]^=M[r][t];r++;}return {rank:r,rref:M.map(x=>x.join(""))};}
function finalize(J,p){let w=p.map(x=>bit(-1,x));for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if((J[i][j]^J[j][i])!==(w[i]&w[j]))throw Error("reciprocity");for(let i=0;i<10;i++)J[i][i]=J[i].reduce((x,y)=>x^y,0);return J;}
const co=[[1,0],[0,1],[210,-1],[210,1],[630,-1],[630,1]],a=47,n=11,m=210*a,p=[3,5,7,...co.map(([A,B])=>mod(A*a+B*n,840)),mod(3*m*m+n*n,840)],w=p.map(x=>bit(-1,x));
const base=Array.from({length:10},()=>Array(10).fill(0));for(let i=0;i<10;i++)for(let j=0;j<10;j++){if(i===j)continue;if(i<3||j<3)base[i][j]=bit(p[j],p[i]);else if(j===9)base[i][j]=bit([1,3,4,4,12,12][i-3],p[i]);else if(i===9)base[i][j]=base[j][i]^(w[i]&w[j]);else {let [A,B]=co[i-3],[C,D]=co[j-3];base[i][j]=bit(B===0?D:(C*B-D*A)*B,p[i]);}}
const cases=[];for(let e=0;e<2;e++){let b=[e];for(let i=1;i<6;i++)b[i]=e^base[3][i+3]^base[i+3][3]^(w[3]&w[i+3]);if(b.join("")!==[e,1^e,e,e,e,e].join(""))throw Error("row bits");let J=base.map(row=>row.slice());for(let i=3;i<9;i++)for(let j=3;j<9;j++)if(i!==j)J[i][j]^=b[i-3];finalize(J,p);let rr=reduce(J,p);if(rr.rank!==18)throw Error("symbolic rank");cases.push({epsilon:e,J:J.map(x=>x.join("")),...rr});}
if(JSON.stringify(cases[0].rref)!==JSON.stringify(cases[1].rref))throw Error("different RREF");
function prime(n){if(n<2||!Number.isSafeInteger(n))return false;if(n%2===0)return n===2;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true;}
const aa=8447,nn=169691,mm=210*aa,pp=[3,5,7,aa,nn,mm-nn,mm+nn,3*mm-nn,3*mm+nn,3*mm*mm+nn*nn];if(!pp.every(prime)||new Set(pp).size!==10||aa%840!==47||nn%840!==11||mm<=nn)throw Error("concrete primes");const J=finalize(pp.map((q,i)=>pp.map((v,j)=>i===j?0:bit(v,q))),pp),actual=reduce(J,pp),e=bit(nn,aa);
if(actual.rank!==18||JSON.stringify(J.map(x=>x.join("")))!==JSON.stringify(cases[e].J))throw Error("concrete certificate");
const D=pp.reduce((s,p)=>s*BigInt(p),2n);if(D!==251398945898609190730856497212413935039366774001970n)throw Error("D");
console.log(JSON.stringify({status:"PASS",residues:p,symbolicCases:cases.map(({epsilon,rank,J})=>({epsilon,rank,J})),rref:cases[0].rref,concrete:{a:aa,n:nn,m:mm,primes:pp,epsilon:e,rank:actual.rank,D:String(D)}},null,2));

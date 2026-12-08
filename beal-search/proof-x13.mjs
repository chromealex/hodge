function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function primitive(a){let g=0n;for(const x of a)g=gcd(g,x);if(!g)return a;if(a.find(x=>x!==0n)<0n)g=-g;return a.map(x=>x/g)}

function echelon(input,n){const a=input.map(r=>primitive(r.slice()));let k=0;const piv=[];for(let j=0;j<n&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[k],a[i]]=[a[i],a[k]];for(let t=0;t<a.length;t++)if(t!==k&&a[t][j]){const g=gcd(a[k][j],a[t][j]),u=a[k][j]/g,v=a[t][j]/g;a[t]=primitive(a[t].map((x,z)=>u*x-v*a[k][z]));}piv.push(j);k++;}return {rows:a.slice(0,k),piv}}

function kernel(a,n){const {rows,piv}=echelon(a,n);const out=[];for(let j=0;j<n;j++)if(!piv.includes(j)){let d=1n;for(let i=0;i<piv.length;i++){const x=rows[i][piv[i]];d=d/gcd(d,x)*x;}const v=Array(n).fill(0n);v[j]=d;for(let i=0;i<piv.length;i++)v[piv[i]]=-rows[i][j]*d/rows[i][piv[i]];out.push(primitive(v));}return out}

function trim(a){while(a.length&&a.at(-1)===0n)a.pop();return a}

function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)))}

function scale(a,b){return trim(a.map(x=>x*b))}

function mul(a,b){if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c)}

function power(a,e){let b=[1n];while(e--)b=mul(b,a);return b}

function rem(a,f){a=a.slice();while(a.length>=f.length){const v=a.at(-1),s=a.length-f.length;for(let i=0;i<f.length;i++)a[s+i]-=v*f[i];trim(a)}return a}

function poly(...a){return a.map(BigInt)}

function monos(d,n=7){const out=[];function go(a,k,min){if(!k){out.push(a);return}for(let i=min;i<n;i++)go([...a,i],k-1,i)}go([],d,0);return out}

function check(v,m){if(!v)throw Error(m)}

function model(A,B,j){
 const a=BigInt(A),b=BigInt(B),P=poly(13,5,1),Q=poly(13,6,1),R=poly(1,19,20,7,1),S=poly(-1,38,122,108,46,10,1),t=poly(0,1);
 const H=mul(P,Q),c4=mul(H,R),c6=mul(mul(H,Q),S);
 const f=add(mul(P,power(R,3)),scale(t,-BigInt(j)));
 check(add(add(power(c4,3),scale(power(c6,2),-1n)),scale(mul(mul(power(P,2),power(Q,3)),t),-1728n)).length===0,"invariant identity");
 check(1728n*4n*a**3n===BigInt(j)*(4n*a**3n+27n*b**2n),"target j");
 const G=scale(mul(R,S),2n*a);
 const F=[G,scale(mul(poly(1,1),G),-1n),scale(mul(mul(P,power(R,2)),poly(2,1)),3n*b),scale(mul(mul(P,power(R,2)),poly(1,1)),-9n*b)];
 F.push(scale(mul(add(scale(poly(2,10,5,1),-4n*a),scale(mul(poly(3,1),R),-a)),S),2n*a));
 F.push(scale(mul(add(scale(poly(7,14,6,1),-6n*a),scale(mul(poly(4,1),R),-a)),S),2n*a));
 F.push(add(scale(mul(poly(1,1),R),-432n*a*b),scale(F[3],-2n*a)));
 // Verify the relations for s after eliminating denominators s=N/D.
 const N=scale(c4,b),D=scale(c6,2n*a);
 check(rem(add(scale(mul(power(N,2),c4),27n),scale(power(D,2),a)),f).length===0,"s²");
 check(rem(add(scale(mul(power(N,3),c6),54n),scale(power(D,3),b)),f).length===0,"s³");
 const m2=monos(2),m3=monos(3),idx=new Map(m3.map((m,i)=>[m.join(","),i]));
 const evals=m2.map(([i,k])=>rem(mul(F[i],F[k]),f));
 const evalMatrix=Array.from({length:14},(_,r)=>evals.map(c=>c[r]||0n));
 const Uperp=echelon(evalMatrix.map(r=>r.map((v,k)=>v*(m2[k][0]===m2[k][1]?1n:2n))),28).rows;
 check(Uperp.length===14,"Uperp dimension");
 const M=Array.from({length:84},()=>Array(98).fill(0n));
 for(let i=0;i<7;i++)for(let k=0;k<14;k++)for(let z=0;z<28;z++)M[idx.get([...m2[z],i].sort((a,b)=>a-b).join(","))][i*14+k]+=Uperp[k][z];
 const syz=kernel(M,98),support=[];
 for(const s of syz)for(let i=0;i<7;i++)support.push(Array.from({length:28},(_,z)=>Uperp.reduce((v,r,k)=>v+s[i*14+k]*r[z],0n)));
 const V=echelon(support,28).rows;
 check(V.length===13,"V dimension");
 const ann=kernel(V,28),i2=new Map(m2.map((m,i)=>[m.join(","),i]));
 const conditions=[];
 for(let i=0;i<7;i++)for(const r of ann)conditions.push(m3.map(m=>{const c=m.filter(z=>z===i).length;if(!c)return 0n;const q=m.slice();q.splice(q.indexOf(i),1);return BigInt(c)*r[i2.get(q.join(","))]}));
 const W=kernel(conditions,84);
 check(W.length===7,"W dimension");
 for(const v of W)for(const r of conditions)check(r.reduce((s,x,i)=>s+x*v[i],0n)===0n,"derivative");
 const stringify=m=>m.map(r=>r.map(String));
 return {A,B,j,modulus:f.map(String),hyperplanes:stringify(F),dualQuadrics:stringify(Uperp),linearSyzygies:syz.length,support:stringify(V),cubics:stringify(W),dimensions:[Uperp.length,syz.length,V.length,W.length]};
}
export {model,monos};

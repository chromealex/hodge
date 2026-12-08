function monos(d,n=7){const a=[];function go(v,k,l){if(!k){a.push(v);return;}for(let i=l;i<n;i++)go([...v,i],k-1,i)}go([],d,0);return a}

function det(A){if(!A.length)return 1n;let s=0n;for(let i=0;i<A.length;i++)if(A[0][i])s+=(i%2?-1n:1n)*A[0][i]*det(A.slice(1).map(r=>r.filter((_,j)=>j!==i)));return s}

function adj(A){return A.map((r,i)=>r.map((_,j)=>((i+j)%2?-1n:1n)*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))))}

function qform(a,b){return [[0,0,1n],[1,1,-6n],[2,2,a],[2,5,9n*b],[3,3,-6n*a],[3,4,18n*b],[3,6,24n*a*a],[4,4,2n*a*a],[4,6,-36n*a*b],[5,5,-3n*a*a],[6,6,162n*b*b]]}

function hessian(q){const H=Array.from({length:7},()=>Array(7).fill(0n));for(const [i,j,c] of q){H[i][j]+=c;H[j][i]+=c}return H}

function constraints(r,q,H,J){const m3=monos(3),m4=monos(4),idx=new Map(m3.map((m,i)=>[m.join(),i]));const rows=[];for(const coeff of r.cubics){const T=Array.from({length:7},()=>Array.from({length:7},()=>Array(7).fill(0n)));for(let k=0;k<m3.length;k++){const m=m3[k],c=BigInt(coeff[k]);if(!c)continue;for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){const i=m[a],j=m[b],l=m[3-a-b];for(let x=0;x<7;x++)for(let y=0;y<7;y++)T[l][x][y]+=c*J[x][i]*J[j][y]}}
const block=Array.from({length:84},()=>Array(210).fill(0n));for(let k=0;k<m4.length;k++){const m=m4[k];for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){const rest=m.filter((_,i)=>i!==a&&i!==b);for(let l=0;l<7;l++){const z=T[l][m[a]][m[b]];if(z)block[idx.get([...rest,l].sort((a,b)=>a-b).join())][k]+=z}}}rows.push(...block.filter(r=>r.some(x=>x)))}return rows}

function mod(a,p){return ((a%p)+p)%p}

function solve(rows,p){const P=BigInt(p);const a=rows.map(r=>r.map(x=>Number(mod(x,P))));const inv=n=>{let b=p,e=p-2,r=1;while(e){if(e&1)r=r*n%p;n=n*n%p;e>>=1}return r};let k=0;const piv=[];for(let j=0;j<210&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[k],a[i]]=[a[i],a[k]];let u=inv(a[k][j]);for(let z=j;z<210;z++)a[k][z]=a[k][z]*u%p;for(let t=0;t<a.length;t++)if(t!==k&&a[t][j]){const v=a[t][j];for(let z=j;z<210;z++)a[t][z]=mod(a[t][z]-v*a[k][z],p)}piv.push(j);k++}if(k!==209)throw Error("rank "+k+" p="+p);const free=Array.from({length:210},(_,i)=>i).find(i=>!piv.includes(i));const v=Array(210).fill(0);v[free]=1;for(let i=0;i<k;i++)v[piv[i]]=mod(-a[i][free],p);if(!v[0])throw Error("zero normalizer");const s=mod(-4*inv(v[0]),p);return v.map(x=>x*s%p)}

function inverse(a,p){let b=p,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inverse");return mod(x,p)}

function recover(r){const a=BigInt(r.A),b=BigInt(r.B),q=qform(a,b),H=hessian(q),J=adj(H),D=det(H);if(!D)throw Error("singular H");const rows=constraints(r,q,H,J);let M=1n,v=Array(210).fill(0n);const used=[];for(const p of [1009,1013,1019,1021,1031,1033,1039,1049,1051,1061]){if(D%BigInt(p)===0n)continue;let w;try{w=solve(rows,p)}catch(e){continue}const P=BigInt(p),u=inverse(M%P,P);v=v.map((x,i)=>x+M*mod((BigInt(w[i])-x)*u,P));M*=P;used.push(p);const signed=v.map(x=>x>M/2n?x-M:x);if(signed[0]===-4n&&rows.every(row=>row.reduce((s,x,i)=>s+x*signed[i],0n)===0n)){const m4=monos(4),idx=new Map(m4.map((m,i)=>[m.join(),i]));const Q2=Array(210).fill(0n);for(const [i,j,c] of q)for(const [k,l,d] of q)Q2[idx.get([i,j,k,l].sort((a,b)=>a-b).join())]+=c*d;const F=signed.map((x,i)=>x+3n*Q2[i]);return {name:r.name,A:r.A,B:r.B,Q:q.map(([i,j,c])=>[i,j,String(c)]),F:F.map(String),quartic:F.map((x,i)=>String(x+Q2[i])),constraintRows:rows.length,rankWitnessPrimes:used,detH:String(D),maxCoefficientDigits:Math.max(...F.map(x=>String(x).length))}}}throw Error("CRT failed "+r.name)}
export {monos,det,adj,qform,hessian,recover};

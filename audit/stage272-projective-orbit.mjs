// Stages 271–272: finite tangent-rank and projective congruence checks.
function audit(){
let checks=0,rankFixtures=0,projectiveFixtures=0;
const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const mod=(a,p)=>((a%p)+p)%p;
function inv(a,p){a=mod(a,p);let t=0,u=1,r=p,s=a;while(s){const q=Math.floor(r/s);[r,s]=[s,r-q*s];[t,u]=[u,t-q*u]}if(r!==1)throw Error('nonunit');return mod(t,p)}
function rank(cols,p){
 const A=Array.from({length:5},(_,i)=>cols.map(c=>mod(c[i],p)));let r=0;
 for(let j=0;j<cols.length&&r<5;j++){
 let k=r;while(k<5&&!A[k][j])k++;if(k===5)continue;
 [A[k],A[r]]=[A[r],A[k]];let u=inv(A[r][j],p);A[r]=A[r].map(x=>mod(x*u,p));
 for(let i=0;i<5;i++)if(i!==r){const c=A[i][j];A[i]=A[i].map((x,h)=>mod(x-c*A[r][h],p))}
 r++;
 }return r
}
function digits(n,b,m){const v=[];for(let i=0;i<m;i++){v.push(n%b);n=Math.floor(n/b)}return v}
function tangent(v,p){
 const cols=[v];let q=0;for(let i=0;i<5;i++)q+=v[i]*v[4-i];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const w=Array(5).fill(0);w[i]=v[4-j];w[j]=-v[4-i];cols.push(w)}
 ck(rank(cols,p)===(mod(q,p)?5:4),'projective tangent rank');rankFixtures++;
}
for(const p of [3,5])for(let n=1;n<p**5;n++)tangent(digits(n,p,5),p);
let seed=1234567;
for(let n=0;n<512;n++){const v=[];for(let i=0;i<5;i++){seed=seed*48271%2147483647;v.push(seed%53)}if(v.some(Boolean))tangent(v,53)}
function primitiveLines(p,n,m){
 const q=p**n,lines=new Set();
 for(let i=0;i<q**m;i++){
 const v=digits(i,q,m),j=v.findIndex(a=>a%p!==0);if(j<0)continue;
 const u=inv(v[j],q);lines.add(v.map(a=>mod(a*u,q)).join(','));
 }
 return lines;
}
for(const p of [2,3])for(let m=1;m<=5;m++){
 const a=primitiveLines(p,1,m),b=primitiveLines(p,2,m);
 ck(a.size===(p**m-1)/(p-1),'level one projective count');
 ck(b.size===a.size*p**(m-1),'level two projective count');
 const fibers=new Map();
 for(const key of b){const v=key.split(',').map(Number).map(a=>a%p).join(',');ck(a.has(v),'reduction belongs to target');fibers.set(v,(fibers.get(v)||0)+1)}
 ck(fibers.size===a.size,'surjective reduction');
 ck([...fibers.values()].every(n=>n===p**(m-1)),'uniform refinement');projectiveFixtures+=b.size;
}
return {status:'PASS',checks,rankFixtures,projectiveFixtures}
}console.log(JSON.stringify(audit(),null,2));

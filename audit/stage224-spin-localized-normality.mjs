// Stage 224: modular normality certificates and limiting confluent determinants.
// This does not certify all-degree normality of the unmodified measure or arithmetic smallness.
function audit(){
const P=1000000007n, mod=x=>(x%P+P)%P,pow=(a,n)=>{let r=1n;a=mod(a);while(n){if(n&1n)r=mod(r*a);a=mod(a*a);n>>=1n;}return r},inv=a=>{if(mod(a)===0n)throw Error("zero divisor");return pow(a,P-2n)},q=(a,b=1)=>mod(BigInt(a)*inv(BigInt(b)));
let checks=0;const test=(b,m)=>{if(!b)throw Error(m);checks++};
let prime=P>2n&&P%2n!==0n;
for(let d=3n;d*d<=P;d+=2n)if(P%d===0n){prime=false;break}
test(prime,"prime field");
const z=()=>[0n,0n,0n],cn=a=>[a,0n,0n],add=(a,b)=>a.map((v,i)=>mod(v+b[i])),mul=(a,b)=>a.map((_,i)=>mod(a.slice(0,i+1).reduce((s,v,j)=>s+v*b[i-j],0n))),scale=(a,b)=>a.map(v=>mod(v*b)),div=(a,b)=>{let r=z();for(let i=0;i<3;i++){let t=a[i];for(let j=0;j<i;j++)t-=r[j]*b[i-j];r[i]=mod(t*inv(b[0]))}return r},poly=(co,a)=>co.reduceRight((s,c)=>add(mul(s,a),cn(c)),z());
const A=[q(-755,1296),q(-193,72),q(-337,72),q(-4),q(-2)],B=[q(715,768),q(278,72),q(427,72),q(4),1n],ne=n=>[mod(BigInt(n)),P-1n,0n],R=[cn(1n)];
const Nmax=16,nmax=8;
for(let n=1;n<=4*nmax+Nmax;n++){
 const d=mul(mul(ne(n),ne(n)),mul(ne(n),ne(n)));
 R.push(scale(div(add(mul(poly(A,ne(n-1)),R[n-1]),n>=2?mul(poly(B,ne(n-2)),R[n-2]):z()),d),-1n));
}
test(R[1][0]===q(755,1296)&&R[1][1]===q(-227,648)&&R[1][2]===q(-35,162),"first moments");
const choose=(n,k)=>{let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a};
const moment=(N,k,j)=>mod(Array.from({length:N+1},(_,l)=>(l%2?-1n:1n)*choose(N,l)*R[k+l][j]).reduce((a,b)=>a+b,0n));
function det(a){a=a.map(r=>r.slice());let d=1n;for(let i=0;i<a.length;i++){let j=a.findIndex((r,k)=>k>=i&&r[i]!==0n);if(j<0)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];d=mod(-d)}let p=a[i][i];d=mod(d*p);let ip=inv(p);for(let j=i+1;j<a.length;j++){let t=mod(a[j][i]*ip);for(let k=i+1;k<a.length;k++)a[j][k]=mod(a[j][k]-t*a[i][k]);a[j][i]=0n}}return d}
let results=[];
for(const N of [0,1,4,16]){
 let ds=[];
 for(let m=1;m<=3*nmax;m++){
 const d=det(Array.from({length:m},(_,i)=>Array.from({length:m},(_,c)=>moment(N,i+Math.floor(c/3),c%3))));
 test(d!==0n,"nonzero minor N="+N+" m="+m);ds.push(String(d));
 }
 results.push({N,maxPrefix:ds.length,diagonal:ds.filter((_,i)=>(i+1)%3===0)});
}
const pmul=(a,b)=>Array.from({length:a.length+b.length-1},(_,i)=>mod(a.reduce((s,v,j)=>s+(i>=j&&i-j<b.length?v*b[i-j]:0n),0n)));
const peval=(a,x)=>a.reduceRight((s,c)=>mod(s*x+c),0n);
const pd=a=>a.slice(1).map((v,i)=>mod(v*BigInt(i+1)));
let limit=[];
for(let m=1;m<=24;m++){
 const multiplicities=Array.from({length:Math.ceil(m/3)},(_,k)=>Math.min(3,m-3*k)),nodes=multiplicities.map((_,k)=>q(4*k+3,4));
 let f=[1n];for(let k=0;k<nodes.length;k++)for(let j=0;j<multiplicities[k];j++)f=pmul(f,[mod(-nodes[k]),1n]);
 let rising=[[1n]];for(let i=0;i<m;i++)rising.push(pmul(rising[i],[BigInt(i),1n]));
 let rem=f.slice(),c=Array(m+1).fill(0n);
 for(let i=m;i>=0;i--){c[i]=rem[i];for(let k=0;k<=i;k++)rem[k]=mod(rem[k]-c[i]*rising[i][k])}
 test(c[m]===1n&&rem.every(v=>v===0n),"rising factorial inversion");
 for(let k=0;k<nodes.length;k++){let g=f;for(let j=0;j<multiplicities[k];j++){test(peval(g,nodes[k])===0n,"limiting moment jet");g=pd(g)}test(peval(g,nodes[k])!==0n,"exact multiplicity")}
 const cols=multiplicities.flatMap((r,k)=>Array.from({length:r},(_,j)=>[k,j]));
 let M=Array.from({length:m},(_,i)=>cols.map(([k,j])=>{let g=rising[i];for(let l=0;l<j;l++)g=pd(g);return mod(peval(g,nodes[k])*q(j%2?-1:1,j===2?2:1))}));
 let expected=1n;for(let k=0;k<nodes.length;k++){if((multiplicities[k]*(multiplicities[k]-1)/2)%2)expected=mod(-expected);for(let l=k+1;l<nodes.length;l++)expected=mod(expected*pow(mod(nodes[l]-nodes[k]),BigInt(multiplicities[k]*multiplicities[l])))}
 test(det(M)===expected&&expected!==0n,"confluent rising factorial determinant");
 if(m===3){test(c.every((v,i)=>v===[q(-27,64),q(79,16),q(-21,4),1n][i]),"explicit cubic")}
 if(m===3||m===6)limit.push({m,coefficientsModP:c.map(String)});
}
return {status:"PASS",checks,prime:String(P),results,limit};
}
console.log(JSON.stringify(audit(),null,2));

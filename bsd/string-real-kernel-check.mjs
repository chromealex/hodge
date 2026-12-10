function supportCheck(){
const ck=(b,s)=>{if(!b)throw Error(s)},mod=(a,m)=>(a%m+m)%m;
function divisors(n){return Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0)}
const polys=new Map();
function phi(d){if(polys.has(d))return polys.get(d);let a=Array(d+1).fill(0n);a[0]=-1n;a[d]=1n;for(let e of divisors(d).filter(e=>e<d)){let b=phi(e),q=Array(a.length-b.length+1).fill(0n);for(let j=q.length-1;j>=0;j--){q[j]=a[j+b.length-1];for(let i=0;i<b.length;i++)a[i+j]-=q[j]*b[i]}ck(a.every(x=>x===0n),"division");a=q}polys.set(d,a);return a}
function hom(d,t,n){let a=phi(d),D=a.length-1;return a.reduce((s,v,j)=>s+v*t**BigInt(j)*n**BigInt(D-j),0n)}
function pow(a,n,m){let r=1n;for(a=mod(a,m);n;n>>=1n,a=a*a%m)if(n&1n)r=r*a%m;return r}
function root(a,p,k){let u=BigInt(a),m=p;for(let j=1;j<k;j++){let v=pow(u,p-1n,m*p)-1n;let q=mod(v/m,p);let inv=pow((p-1n)*pow(u,p-2n,p),p-2n,p);u=mod(u-q*inv*m,m*p);m*=p}ck(pow(u,p-1n,m)===1n,"Teich lift");return u}
let rows=[];
for(let q of [5,13,61]){let p=BigInt(q),D=phi(q-1).length-1,checks=0,thresholdChecks=0;for(let k of [3,5,8,12,20]){let h=p**BigInt(k);for(let a=2;a<q-1;a++){let d=divisors(q-1).find(d=>pow(BigInt(a),BigInt(d),p)===1n),u=root(a,p,k);ck(phi(d).length-1<=D,"degree");for(let n=1n;n<=20n;n++){let t=mod(n*u,h);if(t===0n)t=h;let z=hom(d,t,n),r=BigInt(phi(d).length-1);ck(z>0n&&z%h===0n&&z<=(t+n)**r,"homogeneous cyclotomic support");checks++;if((2n*n)**BigInt(D)<=h){ck((2n*t)**BigInt(D)>=h,"separation");thresholdChecks++}}}}rows.push({p:q,D,checks,thresholdChecks})}
return rows}
function diagnostic(){
const ck=(b,s)=>{if(!b)throw Error(s)},mod=(a,m)=>(a%m+m)%m;
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function pow(a,n,m){let r=1;a=mod(a,m);while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r}
function canon(c,d){let k=1024;for(let u=1;u<32;u+=2)k=Math.min(k,32*mod(c*u,32)+mod(d*u,32));return k}
const P=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(i>>5,i%32)))].sort((a,b)=>a-b);
const vec=[-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1];
const I=new Map(P.map((x,i)=>[x,vec[i]])),tab=Array.from({length:1024},(_,i)=>I.get(canon(i>>5,i%32))||0);
function sym(a,b){a=mod(a,b);let g=gcd(a,b);a/=g;b/=g;let k0=1,k1=0,out=0,s=1;while(b){let q=Math.floor(a/b),k=q*k1+k0;out+=tab[32*((s*k)&31)+(k1&31)];[a,b]=[b,a%b];[k0,k1]=[k1,k];s=-s}return out}
function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
const chi=Array.from({length:136},(_,u)=>u).filter(u=>gcd(u,136)===1).map(u=>[u,jac(136,u)]);
function twist(a,b){let r=0;for(let [u,v] of chi)r+=v*sym(a*136+u*b,b*136);return r}
ck(twist(0,1)===0&&sym(0,1)===1,"symbol normal");
let rows=[],c=Math.PI/68,weights=[0];
for(let n=1;n<=300;n++){let sum=0;for(let j=0;j<=5120;j++){let x=j/128;sum+=(j===0||j===5120?1:j%2?4:2)*Math.exp(-x)*Math.log1p(x/(c*n))**2}weights.push(Math.exp(-c*n)*sum/384)}
for(let k=2;k<=6;k++){let m=5**k,h=m/5,B=Array(m).fill(0);for(let a=1;a<m;a++)if(a%5)B[a]=twist(a,m);let roots=[];for(let a=1;a<m;a++)if(pow(a,4,m)===1)roots.push(a);ck(roots.length===4,"root count");let S=B.map((_,a)=>roots.reduce((z,u)=>z+B[(a*u)%m],0));let sum=0,H=Math.min(300,Math.floor(Math.sqrt(h)/2));for(let a=1;a<m;a++)if(a%5){let K=0;for(let n=1;n<=H;n++)K+=weights[n]*Math.cos(2*Math.PI*n*a/m);sum+=S[a]*K}rows.push({k,m,H,approx:sum/(16*(m-h))})}
return rows
}
console.log(JSON.stringify({status:'PASS_EXACT_CYCLOTOMIC_SUPPORT',support:supportCheck(),floatingDiagnosticsOnly:diagnostic()},null,2));

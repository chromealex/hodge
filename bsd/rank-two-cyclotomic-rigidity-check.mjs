// Independent integer modular-symbol replay: F_101 rank lower bound plus exact null vector.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)},mod=(x,m)=>(x%m+m)%m;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 const pow=(a,n,m)=>{a=mod(a,m);let r=1;while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r};
 const inv=(a,m)=>{a=mod(a,m);for(let i=1;i<m;i++)if(a*i%m===1)return i;throw Error("inverse")};
 const N=32,canon=(c,d)=>{let k=1024;for(let u=1;u<N;u+=2)k=Math.min(k,32*mod(c*u,N)+mod(d*u,N));return k};
 const P=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(Math.floor(i/32),i%32)))].sort((a,b)=>a-b);
 const I=new Map(P.map((x,i)=>[x,i])),idx=(c,d)=>I.get(canon(c,d));
 function path(a,b){if(!b)return [];if(b<0){a=-a;b=-b}const g=gcd(a,b);a/=g;b/=g;let h0=0,h1=1,k0=1,k1=0,out=[];while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];let h=q*h1+h0,k=q*k1+k0,det=h*k1-h1*k;ok(Math.abs(det)===1,"edge");out.push(idx(det*k,k1));[h0,h1,k0,k1]=[h1,h,k1,k]}return out}
 const reps=new Map();for(let c=-32;c<=32;c++)for(let d=-32;d<=32;d++){if(gcd(c,d)!==1)continue;let i=idx(c,d);if(reps.has(i))continue;let a,b;if(!d){a=0;b=-c}else{b=Math.abs(d)>1?-inv(c,Math.abs(d)):0;a=(1+b*c)/d}ok(a*d-b*c===1,"SL2");reps.set(i,[a,b,c,d])}
 const row=ts=>{let r=Array(48).fill(0);for(const [i,x] of ts)r[i]+=x;return r};let R=[];
 for(let i=0;i<48;i++){let c=P[i]>>5,d=P[i]%32;R.push(row([[i,1],[idx(d,-c),1]]),row([[i,1],[idx(d,-c-d),1],[idx(-c-d,c),1]]),row([[i,1],[idx(-c,d),-1]]));let [a,b,x,y]=reps.get(i);let ts=[];for(let [u,v,w] of [[1,0,3],[1,1,3],[1,2,3],[3,0,1]]){for(let [r,s,sgn] of [[a,x,1],[b,y,-1]])for(let k of path(u*r+v*s,w*s))ts.push([k,sgn])}R.push(row(ts))}
 // Rank over F_101 gives lower bound over Q. Lift and check an exact integer null vector.
 const q=101,A=R.map(r=>r.map(x=>mod(x,q)));let piv=[],r=0;
 for(let j=0;j<48;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];let u=inv(A[r][j],q);A[r]=A[r].map(x=>mod(x*u,q));for(let k=0;k<A.length;k++)if(k!==r&&A[k][j]){let v=A[k][j];A[k]=A[k].map((x,t)=>mod(x-v*A[r][t],q))}piv.push(j);r++}
 ok(r===47,"rank certificate");let free=Array.from({length:48},(_,i)=>i).find(i=>!piv.includes(i)),vec=Array(48).fill(0);vec[free]=1;for(let i=0;i<47;i++)vec[piv[i]]=mod(-A[i][free],q);const z=path(0,1).reduce((s,k)=>s+vec[k],0),u=inv(z,q);vec=vec.map(x=>{x=mod(x*u,q);return x>q/2?x-q:x});ok(R.every(row=>row.reduce((s,x,i)=>s+x*vec[i],0)===0),"integer null vector");
 const sym=(a,b)=>path(a,b).reduce((s,i)=>s+vec[i],0);
 ok(sym(0,1)===1,"normalization");
 function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 function twist(D,a,b){let disc=D%4===1?D:4*D,sum=0;for(let u=1;u<disc;u++)if(gcd(u,disc)===1)sum+=jac(disc,u)*sym(a*disc+u*b,b*disc);return sum}
 let results=[];
 for(let [D,p,expected] of [[34,5,[3,8]],[210,13,[8,60]]]){
   ok(twist(D,0,1)===0,"central exact zero");
   let ap=0;for(let x=0;x<p;x++)ap-=jac(x*x*x-D*D*x,p);
   ok(ap%p!==0&&gcd(2*D,p)===1,"ordinary good");
   let levels=[];
   for(let n=1;n<=2;n++){let M=p**n,pp=M*p,alpha=Array.from({length:M},(_,i)=>i).find(a=>mod(a-ap,p)===0&&mod(a*a-ap*a+p,M)===0),iv=inv(alpha,M),logs=new Map(Array.from({length:M},(_,j)=>[pow(1+p,j,pp),j])),bins=Array(M).fill(0);
    for(let a=1;a<pp;a++)if(a%p){let j=mod(logs.get(pow(a,p-1,pp))*inv(p-1,M),M),v=pow(iv,n+1,M)*twist(D,a,pp)-pow(iv,n+2,M)*twist(D,a,M);bins[j]=mod(bins[j]+v,M)}
    let moments=[0,1,2].map(k=>mod(bins.reduce((s,v,j)=>s+v*[1,j,j*(j-1)/2][k],0),M));ok(moments[0]===0&&moments[1]===0&&moments[2]===expected[n-1],"moment replay");levels.push({n,alpha,moments,bins})
   }
   for(let i=0;i<p;i++)ok(mod(levels[1].bins.reduce((s,v,j)=>s+(j%p===i?v:0),0),p)===levels[0].bins[i],"measure compatibility");
   results.push({D,p,ap,levels:levels.map(({n,alpha,moments})=>({n,alpha,moments})),firstBins:levels[0].bins,unitQuadratic:true});
 }
 return {status:"PASS",maninColumns:P.length,integerRelations:R.length,rankMod101:r,vec,results};
}
console.log(JSON.stringify(verify(),null,2));

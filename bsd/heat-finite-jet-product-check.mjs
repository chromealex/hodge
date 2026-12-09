// Exact finite-jet model and trace-ideal checks; not actual CM Selmer products.
function verify(){
 const out=[];let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 for(const p of [5,13]){
 const M=BigInt(p)**4n,mod=x=>(x%M+M)%M,e=p-1;
 const zero=()=>Array(e).fill(0n),one=zero();one[0]=1n;
 const mul=(a,b)=>{let r=Array(2*e-1).fill(0n);for(let i=0;i<e;i++)for(let j=0;j<e;j++)r[i+j]=mod(r[i+j]+a[i]*b[j]);for(let k=r.length-1;k>=e;k--){for(let j=0;j<e;j++)r[k-e+j]=mod(r[k-e+j]-r[k]);}return r.slice(0,e)};
 const sub=(a,b)=>a.map((v,i)=>mod(v-b[i])),sc=(a,c)=>a.map(v=>mod(v*BigInt(c)));
 const pow=(a,n)=>{let r=one;while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r};
 const z=zero();z[1]=1n;const t=Array.from({length:p},(_,i)=>sub(pow(z,i),one));
 const evalD=(r,c)=>{let D=1n;for(const [a,b] of [...Array.from({length:p},(_,i)=>[1,i]),[0,1]]){
 let N=one;for(let k=1;k<p;k++){let x=t[a*k%p],y=t[b*k%p],v=sub(sub(pow(x,2),sc(pow(y,2),2)),sc(pow(y,r+2),c));N=mul(N,v)}
 ok(N.slice(1).every(v=>v===0n)&&N[0]%(BigInt(p)**2n)===0n,"orbit norm");let u=N[0]/(BigInt(p)**2n);ok(u%BigInt(p)===1n,"norm congruence");D=D*u%(BigInt(p)**2n);
 }return Number(D)};
 const f=evalD(1,0),g=evalD(1,1),high=evalD(p,1);ok(f!==g,"same quadratic countermodel");ok(f===high,"finite jet bound");ok(p===5?f===6&&g===11:f===118&&g===105,"exact residues");out.push({p,base:f,cubic:g,degreePPlus2:high});
 const P=BigInt(p),val=x=>{if(x===0n)return Infinity;let n=0;while(x%P===0n){x/=P;n++}return n};
 for(const j of [1,2]){
  const m=p**j,h=m/p,e=m-h,d=j*e-h;
  const tr=k=>k%m===0?BigInt(e):k%h===0?-BigInt(h):0n;
  for(const s of [...new Set([0,1,h,h+1,e+h-1,e+h,2*e+h])]){
   let coeff=[1n];for(let k=0;k<s;k++){let c=Array(coeff.length+1).fill(0n);coeff.forEach((v,i)=>{c[i]-=v;c[i+1]+=v});coeff=c}
   let least=Infinity;for(let i=0;i<e;i++){let x=coeff.reduce((a,b,k)=>a+b*tr(i+k),0n);least=Math.min(least,val(x))}
   ok(least===Math.floor((s+d)/e),"trace ideal");
  }
 }
 for(let k=2;k<=10;k++)for(let j=1;j<k;j++){const e=(p-1)*p**(j-1),s=Math.min(k*e,p**(k-1));ok(s>p**(j-1)&&Math.floor((s+j*e-p**(j-1))/e)>=k,"precision");}
 }
 return {status:"PASS",checks,models:out}
}
console.log(JSON.stringify(verify(),null,2));

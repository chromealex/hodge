// Stage 246: exact discriminants and multiplicative-relation tests. Historical Frobenius inputs.
function audit(){
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const sf=n=>{let r=1n;for(let p=2n;p*p<=n;p++){let k=0;while(n%p===0n){n/=p;k++}if(k%2)r*=p}return r*n};
const rows=[];
for(const [p,T,B,d] of [[13n,-36n,3224n,166n],[17n,132n,11526n,166n],[29n,150n,26970n,27433n],[31n,243n,63488n,193n]]){
const m=p**3n,delta=T*T-4n*(B-2n*m),N=(B+2n*m)**2n-4n*m*T*T;
ck(delta>0n&&sf(delta)===d,"real field");ck(N>0n&&sf(N)!==1n&&sf(N)!==d,"product not square in real quadratic");
ck(T%p!==0n&&B%p===0n&&B%(p*p)!==0n,"Newton slopes");
rows.push({p:String(p),delta:String(delta),d:String(d),norm:String(N),normClass:String(sf(N)),splittingGroup:"D4"});
}
// Normalized valuations doubled, and their independent reciprocal flips.
const w=[-3n,-1n,1n,3n],s0=[3,1,2,0],s1=[0,2,1,3];
const a=s0.map((k,i)=>w[i]-w[k]),b=s1.map((k,i)=>w[i]-w[k]);
ck(a.join(",")==="-6,0,0,6"&&b.join(",")==="0,-2,2,0","independent flip differences");
const v=[1n,-2n,1n,0n];ck(a.reduce((t,k,i)=>t+k*v[i],0n)!==0n,"symmetric cube relation obstructed");
return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(audit(),null,2));

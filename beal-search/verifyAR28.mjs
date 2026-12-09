// AR28 exact BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function sqrt(n){let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){const m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a}
 function factor(n){let f=[];for(let p=2n;p*p<=n;p++){let e=0;while(n%p===0n){n/=p;e++}if(e)f.push([p,e])}if(n>1n)f.push([n,1]);return f}
 function power(a,n,p){let r=1n;a%=p;while(n){if(n&1n)r=r*a%p;a=a*a%p;n>>=1n}return r}
 function bit(a,p){let x=power(a,(p-1n)/2n,p);assert(x===1n||x===p-1n,"Legendre unit");return x===1n?0:1}
 function v2(n){let e=0;while(n%2n===0n){n/=2n;e++}return e}
 function rank(a){a=a.map(r=>[...r]);let k=0;for(let j=0;j<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[k],a[i]]=[a[i],a[k]];for(let l=0;l<a.length;l++)if(l!==k&&a[l][j])for(let q=j;q<a.length;q++)a[l][q]^=a[k][q];k++}return k}
 function mv(M,v){return M.map(row=>row.reduce((a,b,i)=>a^(b&v[i]),0))}
 const eq=(a,b)=>a.join("")===b.join("");
 function classNumber(D){let h=0n;for(let a=1n;3n*a*a<=D;a++)for(let b=-a;b<=a;b++){if((b*b+D)%(4n*a))continue;const c=(b*b+D)/(4n*a);if(c<a||gcd(gcd(a,b),c)!==1n)continue;if((b===-a||a===c)&&b<0n)continue;h++}return h}
 function norm(D,m){const T=4n*2n**m;for(let w=1n;D*w*w<T;w+=2n){const z2=T-D*w*w,z=sqrt(z2);if(z%2n&&z*z===z2)return [z,w]}return null}
 let fields=0,fullRank=0,zeroGenusFull=0,nonzeroGenusFull=0,deficient=0,partitionChecks=0,conicChecks=0,divisibility=0,stronger=0,principalEven=0,groups=0,groupElements=0,syntheticStronger=0,constructed=0;
 const ds=[...Array.from({length:64},(_,i)=>7n+8n*BigInt(i)),943n];
 for(const D of ds){
 const f=factor(D);if(f.some(([p,e])=>e!==1))continue;const ps=f.map(([p])=>p),t=ps.length;
 const M=ps.map((p,i)=>{const a=ps.map((q,j)=>i===j?0:bit(q,p));a[i]=a.reduce((x,y)=>x^y,0);return a});
 const c=ps.map(p=>bit(2n,p)),delta=c.every(x=>x===0)?1:0,e=t-1-rank(M);
 assert(c.reduce((a,b)=>a^b,0)===0,"even genus vector");
 for(let j=0;j<t;j++)assert(M.reduce((a,b)=>a^b[j],0)===0,"column parity");
 const counts=[0,0],parts=[new Set(),new Set()];let inImage=false;
 for(let mask=0;mask<2**(t-1);mask++){const v=ps.map((_,i)=>(mask>>i)&1),w=mv(M,v);if(eq(w,c))inImage=true;if(mask===0)continue;
 const a=ps.reduce((a,p,i)=>v[i]?a*p:a,1n),b=D/a,key=String(a<b?a:b);
 for(let parity=0;parity<2;parity++){const target=c.map(x=>parity*x),actual=ps.every((p,i)=>bit(v[i]?b:a,p)===target[i]);assert(actual===eq(w,target),"Legendre partition equation");partitionChecks++;if(actual){counts[parity]++;parts[parity].add(key)}}}
 assert(counts[0]===2**e-1&&counts[1]===(inImage?2**e-delta:0),"candidate counts");
 const h=classNumber(D);let m=0n,seed=null;
 for(let j=1n;j<=h;j++)if(h%j===0n){const v=norm(D,j);if(v){m=j;seed=v;break}}
 assert(m>0n,"order");fields++;
 if(e===0){fullRank++;assert((m%2n===0n)===(delta===0),"full rank existence");if(delta)zeroGenusFull++;else{nonzeroGenusFull++;assert(v2(m)===1&&counts[1]===1,"full rank parity and unique partition")}}
 else deficient++;
 if(!delta)assert(m%2n===0n,"nonzero genus implies even order");
 if(m%2n===0n){
 const s=v2(m),u=m/2n**BigInt(s),exponent=t-1+e+Math.max(0,s+delta-2),bound=2n**BigInt(exponent)*u,old=2n**BigInt(t-1)*(m/2n);
 assert(h%bound===0n&&bound%old===0n,"strengthened divisibility");divisibility++;if(bound>old)stronger++;if(delta){assert(bound%(2n*old)===0n,"principal improvement");principalEven++}
 const L=2n**(m/2n+1n),X=L-seed[0],Y=L+seed[0],a=factor(X).reduce((a,[p,e])=>e%2?a*p:a,1n),b=factor(Y).reduce((a,[p,e])=>e%2?a*p:a,1n),key=String(a<b?a:b),parity=Number((m/2n+2n)%2n);
 assert(a*b===D&&a>1n&&b>1n&&parts[parity].has(key),"actual partition admitted");if(e===0)assert(parts[1].size===1,"unique local actual");
 if(D===943n){assert(m===8n&&delta===1&&X===23n&&Y===41n,"constructed principal genus control");constructed++}
 }
 if(D===943n)continue;
 for(let a=3n;a*a<=D;a+=2n){if(D%a)continue;const b=D/a;for(let r=3n;r<=14n;r++){const H=2n**r;for(let x=1n;a*x*x<H;x+=2n){const z=H-a*x*x;if(z%b)continue;const y=sqrt(z/b);if(y%2n&&y*y===z/b){assert(parts[Number(r%2n)].has(String(a)),"conic admitted");if(e===0)assert(r%2n===1n,"full rank odd conic");conicChecks++}}}}
 }
 for(let a=1;a<=5;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++){
 const ex=[a,b,c].filter(x=>x>0),d=ex.length,e=ex.filter(x=>x>=2).length,hExp=ex.reduce((x,y)=>x+y,0);groups++;
 function walk(i,coords){if(i<ex.length){for(let j=0;j<2**ex[i];j++)walk(i+1,[...coords,j]);return}
 let s=0;for(let j=0;j<coords.length;j++){let n=coords[j];if(n===0)continue;let v=0;while(n%2===0){n/=2;v++}s=Math.max(s,ex[j]-v)}if(!s)return;
 const delta=coords.every(x=>x%2===0)?1:0,bound=d+e+Math.max(0,s+delta-2);
 assert(hExp>=bound&&bound>=d+s-1,"finite group budget");if(delta)assert(bound>=d+s,"square improvement");if(bound>d+s-1)syntheticStronger++;groupElements++;
 }walk(0,[]);
 }
 const result={status:"PASS",fields,fullRank,zeroGenusFull,nonzeroGenusFull,deficient,partitionChecks,conicChecks,divisibility,stronger,principalEven,groups,groupElements,syntheticStronger,constructed};
 assert(fullRank>0&&deficient>0&&zeroGenusFull>0&&nonzeroGenusFull>0&&stronger>0&&principalEven>0&&conicChecks>0&&syntheticStronger>0&&constructed===1,"coverage "+JSON.stringify(result));
 assert(bit(7n,17n)===1&&bit(17n,7n)===1&&bit(2n,7n)===0&&bit(2n,17n)===0,"infinite-family residue control");return result;
}
console.log(JSON.stringify(verify(),null,2));

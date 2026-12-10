import {readFileSync} from 'node:fs';
function certify(saved=null){
 const ok=(b,s)=>{if(!b)throw Error(s)},m=(a,p)=>(a%p+p)%p,M=10449;
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],scale=(a,n)=>a.map(x=>x*n),norm=a=>a[0]*a[0]+a[1]*a[1];
 const C=[-1n,-2n];
 function normElt(co){const[a,b,c,d]=co.map(v=>v.map(BigInt));let A=sub(add(mul(a,a),mul(C,mul(c,c))),scale(mul(C,mul(b,d)),34n)),D=sub(scale(mul(a,c),2n),scale(add(mul(b,b),mul(C,mul(d,d))),17n));return norm(sub(mul(A,A),mul(C,mul(D,D))))}
 function pow(a,n,p){let r=1;for(a=m(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r}
 function inv(a,p){let b=p,u=1,v=0;a=m(a,p);while(b){let k=Math.floor(a/b);[a,b]=[b,a-k*b];[u,v]=[v,u-k*v]}ok(a===1,"inverse");return m(u,p)}
 const prime=[];for(let q=2;q<=M;q++){let yes=true;for(const d of prime){if(d*d>q)break;if(q%d===0){yes=false;break}}if(yes)prime.push(q)}const bp=prime.map(BigInt);
 const fm=(a,b,q)=>mul(a,b).map(x=>m(x,q));
 function fp(a,n,q){let r=[1,0];for(;n;n=Math.floor(n/2),a=fm(a,a,q))if(n%2)r=fm(r,a,q);return r}
 const columns=[],split=new Map(),inert=new Map();
 for(const q of prime){if([2,5,17].includes(q))continue;if(q%4===1){let i=1;while(i*i%q!==q-1)i++;for(const j of [i,q-i]){const a=m(-289*(1+2*j),q);if(pow(a,(q-1)/4,q)!==1)continue;let r=1;while(pow(r,4,q)!==a)r++;const roots=Array.from({length:4},(_,k)=>r*pow(inv(j,q),k,q)%q),ix=columns.length;columns.push([q,j,r]);if(!split.has(q))split.set(q,[]);split.get(q).push({ix,i:j,roots})}}
 else if(q*q<=M){const target=[m(-289,q),m(-578,q)];if(fp(target,(q*q-1)/4,q).join(",")!=="1,0")continue;let r;outer:for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(fp([x,y],4,q).join(",")===target.join(",")){r=[x,y];break outer}ok(r,"inert root");const ix=columns.length;columns.push([q,null,r]);inert.set(q,{ix,roots:Array.from({length:4},(_,k)=>fm(r,fp([0,1],(4-k)%4,q),q))})}}
 function binv(a,b){let u=1n,v=0n;const M=b;a=m(a,b);while(b){let k=a/b;[a,b]=[b,a-k*b];[u,v]=[v,u-k*v]}ok(a===1n,"big inverse");return m(u,M)}
 function valSplit(co,q,i,r,e){let P=BigInt(q),I=BigInt(i),R=BigInt(r),mod=P;for(let k=0;k<e;k++){let next=mod*P;ok((I*I+1n)%mod===0n,"i lift");I=m(I-(I*I+1n)/mod*binv(2n*I,P)*mod,next);let f=R**4n+289n*(1n+2n*I);ok(f%mod===0n,"root lift");R=m(R-f/mod*binv(4n*R**3n,P)*mod,next);mod=next}let V=m(R*R*binv(17n,mod),mod),[a,b,c,d]=co.map(([x,y])=>m(BigInt(x)+BigInt(y)*I,mod));let v=m(a+b*R+c*V+d*R*V,mod),n=0;ok(v!==0n,"valuation bound");while(v%P===0n){n++;v/=P}return n}
 function relation(co){const N=normElt(co);if(N===0n)return null;let n=N,factors=[];for(let j=0;j<prime.length;j++){let q=bp[j];if(q*q>n)break;if(n%q===0n){let e=0;while(n%q===0n){n/=q;e++}factors.push([prime[j],e])}}if(n>1n){if(n>BigInt(M))return null;ok(prime.includes(Number(n)),"remaining prime");factors.push([Number(n),1])}let check=1n;for(const[q,e]of factors)check*=BigInt(q)**BigInt(e);ok(check===N,"factorization");
 let row=new Map();
 for(const[q,e]of factors){if([2,5,17].includes(q))continue;if(q%4===3){if(q*q>M)return null;if(!inert.has(q))continue;const{ix,roots}=inert.get(q);const zeros=[];for(let k=0;k<4;k++){let r=roots[k],v=scale(fm(r,r,q),inv(17,q)).map(x=>m(x,q)),[a,b,c,d]=co;const z=add(add(a,fm(b,r,q)),add(fm(c,v,q),fm(d,fm(r,v,q),q)));if(z.every(x=>m(x,q)===0))zeros.push(k)}if(2*zeros.length!==e)return null;let s=zeros.reduce((a,k)=>a+pow(2,k,5),0)%5;if(s)row.set(ix,s)}
 else for(const{ix,i,roots}of split.get(q)||[]){let s=0;const[a,b,c,d]=co.map(([x,y])=>m(x+y*i,q));for(let k=0;k<4;k++){let r=roots[k],v=r*r%q*inv(17,q)%q;if(m(a+b*r+c*v+d*r*v,q)===0)s+=pow(2,k,5)*valSplit(co,q,i,r,e)}if(s%5)row.set(ix,s%5)}
 }return{co,norm:N.toString(),factors,row:[...row].sort((a,b)=>a[0]-b[0])}}
 const pivots=new Map(),witness=[];function insert(rr){let row=new Map(rr.row);while(row.size){let j=Math.max(...row.keys()),x=row.get(j);if(!pivots.has(j)){pivots.set(j,new Map([...row].map(([k,a])=>[k,a*inv(x,5)%5])));return true}for(const[k,a]of pivots.get(j)){let v=m((row.get(k)||0)-x*a,5);if(v)row.set(k,v);else row.delete(k)}}return false}
 let seed=107013,tries=0,accepted=0;function rand(h){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%(2*h+1)-h}
 if(saved){ok(JSON.stringify(columns)===JSON.stringify(saved.columns),"generator list");for(const w of saved.witness){const r=relation(w.co);ok(r&&JSON.stringify(r)===JSON.stringify(w),"replay principal relation");ok(insert(r),"independent rows");witness.push(r)}tries=saved.tries;accepted=saved.accepted}
 else for(let t=0;t<200000;t++){tries++;let h=[2,3,4,5,7,10,15,20][Math.floor(t/1000)%8],co=Array.from({length:4},()=>[rand(h),rand(h)]);if(t%3===0)co[3]=[0,0];if(t%5===0)co[2]=[0,0];let r=relation(co);if(!r)continue;accepted++;if(insert(r))witness.push(r);if(columns.length-pivots.size<=1)break}
 ok(columns.length===317&&pivots.size===316,"rank target not reached");
 return {status:"PASS_EXACT_MINKOWSKI_RELATIONS",bound:M,columns,rank:pivots.size,nullity:columns.length-pivots.size,tries,accepted,witness};
}
const c=process.argv.includes('--search')?certify():certify(JSON.parse(readFileSync(new URL('./string-classgroup-p5-certificate.json',import.meta.url),'utf8')));
console.log(JSON.stringify(process.argv.includes('--search')?c:{status:c.status,bound:c.bound,columns:c.columns.length,rank:c.rank,nullity:c.nullity,relations:c.witness.length},null,2));

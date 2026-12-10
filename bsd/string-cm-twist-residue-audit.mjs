import {readFileSync} from 'node:fs';
function audit(records){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
 const norm=([a,b])=>a*a+b*b;
 const conj=([a,b])=>[a,-b];
 const div=(u,v)=>{const [a,b]=mul(u,conj(v)),n=norm(v);ok(a%n===0&&b%n===0,"Gaussian divisibility");return[a/n,b/n]};
 const primary=([a,b])=>{for(let k=0;k<4;k++){if(mod(a,2)===1&&mod(b,2)===0&&mod(a+b,4)===1)return[a,b];[a,b]=[-b,a]}throw Error("primary")};
 const prime=q=>{if(q<2n)return false;for(let i=2n;i*i<=q;i+=(i===2n?1n:2n))if(q%i===0n)return false;return true};
 const pow=(a,n,m)=>{let r=1n;for(a=mod(a,m);n;n>>=1n,a=a*a%m)if(n&1n)r=r*a%m;return r};
 const square17=new Set(Array.from({length:8},(_,i)=>(i+1)**2%17));
 let cases=[];
 for(const d of records){
 const p=d.p,P=d.P||[2,1],pbar=conj(P),q=BigInt(d.q);
 const I=Array.from({length:p},(_,i)=>i).find(i=>mod(P[0]+P[1]*i,p)===0);
 function theta(u){const n=norm(u),[a,b]=primary(u);return mod((n%8===1||n%8===7?1:-1)*(square17.has(n%17)?1:-1)*(a+I*b),p)}
 ok(prime(q)&&prime(BigInt(norm(d.ell)))&&prime(BigInt(norm(d.a))),"prime");
 const g=mul([68,0],P),M=mul(g,d.ell);
 ok(M.every((x,i)=>x===d.M[i]),"conductor");
 ok(primary(d.pi).every((x,i)=>x===d.pi[i]),"primary Frobenius");
 ok(BigInt(norm(d.pi))===q,"Frobenius norm");
 const cofactor=div([d.pi[0]-1,d.pi[1]],mul(mul(M,d.a),pbar));
 ok(theta(d.ell)===1&&(norm(d.ell)-1)%p===0,"admissibility");
 const u=theta(pbar),inv=Array.from({length:p},(_,i)=>i).find(i=>u*i%p===1),euler=mod(1-inv,p);
 ok(u!==0&&u!==1&&euler!==0,"Euler factor");
 ok(512*(p-1)*(norm(d.ell)-1)===d.orbitSize,"orbit size");
 const embedding=BigInt(d.i);
 ok(mod(embedding**2n,q)===q-1n&&mod(BigInt(d.pi[0])+embedding*BigInt(d.pi[1]),q)===0n,"residue embedding");
 let product=1n;for(let w=1;w<p;w++)product=product*pow(BigInt(d.bins[w]),BigInt(w),q)%q;
 ok(product===BigInt(d.product),"bin product");
 const zeta=BigInt(d.zeta),r=pow(product,(q-1n)/BigInt(p),q);
 ok(zeta!==1n&&pow(zeta,BigInt(p),q)===1n,"root order");
 ok(r===BigInt(d.residue)&&r===pow(zeta,BigInt(d.log),q)&&r!==1n,"nonzero residue");
 cases.push({p,unitRoot:u,extraEuler:euler,cofactor,orbit:d.orbitSize,residue:r.toString(),log:d.log});
 }
 return {status:"PASS_EXACT_PARAMETER_AND_RESIDUE_AUDIT",cases,scope:"rechecks saved bins and arithmetic parameters; not independent orbit enumeration or a cohomology computation"};
}
const paths = ['string-elliptic-unit-residue-check.json','string-elliptic-unit-p13-check.json'];
console.log(JSON.stringify(audit(paths.map(p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8')))),null,2));

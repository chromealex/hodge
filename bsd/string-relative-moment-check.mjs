import {readFileSync} from 'node:fs';
function moments(){
const ok=(b,s)=>{if(!b)throw Error(s)},mod=(a,m)=>(a%m+m)%m;
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function pow(a,n,m){let r=1;a=mod(a,m);while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r}
function inv(a,m){let b=m,u=1,v=0;a=mod(a,m);while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1,"inverse");return mod(u,m)}
function canon(c,d){let k=1024;for(let u=1;u<32;u+=2)k=Math.min(k,32*mod(c*u,32)+mod(d*u,32));return k}
const P=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(i>>5,i%32)))].sort((a,b)=>a-b);
const vec=[-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1];
const I=new Map(P.map((x,i)=>[x,vec[i]])),tab=Array.from({length:1024},(_,i)=>I.get(canon(i>>5,i%32))||0);
function sym(a,b){a=mod(a,b);let g=gcd(a,b);a/=g;b/=g;let k0=1,k1=0,out=0,s=1;while(b){let q=Math.floor(a/b),k=q*k1+k0;out+=tab[32*((s*k)&31)+(k1&31)];[a,b]=[b,a%b];[k0,k1]=[k1,k];s=-s}return out}
function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
const chi=Array.from({length:136},(_,u)=>u).filter(u=>gcd(u,136)===1).map(u=>[u,jac(136,u)]);
function twist(a,b){let r=0;for(let [u,v] of chi)r+=v*sym(a*136+u*b,b*136);return r}
ok(twist(0,1)===0&&sym(0,1)===1,"symbol normal");
let rows=[];
for(let p of [5,13,29,37,41,53,61]){
let ap=0;for(let x=0;x<p;x++){let v=mod(x*x*x-1156*x,p);if(v)ap-=pow(v,(p-1)/2,p)===1?1:-1}
let M=p*p,U=0,L=0,C=0;for(let a=1;a<M;a++)if(a%p){let q=(pow(a,p-1,M)-1)/p;ok(Number.isInteger(q),"q integer");let B=twist(a,M);U=mod(U+B*q*q,p);L=mod(L+B*q,p);C=mod(C+B,p)}
ok(L===0&&C===0,"lower moments");let c2=mod(U*inv(2*ap*ap,p),p);
rows.push({p,ap,U,c2});
}
ok(JSON.stringify(rows.map(r=>r.c2))==="[3,8,23,35,18,5,0]","coefficient regression");return rows
}
function compare(h,s1,s2,s3){
const ck=(b,s)=>{if(!b)throw Error(s)},mod=(a,p)=>(a%p+p)%p;
function inv(a,m){let b=m,u=1,v=0;a=mod(a,m);while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1,"inverse");return mod(u,m)}
let entries=[...(s1+"\n"+s2).matchAll(/^(\d+) ord a_p=(-?\d+) c0=(\d+) c1=(\d+) c2=(\d+)/gm)].map(x=>({p:+x[1],ap:+x[2],c0:+x[3],c1:+x[4],c2:+x[5]}));ck(entries.length===146&&new Set(entries.map(r=>r.p)).size===146,"coverage");
const high=[...s3.matchAll(/^(\d+) ord a_p=(-?\d+)  mod p\^2: c0=(\d+) c1=(\d+) c2=(\d+)  v\(c2\)=(\d+)/gm)].map(x=>({p:+x[1],ap:+x[2],c2:+x[5],v:+x[6]}));
let results=h.rows.map(r=>{let {p,ap,c2,c0,c1}=entries.find(x=>x.p===r.p);ck(p+1-r.N===ap&&c0===0&&c1===0,"trace/moments");let d=r.det,v=d%p===0?1:0;ck(d%(p*p)!==0,"height precision");let a=c2;if(v){let e=high.find(x=>x.p===p);ck(e&&e.v===1&&e.c2%p===0,"analytic precision");a=e.c2/p;d/=p}let lhs=mod(a*ap*ap,p),rhs=mod(64*mod((ap-1)**2,p)*mod(d,p),p);ck(lhs===rhs&&lhs!==0,"relative residue");return {p,ap,v,lhs,rhs}});
ck(results.length===146&&results.filter(x=>x.v).map(x=>x.p).join()==="61","exceptional prime");
let extra=high.filter(x=>x.v===0).map(e=>{let p=e.p,m=p*p,r=h.rows.find(r=>r.p===p),alpha=-1;for(let a=mod(e.ap,p);a<m;a+=p)if(mod(a*a-e.ap*a+p,m)===0)alpha=a;ck(alpha>=0,"alpha");let factor=mod(1-inv(alpha,m),m),log=mod(1-p*inv(2,m),m);let pred=mod(64*factor*factor,m);pred=mod(pred*mod(inv(log,m)**2,m),m);pred=mod(pred*(r.det%m),m);ck(pred===e.c2,"second digit");return {p,alpha,modulus:m,actual:e.c2,predicted:pred}});
return {results,extra}
}
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const independentMomentReplay=moments();
const c=compare(JSON.parse(read('./string-fast-height-check.json')),read('./heat-sha-primary-census/res1000.txt'),read('./heat-sha-primary-census/res2000.txt'),read('./heat-sha-primary-census/cert2-out.txt'));
console.log(JSON.stringify({status:'PASS_EXACT_RELATIVE_RESIDUES',independentMomentReplay,relativeChecks:c.results.length,secondDigitChecks:c.extra,relativeRows:c.results},null,2));

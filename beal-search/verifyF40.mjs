import {readFileSync} from 'node:fs';
function auditF40(data){
const mod=(a,l)=>(a%l+l)%l;
function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function factors(n){let out=[];for(let i=2;i*i<=n;i++)if(n%i===0){out.push(i);while(n%i===0)n/=i;}if(n>1)out.push(n);return out;}
const witnesses={5:[16741,17981,18911,19841,20771,21701,23251,23561],7:[14323,19531,20399,21701,23003,26041,28211,29947],13:[16927],19:[12959],43:[13331],47:[20399],53:[19717],61:[18911],67:[20771],71:[17609,39619,44021],73:[36209,49787],79:[29389,73471],97:[18043]};
let results=[],pointChecks=0,ratios=0,characterChecks=0,subgroupChecks=0;
for(const row of data.rows.filter(r=>r.remaining)){
 const q=row.q,W=q*(q-1),p=31;
 let pairs=row.branches.flatMap(b=>b.pairs);if(row.branches.some(b=>b.pairs.length&&b.leg!==2))throw Error("leg");
 if(pairs.length!==row.remaining||new Set(pairs).size!==pairs.length)throw Error("prior tuples");
 const steps=[];
 for(const l of witnesses[q]){
 if(!prime(l)||l<=data.bound||(l-1)%(2*p*q))throw Error("auxiliary prime");
 const sq=new Int8Array(l);for(let x=1;x<l;x++)sq[x*x%l]=1;for(let x=1;x<l;x++)if(!sq[x])sq[x]=-1;
 const f=new Int8Array(l);for(let x=0;x<l;x++)f[x]=sq[x]*sq[(x+1)%l];
 let ref=0;for(let x=0;x<l;x++)ref-=f[x]*sq[(x+32)%l];pointChecks++;
 if([l+1,-l-1].some(t=>mod(t-ref,q)===0))throw Error("not forced good");
 if(ref*ref>4*l||mod(ref-l-1,4))throw Error("reference trace");
 const cp=u=>pow(u,(l-1)/p,l),cq=u=>pow(u,(l-1)/q,l),c2p=cp(2),c2q=cq(2),c31=cq(31);
 const targets=new Map();for(let z of pairs){let ep=Math.floor(z/W),id=z%W,e=Math.floor(id/(q-1)),t=id%(q-1)+1;let key=pow(c2p,mod(-ep,p),l)+","+mod(pow(c31,t,l)*pow(c2q,mod(-e,q),l),l)+","+pow(c2q,mod(-e,q),l);if(!targets.has(key))targets.set(key,[]);targets.get(key).push(z);}
 // Independent character enumeration by primitive root and discrete logarithm.
 const fac=factors(l-1);let g=2;while(fac.some(d=>pow(g,(l-1)/d,l)===1))g++;
 let logs=new Int32Array(l).fill(-1),v=1;for(let j=0;j<l-1;j++){if(logs[v]!==-1)throw Error("primitive root cycle");logs[v]=j;v=v*g%l;}
 if(v!==1||logs.slice(1).some(x=>x<0))throw Error("log coverage");
 const pp=Array.from({length:p},(_,j)=>pow(g,j*(l-1)/p,l)),qq=Array.from({length:q},(_,j)=>pow(g,j*(l-1)/q,l));
 const keys=new Map();for(let u=1;u<l-1;u++){let key=cp(u)+","+cq(u)+","+cq(u+1),ind=pp[logs[u]%p]+","+qq[logs[u]%q]+","+qq[logs[u+1]%q];if(key!==ind)throw Error("character mismatch");characterChecks++;if(targets.has(key)){if(!keys.has(key))keys.set(key,[]);keys.get(key).push(u);}}
 // For each target, independently construct the ratio coset by CRT on logs.
 let accepted=new Set(),tables=[];
 for(const [key,zs] of targets){let [a,b,c]=key.split(",").map(Number),i=pp.indexOf(a),j=qq.indexOf(b),k=qq.indexOf(c);
 if(i<0||j<0||k<0)throw Error("target outside character image");
 let j0=i;while(j0%q!==j)j0+=p;let list=[];for(let j1=j0;j1<l-1;j1+=p*q){let u=pow(g,j1,l);if(u!==l-1&&logs[u+1]%q===k)list.push(u);}
 list.sort((a,b)=>a-b);let other=keys.get(key)||[];if(JSON.stringify(list)!==JSON.stringify(other))throw Error("coset coverage");subgroupChecks++;
 let table=[];for(const u of list){let a=0,points=1;for(let x=0;x<l;x++){let k=x>=u?x-u:x-u+l;let s=f[x]*sq[k];a-=s;points+=1+s;}if(a!==l+1-points||a*a>4*l||mod(a-l-1,4))throw Error("trace bound");pointChecks++;ratios++;let ok=[a,-a].some(t=>mod(t-ref,q)===0);table.push({u,a,ok});if(ok)accepted.add(key);}
 tables.push({key,tuples:zs,table});
 }
 const before=pairs.length;pairs=[...accepted].flatMap(k=>targets.get(k)).sort((a,b)=>a-b);steps.push({l,ref,primitiveRoot:g,before,after:pairs.length,tables});
 if(!pairs.length)break;
 }
 results.push({q,initial:row.remaining,remaining:pairs.length,pairs,steps});
}
const excluded=results.filter(x=>!x.remaining).map(x=>x.q);
if(JSON.stringify(excluded)!=="[13,19,43,47,53,61,67,71,73,79,97]"||results.find(x=>x.q===5).remaining!==9||results.find(x=>x.q===7).remaining!==1)throw Error("F40 reproduction");
return {status:"PASS",results,pointChecks,ratios,characterChecks,subgroupChecks,excluded,totalExcluded:data.totalExcluded+excluded.length,remainingPairs:data.remainingPairs-excluded.length};
}
const data=JSON.parse(readFileSync(new URL('./results/fermatF39.json',import.meta.url),'utf8'));
console.log(JSON.stringify(auditF40(data),null,2));

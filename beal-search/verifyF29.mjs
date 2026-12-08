import {readFileSync} from 'node:fs';
function auditF29(data){
const mod=(a,p)=>(a%p+p)%p;
function pow(a,n,p){let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
function rref(A,n,p){let a=A.map(r=>r.map(x=>mod(x,p))),h=0,piv=[];for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=pow(a[h][j],p-2,p);for(let t=j;t<n;t++)a[h][t]=mod(a[h][t]*u,p);for(let k=0;k<a.length;k++)if(k!==h&&a[k][j]){let v=a[k][j];for(let t=j;t<n;t++)a[k][t]=mod(a[k][t]-v*a[h][t],p);}piv.push(j);h++;}return {rows:a.slice(0,h),piv};}
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
function series(p,N){const h=(p-3)/2,d=p-2,one=Array(N).fill(0);one[0]=1;
function mul(a,b){let r=Array(N).fill(0);for(let i=0;i<N;i++)if(a[i])for(let j=0;j<N-i;j++)if(b[j])r[i+j]=mod(r[i+j]+a[i]*b[j],p);return r;}
let sig=Array(N).fill(0);for(let i=1;i<N;i++)for(let j=i;j<N;j+=i)sig[j]+=i;
let A=one.slice(),C=one.slice();for(let n=1;n<N;n++){A[n]=mod(24*(sig[n]-(n%2?0:2*sig[n/2])),p);C[n]=mod(12*(sig[n]-(n%3?0:3*sig[n/3])),p);}
let P=one.map((_,i)=>i%3?0:A[i/3]),inv=pow(24,p-2,p),Q=A.map((x,i)=>mod((x-P[i])*inv,p)),R=C.map((x,i)=>mod((x-P[i]-12*Q[i])*inv,p));
let D=Array(N).fill(0);D[1]=1;for(let n=1;n<N;n++){let e=2*(1+(n%2===0)+(n%3===0)+(n%6===0));for(let i=0;i<e;i++)for(let j=N-1;j>=n;j--)D[j]=mod(D[j]-D[j-n],p);}
const powers=(a,n)=>{let r=[one];for(let j=1;j<=n;j++)r.push(mul(r.at(-1),a));return r;};
let PP=powers(P,h),RR=powers(R,h);return Array.from({length:d},(_,j)=>{let b=j%2,c=Math.floor(j/2),a=h-b-c;return mul(D,mul(PP[a],b?mul(Q,RR[c]):RR[c]));});}
function trace(u,l,sq){let s=0,n=1;for(let x=0;x<l;x++){let v=mod(x*(x-u)*(x+1),l);s+=v===0?0:pow(v,(l-1)/2,l)===1?1:-1;n+=sq[v];}if(-s!==l+1-n)throw Error("point count");return -s;}
function coefficientProfiles(p){let cs=[],n=p*p,Fq=u=>mod((pow(u,p-1,n)-1)/p,p);
for(let v=1;v<p;v++)for(let w=1;w<p;w++)for(let mp of [1,2])for(let s=0;s<p;s++)for(let ep of (s?[1,2]:[0])){
 let other=mp===1?2:1,co=mod(pow(3,other===1?v:0,n)*pow(2,ep===other?s:0,n),n);
 if(Fq(co))continue;cs.push({v,w,mp,s,ep});
}return cs;}
function coefficient(c,p,l){return [mod(pow(3,c.v,l)*pow(p,c.mp===1?c.w:0,l)*pow(2,c.ep===1?c.s:0,l),l),mod(pow(p,c.mp===2?c.w:0,l)*pow(2,c.ep===2?c.s:0,l),l)];}
let results=[],pointChecks=0,coeffChecks=0,profileChecks=0,u2Checks=0;
for(const row of data.results.filter(x=>!x.excluded)){
 const p=row.p,d=row.dimension,ells=Array.from({length:Math.floor(600/p)},(_,i)=>(i+1)*p+1).filter(prime),F=series(p,Math.max(...ells,2*(d+1),23)+1);let profiles=[];
 for(let j=0;j<d;j++)if(F[j].slice(0,j+1).some(Boolean)||F[j][j+1]!==1)throw Error("basis");
 // U2 matrix from first d coefficients, with one extra coefficient.
 let U2=Array.from({length:d},()=>Array(d).fill(0));
 for(let j=0;j<d;j++){let c=Array.from({length:d+1},(_,i)=>F[j][2*(i+1)]);for(let i=0;i<d;i++){let x=c[i];U2[i][j]=x;for(let t=i;t<=d;t++)c[t]=mod(c[t]-x*F[i][t+1],p);}if(c.some(Boolean))throw Error("U2 coefficient");u2Checks++;}
 for(const a of row.remaining){
 let eq=row.steps.flatMap((s,i)=>s.matrix.map((r,j)=>r.map((v,k)=>v-(j===k?a[i]:0))));
 let rr=rref([...eq.map(r=>[...r,0]),[1,...Array(d-1).fill(0),1]],d+1,p);
 if(rr.piv.includes(d)){profiles.push({a,emptyNormalized:true,remaining:0,afterU2:0});continue;}
 let x=Array(d).fill(0),basis=[];rr.piv.forEach((j,i)=>x[j]=rr.rows[i][d]);for(let j=0;j<d;j++)if(!rr.piv.includes(j)){let v=Array(d).fill(0);v[j]=1;rr.piv.forEach((k,i)=>v[k]=mod(-rr.rows[i][j],p));basis.push(v);}
 let evalAt=l=>{let dot=v=>mod(v.reduce((s,z,i)=>s+z*F[i][l],0),p);return basis.some(v=>dot(v))?null:dot(x);};
 for(let i=0;i<row.steps.length;i++){if(evalAt(row.steps[i].l)!==a[i])throw Error("profile mismatch");profileChecks++;}
 let cs=coefficientProfiles(p),steps=[],initial=cs.length;
 for(const l of ells){let target=evalAt(l);if(target===null)continue;if([l+1,-l-1].some(t=>mod(t-target,p)===0))continue;
 let chi=x=>pow(x,(l-1)/p,l),sq=Array(l).fill(0);for(let y=0;y<l;y++)sq[y*y%l]++;
 let pairs=new Set();for(let u=1;u<l;u++){if(u===l-1)continue;let t=trace(u,l,sq);pointChecks++;if([t,-t].some(z=>mod(z-target,p)===0))pairs.add(chi(u)+","+chi(u+1));}
 // Independently enumerate H-cosets via a representative ratio of coefficient powers.
 let H=new Set(Array.from({length:l-1},(_,i)=>pow(i+1,p,l)));
 const cache=new Map();
 cs=cs.filter(c=>{let [A,B]=coefficient(c,p,l),key=chi(A)+","+chi(B),v=pairs.has(key);
 if(!cache.has(key)){let possible=false;for(let h of H){let u=mod(A*h,l);if(u===l-1)continue;if(!H.has(mod((u+1)*pow(B,l-2,l),l)))continue;
 let t=trace(u,l,sq);pointChecks++;if([t,-t].some(z=>mod(z-target,p)===0)){possible=true;break;}}
 cache.set(key,possible);}
 if(v!==cache.get(key))throw Error("coset audit");coeffChecks++;return v;});
 steps.push({l,target,possiblePairs:pairs.size,remaining:cs.length});if(!cs.length)break;
 }
 // For e>=5, if e=4 mod p, E[p] is unramified at 2 and its trace there is +/-3.
 // Minimal level 3: 2-stabilization roots of X^2 - (+/-3)X + 2.
 // Otherwise level 6: U2=+/-1. All possible roots here lie in F_p.
 let actualU2=Array.from({length:p},(_,i)=>i).filter(t=>{let A=[...eq,...U2.map((r,j)=>r.map((v,k)=>v-(j===k?t:0)))];return rref(A,d,p).piv.length<d;});
 let allowedOld=[...new Set([1,2,p-1,p-2])],allowedNew=[1,p-1];
 let after=cs.filter(c=>actualU2.some(t=>(c.s===4?allowedOld:allowedNew).includes(t)));
 profiles.push({a,initial,steps,remaining:cs.length,coefficients:cs,U2,actualU2,afterU2:after.length,afterCoefficients:after});
 }
 results.push({p,profiles,remaining:profiles.reduce((s,x)=>s+x.remaining,0),afterU2:profiles.reduce((s,x)=>s+x.afterU2,0)});
}
if(JSON.stringify(results.filter(x=>x.afterU2).map(x=>[x.p,x.afterU2]))!==JSON.stringify([[5,1],[17,1]]))throw Error("unexpected surviving profiles");
return {status:"PASS",auxiliaryPrimeBound:600,results,pointChecks,coeffChecks,profileChecks,u2Checks,excludedForEAtLeast4:results.filter(x=>!x.remaining).map(x=>x.p).concat(31).sort((a,b)=>a-b),excludedForEAtLeast5:results.filter(x=>!x.afterU2).map(x=>x.p).concat(31).sort((a,b)=>a-b)};
}
const data=JSON.parse(readFileSync(new URL('./results/fermatF28.json',import.meta.url),'utf8'));
console.log(JSON.stringify(auditF29(data),null,2));

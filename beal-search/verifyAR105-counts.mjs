function check105(d){
 const p=98473,xs=[47697,69744,79505],z=43855;
 const m=x=>((x%p)+p)%p,m11=x=>((x%11)+11)%11,assert=(a,b)=>{if(!a)throw Error(b)};
 function pow(a,n){a=m(a);let v=1;for(;n;n=Math.floor(n/2),a=m(a*a))if(n%2)v=m(v*a);return v}
 const eta=new Int8Array(p);eta.fill(-1);eta[0]=0;for(let i=1;i<p;i++)eta[i*i%p]=1;
 const logs=new Map(Array.from({length:11},(_,i)=>[pow(z,i),i]));const chi=Array(p).fill(0);for(let i=1;i<p;i++)chi[i]=pow(i,(p-1)/11);
 const es=xs.map(x=>m(1-4*x+2*m(x*x)));assert(es.every(e=>chi[e]===1),"epsilon");
 function determinant(A){let den=1n,sign=1n;for(let i=0;i<A.length-1;i++){let k=i;while(k<A.length&&A[k][i]===0n)k++;if(k===A.length)return 0n;if(k!==i){[A[k],A[i]]=[A[i],A[k]];sign=-sign}let c=A[i][i];for(let j=i+1;j<A.length;j++)for(let l=i+1;l<A.length;l++){let n=A[j][l]*c-A[j][i]*A[i][l];assert(n%den===0n,"Bareiss");A[j][l]=n/den}den=c}return sign*A[A.length-1][A.length-1]}
 const orders=[];
 for(const e of es){let a=m(12*pow(e,p-2)),c=m(3*pow(a,10)),s=Array(11).fill(0);s[0]=1;for(let t=1;t<p;t++)s[logs.get(chi[t])]+=eta[m(t-c)];const A=Array.from({length:10},(_,i)=>Array.from({length:10},(_,j)=>BigInt(s[(i-j+11)%11]-s[(10-j+11)%11])));let N=determinant(A);assert(N===9214226505370399939558913n,"order");orders.push(String(N))}
 const regular=[],singular=[];for(let t=0;t<=p;t++){let w=xs.map(x=>t===p?x:m(x*m(t+x)));let c=w.filter(v=>v!==0).map(v=>chi[v]);if(new Set(c).size!==1)continue;if(c.length===3)regular.push(t);else{assert(c.length===2,"singular");singular.push(t)}}
 assert(JSON.stringify(regular)===JSON.stringify(d.rows.map(r=>r.t)),"parameter census");assert(JSON.stringify(singular)===JSON.stringify(d.summary.singular),"singular census");
 let counts=new Map(),fixed=[];
 for(const r of d.rows){assert(r.ok&&r.S.every(s=>s===r.S[0]),"constant second");const S=r.S[0];let g=counts.get(S)||new Map();counts.set(S,g);let hist=new Map();
  for(let i=0;i<11;i++)for(let j=0;j<11;j++){const v=[m11(r.T[0]-S*i),m11(r.T[1]-S*j),m11(r.T[2]+S*(i+j))],key=[m11(v[0]-v[1]),m11(v[0]+v[1]+v[2])].join(",");hist.set(key,(hist.get(key)||0)+1);g.set(key,(g.get(key)||0)+1)}
  assert(hist.size===Object.keys(r.labels).length&&[...hist].every(([k,n])=>n===r.labels[k]),"fiber labels");
  if(S===9){assert(hist.get("2,9")===11,"fixed label");fixed.push({t:r.t,baseU:r.us,delta:m11(5*(r.T[0]-r.T[1]-2))})}
 }
 const known=fixed.find(r=>r.t===p-2);assert(known.delta===0&&known.baseU.every(u=>u===1),"known");
 let cap=0;for(const [s,g] of counts){let n=s===9?g.get("2,9"):Math.max(...g.values());cap+=n}
 assert(regular.length===806&&singular.length===3&&fixed.length===78&&cap===9592,"summary");
 return {status:"PASS",orders,regular:regular.length,singular:singular.length,projectivePoints:regular.length*121+singular.length*11,regularDiskCap:cap,allDiskCap:cap+singular.length*11,fixed};
}
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(process.argv[2]||new URL('./ar105-regular-sieve.json',import.meta.url),'utf8'));
const r=check105(d);console.log(JSON.stringify({...r,fixed:r.fixed.length},null,2));

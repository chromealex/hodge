import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
function compute(s23,s47){
 const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,m)=>((x%m)+m)%m;
 function pow(a,e,m){let r=1;for(a=mod(a,m);e;e=Math.floor(e/2),a=a*a%m)if(e%2)r=r*a%m;return r}
 function inv(a,m){for(let x=1;x<m;x++)if(mod(a*x,m)===1)return x;throw Error("nonunit")}
 const w=s23.baseWeights;assert(w.length===48&&w[0]===1,"weights");
 const lookup=Array.from({length:32},(_,c)=>Array.from({length:32},(_,d)=>d%2?w[mod(c*inv(d,32),32)]:c%2?w[32+mod(d*inv(c,32),32)/2]:0));
 function sym(a,b){let r=mod(a,b),s=b,k0=1,k1=0,sign=1,z=0;while(s){const q=Math.floor(r/s),k=q*k1+k0;z+=lookup[mod(sign*k1,32)][k%32];[k0,k1]=[k1,k];[r,s]=[s,r-q*s];sign=-sign}return z}
 function chars(n){let r=n,ps=[];for(let p=2;p*p<=r;p++)if(r%p===0){r/=p;assert(r%p!==0,"n squarefree");ps.push(p)}if(r>1)ps.push(r);const D=n%4===1?n:4*n, m=n%2?n:n/2;const tables=ps.filter(p=>p!==2).map(p=>{const t=new Int8Array(p);t.fill(-1);t[0]=0;for(let a=1;a<p;a++)t[a*a%p]=1;return [p,t]});const rows=[];for(let a=0;a<D;a++){let e=1;if(D%2===0){if(a%2===0)continue;if(m%4===3&&a%4===3)e=-e;if(n%2===0&&[3,5].includes(a%8))e=-e}for(const [p,t] of tables){e*=t[a%p];if(!e)break}if(e)rows.push([a,e])}return {D,rows}}
 function jet(n){const p=5,{D,rows}=chars(n);const twist=(a,b)=>rows.reduce((z,[r,c])=>z+c*sym(a*D+r*b,b*D),0);let N=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(y*y-x*x*x+n*n*x,p)===0)N++;const ap=6-N,alpha=mod(ap,p),ainv=inv(alpha,p);assert(N%5!==0,"nonanomalous");const es=new Map(Array.from({length:5},(_,e)=>[pow(6,4*e,25),e]));let out=[0,0,0];for(let a=1;a<25;a++)if(a%5){let e=es.get(pow(a,4,25));assert(e!==undefined,"exponent");const mu=mod(pow(ainv,2,5)*twist(a,25)-pow(ainv,3,5)*twist(a,5),5);[1,e,e*(e-1)/2].forEach((v,j)=>out[j]=mod(out[j]+v*mu,5))}const center=twist(0,1);assert(out[0]===mod((1-ainv)**2*center,5),"mass");return {n,p,D,pointCount:N,ap,center,coefficients:out}}
 function samples(p){const M=p**3,s=p-1;return [[4,0],[3,1],[2,2]].map(([u,v])=>{const k=1+s*u,l=s*v,X=mod(pow(1+p,s*u,M)-1,M),Y=mod(pow(inv(1+p,M),s*v,M)-1,M);assert(k>l&&k+l===1+4*s,"critical weights");return {k,l,X,Y,a:mod(X/p,p),b:mod(Y/p,p)}})}
 function recover(p,vals){const rows=samples(p),m=p*p*p;assert(vals.length===3&&vals.every(x=>Number.isSafeInteger(x)&&x>=0&&x<m&&x%(p*p)===0),"need three residues divisible by p^2");const mat=rows.map(({a,b},i)=>[mod(a*a,p),mod(a*b,p),mod(b*b,p),vals[i]/(p*p)]);for(let j=0;j<3;j++){let i=mat.findIndex((r,i)=>i>=j&&r[j]!==0);assert(i>=j,"matrix singular");[mat[j],mat[i]]=[mat[i],mat[j]];mat[j]=mat[j].map(x=>mod(x*inv(mat[j][j],p),p));for(let i=0;i<3;i++)if(i!==j){const t=mat[i][j];mat[i]=mat[i].map((x,k)=>mod(x-t*mat[j][k],p))}}return mat.map(r=>r[3])}
 const controls=[];
 for(const p of [5,13,17,29,37]){
  const M=p**3,ss=samples(p);let tested=0,anisotropic=0;
  // All quadratic forms at p<=17; deterministic subset at larger primes.
  const limit=p<=17?p:7;
  for(let A=0;A<limit;A++)for(let B=0;B<limit;B++)for(let C=0;C<limit;C++){
   const unit=2;
   const vals=ss.map(({X,Y})=>mod(unit*(A*X*X+B*X*Y+C*Y*Y+3*pow(X,3,M)+7*X*Y*Y),M));
   const out=recover(p,vals);assert(out.join()===[A,B,C].map(x=>mod(unit*x,p)).join(),"quadratic recovery");tested++;
   const roots=[[1,0],...Array.from({length:p},(_,a)=>[a,1])].filter(([a,b])=>mod(out[0]*a*a+out[1]*a*b+out[2]*b*b,p)===0);
   if(!roots.length)anisotropic++;
  }
  controls.push({p,samples:ss,quadraticFormsTested:tested,anisotropic});
 }
 let rejects=0;try{recover(5,[1,0,0])}catch{rejects++}assert(rejects===1,"must reject lower-term contamination when visible");
 const check34=jet(34);assert(check34.coefficients.join()==="0,0,3"&&check34.center===0,"E34 regression");
 const candidates=s47.rows.filter(r=>r.rank===1&&r.n%5!==0&&r.certificate?.upper===2).sort((a,b)=>a.n-b.n).slice(0,12);
 const targets=candidates.map(r=>({...jet(r.n),priorRankLower:r.rank,priorRankUpper:r.certificate.upper,priorAnalytic:r.analytic!==null,knownPoint:r.points[0]}));
 const eligible=targets.filter(r=>r.center===0&&r.coefficients[0]===0&&r.coefficients[1]===0&&r.coefficients[2]!==0);
 return {controls,control34:check34,invalidInputsRejected:rejects,targets,eligibleCount:eligible.length,eligible:eligible.map(r=>r.n),actualTwoVariableKatzValuesComputed:0,newRankEqualities:0,tests:"PASS"};
}
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const result=compute(read("stage23.json"),read("stage47.json"));
assert.deepEqual(result,read("theory-stage22-results.json"));
console.log(JSON.stringify(result,null,2));

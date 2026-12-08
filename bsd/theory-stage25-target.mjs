import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
function run(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const n=10011,primes=[3,47,71];
 function compute(M){
 const mod=(a,m=M)=>((a%m)+m)%m;
 const trim=a=>{while(a.length>1&&a.at(-1)===0)a.pop();return a};
 const plus=(a,b,s=1)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+s*(b[i]||0))));
 const scale=(a,c)=>trim(a.map(x=>mod(x*mod(c))));
 function mul(a,b){const r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])r[i+j]+=a[i]*b[j];return trim(r.map(x=>mod(x)))}
 const sq=a=>mul(a,a),cube=a=>mul(sq(a),a);
 function inv(a){let r=M,s=mod(a),x=0,y=1;while(s){const q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}assert(r===1,"unit");return mod(x)}
 const n2=mod(n*n),n4=mod(n2*n2),n6=mod(n4*n2),y2=[0,mod(-n2),0,1],w4=scale(sq(y2),16);
 const polys=new Map([[0,[0]],[1,[1]],[2,[1]],[3,[mod(-n4),0,mod(-6*n2),0,3]],[4,scale([n6,0,mod(-5*n4),0,mod(-5*n2),0,1],2)]]);
 function A(k){
 if(polys.has(k))return polys.get(k);
 const m=Math.floor(k/2);let a;
 if(k%2){let u=mul(A(m+2),cube(A(m))),v=mul(A(m-1),cube(A(m+1)));if(m%2===0)u=mul(w4,u);else v=mul(w4,v);a=plus(u,v,-1)}
 else a=mul(A(m),plus(mul(A(m+2),sq(A(m-1))),mul(A(m-2),sq(A(m+1))),-1));
 const deg=k%2?(k*k-1)/2:(k*k-4)/2,lc=k%2?k:k/2;
 assert(a.length-1===deg&&a.at(-1)===mod(lc),"division polynomial degree/leading "+k);polys.set(k,a);return a;
 }
 const outputs=[];
 for(const q of primes){
 const p=scale(A(q),inv(q));assert(p.length===(q*q+1)/2&&p.at(-1)===1,"monic");assert(p.every((v,j)=>j%2===0||v===0),"parity");
 // Frob order is calculated on the full Gaussian residue field, independently.
 const mulG=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1],q),mod(a[0]*b[1]+a[1]*b[0],q)];
 let g=[1,0],ord=0,minusAt=0;do{g=mulG(g,[-1,-2]);ord++;if(g[0]===q-1&&g[1]===0)minusAt=ord;assert(ord<=q*q-1,"order bound")}while(g[0]!==1||g[1]!==0);
 assert(minusAt*2===ord,"half order");
 const d=p.length-1;assert(d%minusAt===0,"factor degree");
 const powers=[mod(d)];for(let k=1;k<d;k++){let s=k*p[d-k];for(let j=1;j<k;j++)s+=p[d-j]*powers[k-j];powers.push(mod(-s))}
 // Exact trace of x powers for the full coordinate algebra, via Newton identities.
 // Independently check first 12 using formal reciprocal polynomial logarithmic derivative.
 const r=[1];for(let k=1;k<=Math.min(d-1,12);k++){let v=0;for(let j=1;j<=k;j++)v+=p[d-j]*r[k-j];r.push(mod(-v));let tr=0;for(let j=1;j<=k;j++)tr-=j*p[d-j]*r[k-j];assert(mod(tr)===powers[k],"trace check")}
 assert(powers.every((v,j)=>j%2===0||v===0),"odd trace");
 outputs.push({prime:q,xPolynomialDegree:d,fullCoordinateAlgebraDegree:2*d,frobeniusOrder:ord,xFactorDegree:minusAt,numberOfXFactors:d/minusAt,monicPolynomial:p,fullCoordinateTraceBasis:powers.map(v=>mod(2*v))});
 }
 return {modulus:M,outputs,divisionPolynomialsComputed:polys.size};
 }
 const a=compute(3125),b=compute(15625);
 for(let j=0;j<primes.length;j++){let x=a.outputs[j],y=b.outputs[j];assert(x.monicPolynomial.every((v,k)=>v===y.monicPolynomial[k]%3125),"polynomial precision");assert(x.fullCoordinateTraceBasis.every((v,k)=>v===y.fullCoordinateTraceBasis[k]%3125),"trace precision")}
 return {target:n,p:5,precisions:[a,b],actualTargetKatzValuesComputed:0,tests:"PASS"};
}
const result=run();
assert.deepEqual(result,JSON.parse(readFileSync(new URL("theory-stage25-target.json",import.meta.url),"utf8")));
console.log(JSON.stringify({target:result.target,precisions:result.precisions.map(r=>({modulus:r.modulus,outputs:r.outputs.map(({monicPolynomial,fullCoordinateTraceBasis,...v})=>({...v,coefficientCount:monicPolynomial.length,traceBasisLength:fullCoordinateTraceBasis.length}))})),tests:result.tests},null,2));

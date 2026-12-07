import {certificate} from "./bsd.mjs";

function ck(x,m){if(!x)throw Error(m)}

function trim(a){while(a.length>1&&a[a.length-1]===0n)a.pop();return a}

function plus(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n)))}

function neg(a){return a.map(x=>-x)}

function minus(a,b){return plus(a,neg(b))}

function mul(a,b){const r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return trim(r)}

function pow(a,n){let r=[1n];while(n--)r=mul(r,a);return r}

function derivative(a){return trim(a.length===1?[0n]:a.slice(1).map((v,i)=>BigInt(i+1)*v))}

function val(a,t){let v=0n;for(let i=a.length-1;i>=0;i--)v=v*t+a[i];return v}

function equal(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i])}

function vp(x,p){ck(x!==0n,"zero valuation");if(x<0n)x=-x;let k=0;while(x%p===0n){x/=p;k++}return k}

function gf2(rows){const basis=new Map();for(let x of rows){while(x){const i=x.toString(2).length-1;if(basis.has(i))x^=basis.get(i);else{basis.set(i,x);break}}}return basis.size}

function xMask(x){return (x<0n?1n:0n)|[2n,3n,5n].reduce((a,p,i)=>a|(BigInt(vp(x,p)%2)<<BigInt(i+1)),0n)}

function run(certificate){
 const q=[1n,1n,1n],r1=[1n,2n],r2=[-1n,0n,1n],F=mul(r1,minus(pow(r1,2),pow(q,2))),D=mul(q,F);
 ck(equal(F,mul(r2,minus(pow(r2,2),pow(q,2)))),"shared horizontal line identity");
 ck(equal(F,[[0n,1n],[1n,-1n],[1n,1n],[2n,1n],r1].reduce(mul,[1n])),"factored F");
 const X=[mul(F,r1),mul(F,r2)],Y=pow(F,2);
 for(const x of X)ck(equal(pow(Y,2),minus(pow(x,3),mul(pow(D,2),x))),"generic elliptic point");
 const A=minus(mul(derivative(r1),q),mul(r1,derivative(q))),B=minus(mul(derivative(r2),q),mul(r2,derivative(q)));
 ck(equal(A,[1n,-2n,-2n])&&equal(B,[1n,4n,1n])&&A[0]*B[1]-A[1]*B[0]===6n,"differential independence");
 const M=7200n,t=2n,polys=[q,r1,r2,F],vals=polys.map(f=>val(f,t)),ps=[2n,3n,5n],valuations=vals.map(x=>ps.map(p=>vp(x,p)));
 for(let i=0;i<vals.length;i++)for(let j=0;j<ps.length;j++)ck(M%ps[j]**BigInt(valuations[i][j]+1)===0n,"insufficient congruence modulus");
 ck(equal(valuations.flat().map(BigInt),[0n,0n,0n,0n,0n,1n,0n,1n,0n,3n,1n,1n]),"valuation table");
 const d=val(D,t),x=X.map(f=>val(f,t)),y=val(Y,t),masks=[xMask(-d*d),xMask(d),...x.map(xMask)];
 ck(equal(masks,[1n,15n,7n,11n])&&gf2(masks)===4,"local Kummer independence");
 ck((-d)%32n===8n&&M%32n===0n,"positive root sign");
 // Positive normalized example: D=-840=-210*2^2.
 ck(d===-840n&&x[0]===-600n&&x[1]===-360n&&y===14400n,"example");
 const c=certificate(210,[["-150","1","1800"],["-90","1","1800"]]);
 ck(c.lower===2&&c.upper===2,"example rank certificate");
 // For any prime ell>5, CRT t=0 mod ell and v_ell(t)=1 ensures
 // all other polynomial factors are units: their values at t=0.
 const factors=[q,r1,[1n,-1n],[1n,1n],[2n,1n]];
 ck(equal(factors.map(f=>val(f,0n)),[1n,1n,1n,1n,2n]),"fresh-prime argument");
 return {polynomialIdentities:4,differentials:[A.map(String),B.map(String)],determinant:"6",progression:{residue:2,modulus:7200,valuationPrimes:[2,3,5],valuationTable:valuations,kummerMasks:masks.map(String),kummerRank:4,squarefreePartMod8:2},example:c,tests:"PASS"};
}

console.log(JSON.stringify(run(certificate),null,2));

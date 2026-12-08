function trim(a){while(a.length&&a.at(-1)===0n)a.pop();return a}

function mul(a,b){const r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return trim(r)}

function power(a,n){let r=[1n];while(n--)r=mul(r,a);return r}

function poly(j){const a=mul([9n,3n,1n],power([-4n,-4n,5n,3n,1n],3));a[0]+=j;a[1]-=j;return a}

function evalp(f,x){return f.reduceRight((s,c)=>s*x+c,0n)}

function shift(f,a){let r=[0n];for(let i=f.length-1;i>=0;i--){r=mul(r,[a,1n]);if(!r.length)r=[0n];r[0]+=f[i];}return r}

function val(n,p){if(!n)throw Error("zero");let k=0;while(n%p===0n){n/=p;k++}return k}

function m(a,p){return (a%p+p)%p}

function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(!(p%i))return false;return true}

function order(p){let a=1;for(let k=1;k<=12;k++){a=a*p%13;if(a===1)return k}throw Error("order")}

function splitDegrees(f,p){
 const mod=x=>m(x,p),tr=a=>{while(a.length&&!a.at(-1))a.pop();return a};
 const inv=a=>{let b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a%b];[u,v]=[v,u-q*v]}if(a!==1)throw Error("inverse");return mod(u)};
 function rem(a,b){a=tr(a.slice());b=tr(b.slice());if(!b.length)throw Error("zero polynomial");const u=inv(b.at(-1));while(a.length>=b.length){const z=mod(a.at(-1)*u),k=a.length-b.length;for(let j=0;j<b.length;j++)a[j+k]=mod(a[j+k]-z*b[j]);tr(a)}return a}
 function pmul(a,b){if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return tr(c)}
 function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a}
 const fp=f.map(c=>Number(m(c,BigInt(p)))),der=tr(fp.slice(1).map((c,i)=>mod(c*(i+1))));
 if(gcd(fp,der).length!==1)throw Error("not squarefree");
 let z=[0,1],counts=[],degrees=[];
 for(let d=1;d<=14;d++){let n=p,a=z,b=[1];while(n){if(n%2)b=rem(pmul(b,a),fp);n=Math.floor(n/2);if(n)a=rem(pmul(a,a),fp)}z=b;let w=z.slice();while(w.length<2)w.push(0);w[1]=mod(w[1]-1);const t=gcd(fp,tr(w)).length-1-counts.reduce((s,c,i)=>d%(i+1)===0?s+c*(i+1):s,0);if(t<0||t%d)throw Error("factor degree");counts.push(t/d);for(let k=0;k<t/d;k++)degrees.push(d);if(degrees.reduce((s,x)=>s+x,0)===14)break}
 if(degrees.reduce((s,x)=>s+x,0)!==14)throw Error("degree total");return degrees
}

function possible(p){if(p%13===1)return [Array(14).fill(1),[1,13]];const o=order(p);return [[1,1,...Array(12/o).fill(o)]]}

function classify(f,p){const d=splitDegrees(f,p),allowed=possible(p).some(x=>String(x)===String(d));return {p,degrees:d,allowed,condition:!allowed?"FORBIDDEN":p%13!==1?"NO_EXTRA_RESIDUE_CONDITION":d.length===14?"12V_IS_13TH_POWER":"12V_IS_NOT_13TH_POWER"}}

function generate(base,bound=5000){
 const models=base.models.map((r,i)=>{
 const f=poly(BigInt(r.j)),a=[1n,4n,-2n][i];
 if(f.map(String).reverse().join()!==r.field_polynomial_descending.join()||evalp(f,1n)!==13n)throw Error("field polynomial");
 const expected=i===0?power([-1n,1n],14):mul([-1n,1n],power([-a,1n],13));
 if(f.some((c,j)=>m(c-expected[j],13n)!==0n)||val(evalp(f,a),13n)!==1)throw Error("13 certificate");
 const s=shift(f,a);
 const local13={a:String(a),fAtA:String(evalp(f,a)),valuation:1,mod13:f.map(c=>Number(m(c,13n))),shifted:s.map(String),places:i===0?[{e:14,f:1}]:[{e:1,f:1},{e:13,f:1}],principalNorm13:true};
 const rows=[];for(let p=5;p<=bound;p++)if(p!==13&&prime(p))rows.push(classify(f,p));
 return {name:r.name,j:r.j,local13,rows};
 });
 const universal=models[0].rows.filter((r,i)=>models.every(x=>!x.rows[i].allowed)).map(r=>r.p);
 return {schema:1,bound,models,universalForbidden:universal};
}
export {generate,poly,possible,splitDegrees};

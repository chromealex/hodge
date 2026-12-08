function audit67(){
 const p=37,mod=x=>(x%p+p)%p,S=[12,-22,-11,4,11,4,1],D=[8,4,1];
 function trim(a){a=a.map(mod);while(a.length&&a.at(-1)===0)a.pop();return a}
 function sub(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)-(b[i]||0)))}
 function inv(x){for(let i=1;i<p;i++)if(mod(i*x)===1)return i;throw Error("zero inverse")}
 function mul(a,b){if(!a.length||!b.length)return [];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c)}
 function rem(a,b){a=trim(a);b=trim(b);if(!b.length)throw Error("zero divisor");while(a.length>=b.length){let c=mod(a.at(-1)*inv(b.at(-1))),k=a.length-b.length;for(let i=0;i<b.length;i++)a[i+k]=mod(a[i+k]-c*b[i]);a=trim(a)}return a}
 function gcd(a,b){a=trim(a);b=trim(b);while(b.length){let r=rem(a,b);a=b;b=r}return a.map(x=>mod(x*inv(a.at(-1))))}
 function power(a,n,f){let r=[1];while(n){if(n%2)r=rem(mul(r,a),f);a=rem(mul(a,a),f);n=Math.floor(n/2)}return r}
 const X=[0,1],f=trim(S),powers=[];let y=X;
 for(let i=1;i<=6;i++){y=power(y,p,f);powers.push(y)}
 if(sub(y,X).length)throw Error("Frobenius");
 const gs=[2,3].map(i=>gcd(f,sub(powers[i-1],X)));if(gs.some(g=>g.length!==1))throw Error("reducible");
 // Norm of delta via exact resultant Res(delta,S) with S mod delta = 36+54v.
 let r=S.slice();for(let i=r.length-1;i>=2;i--){let c=r[i];for(let j=0;j<3;j++)r[i-2+j]-=c*D[j]}
 if(r[0]!==36||r[1]!==54||r.slice(2).some(Boolean))throw Error("integer remainder");
 const norm=36*36-4*36*54+8*54*54;
 if(norm!==16848)throw Error("norm");
 const roots=Array.from({length:p},(_,i)=>i).filter(w=>mod(w*w+w+1)===0);
 const tests=roots.map(w=>{
  let alpha=mod(3*w-1),a=rem(mul([alpha],D),f),v=power(a,(p**6-1)/2,f);
  if(v.length!==1||v[0]!==p-1)throw Error("square radicand");
  let normAlpha=power([alpha],6,f)[0];let legendre=power([mod(normAlpha*norm)],(p-1)/2,f);
  if(legendre[0]!==p-1)throw Error("norm character");
  return {omega:w,alpha,radicandQuadraticCharacter:v[0],normQuadraticCharacter:legendre[0]};
 });
 const j=[-216,-13824,1536],values=j.map(a=>{let b=Math.abs(a-1728),i=0,k=0;while(b%2===0){b/=2;i++}while(b%3===0){b/=3;k++}if(b!==1)throw Error("support");return {j:a,exponent2:i,exponent3:k}});
 return {status:"PASS",prime:p,irreducibleDegree:6,frobeniusPowers:powers,gcdChecks:gs,integerRemainder:r.slice(0,2),resultant:norm,tests,modelSupport:values,additionalUniversalDirections:0};
}
process.stdout.write(JSON.stringify(audit67(),null,2)+'\n');

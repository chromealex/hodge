// AR103: exact verification of the sufficient localization criterion; not a unit search.
import assert from 'node:assert/strict';
const p=98473,xs=[47697,69744,79505],z=43855,z3=2993;
const mod=(a,q=p)=>((a%q)+q)%q;
function pow(a,n,q=p){let r=1;a=mod(a,q);for(;n;n=Math.floor(n/2),a=a*a%q)if(n%2)r=r*a%q;return r}
assert.equal(pow(z,11),1);assert.notEqual(z,1);
assert.equal(mod(z3*z3+z3+1),0);
assert.deepEqual(xs.map(x=>pow(x,3)),[5,5,5]);
const roots=[];
for(const x of xs)for(let j=1;j<=10;j++){
 const w=x*pow(z,j)%p;let r=0;
 for(let k=0;k<=10;k++)r=mod(r+pow(5,k)*pow(w,30-3*k));
 assert.equal(r,0);roots.push(w)
}
assert.equal(new Set(roots).size,30);
let u=1;
for(let j=1;j<=10;j++){
 const v=mod(1-z3*pow(z,j)),w=mod(1-pow(z3,2)*pow(z,j));
 assert(v&&w);u=u*pow(v*pow(w,p-2)%p,j)%p
}
const L=Array.from({length:11},(_,i)=>pow(z,i)).indexOf(pow(u,(p-1)/11));
assert.equal(L,7);let n=0,allowed=0;
for(let a=0;a<11;a++)for(let b=0;b<11;b++){
 const c=mod(-a-b,11);if(a===b)allowed++;
 if(!a&&!b&&!c)continue;assert(!(a===b&&b===c));n++;
}
assert.equal(n,120);assert.equal(allowed,11);
console.log(JSON.stringify({status:'PASS',distinctRoots:roots.length,abelianLog:L,nonzeroTraceZeroTriples:n,zeroLabel:allowed,conditionalExcluded:121-allowed}));

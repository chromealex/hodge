import assert from 'node:assert/strict';
const p=11,N=9,m=x=>((x%p)+p)%p;
const pow=(a,n)=>{let b=1;for(;n;n=Math.floor(n/2),a=m(a*a))if(n%2)b=m(a*b);return b};
const mul=(a,b)=>Array.from({length:N},(_,i)=>m(a.slice(0,i+1).reduce((s,x,j)=>s+x*(b[i-j]||0),0)));
const bin=(a,n)=>{let c=1;for(let i=1;i<=n;i++)c=c*(a-i+1)/i;return c};
const expected={2:[1,0,4,7,8,10,9,1,10],4:[1,0,0,0,9,4,9,7,1],6:[1,0,0,0,0,0,6,4,7],8:[1,0,0,0,0,0,0,0,2]};
for(const k of [2,4,6,8]){
 let u=Array(N).fill(0);u[0]=1;
 for(let a=1;a<11;a++){const e=pow(a,10-k);const f=Array.from({length:N},(_,i)=>i===0?2:i<=a?m(bin(a,i)):0);for(let i=0;i<e;i++)u=mul(u,f);}
 const c=u[0];u=u.map(x=>m(x*pow(c,9)));assert.deepEqual(u,expected[k]);assert(u[k]);console.log({k,coeffs:u});
}
const mod121=x=>((x%121)+121)%121;
const roots=Array.from({length:121},(_,i)=>i).filter(x=>mod121(x*x*x)===5);
assert.deepEqual(roots,[47]);const eps=mod121(1-4*47+2*47*47);
let eps10=1;for(let j=0;j<10;j++)eps10=mod121(eps10*eps);
assert.equal(eps,117);assert.equal(eps10,111);
let count=0;
function visit(k,left,c){if(k===10){if(c[1]!==0||[2,4,6,8].some(j=>c[(11-j)%10]>1+c[j]))return;
 const e=c[2]+c[4]+c[6]+c[8],H=c[6]+c[7]+c[8]+c[9],n=c.reduce((a,b)=>a+b,0);
 assert(H<=2+e);assert(n<=4+2*e);assert(Math.min(7+2*H,9+H+e)<=11+2*e);count++;return;}
 for(let i=0;i<=left;i++)visit(k+1,left-i,[...c,i]);}
visit(1,8,[0]);assert.equal(242*(11+1),2904);assert.equal(242*(13+1),3388);
console.log(JSON.stringify({status:'PASS',eps,eps10,characterDistributions:count}));

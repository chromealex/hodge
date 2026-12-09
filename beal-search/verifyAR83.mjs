import assert from 'node:assert/strict';
const p=11, mod=(x,m=p)=>((x%m)+m)%m;
const squares=new Set(Array.from({length:p-1},(_,i)=>mod((i+1)**2)));
let gl=0, zero=0, nonsplit=0, scalar=0, eigen=0, plus=0, minus=0, both=0;
for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
 const D=mod(a*d-b*c), T=mod(a+d); if(!D)continue; gl++;
 if(!T)zero++;
 const disc=mod(T*T-4*D); if(disc&&!squares.has(disc))nonsplit++;
 if(!b&&!c&&a===d)scalar++;
 const ep=mod(1-T+D)===0, em=mod(1+T+D)===0;
 plus+=+ep; minus+=+em; both+=+(ep&&em); eigen+=+(ep||em);
}
assert.deepEqual({gl,zero,nonsplit,scalar,eigen,plus,minus,both},{gl:13200,zero:1210,nonsplit:6050,scalar:10,eigen:2486,plus:1309,minus:1309,both:132});
assert.equal((zero+nonsplit+scalar)*2640,727*2*gl);
assert.equal(eigen*2*900,113*3*gl);
const prime=n=>n>=2&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d);
function trace(l){const sq=new Set(Array.from({length:l-1},(_,i)=>mod((i+1)**2,l)));let t=0;for(let x=0;x<l;x++){const y=mod(x*x*x-30*x+65,l);t-=y?(sq.has(y)?1:-1):0;}return t;}
const mul=(A,B)=>[mod(A[0]*B[0]+A[1]*B[2]),mod(A[0]*B[1]+A[1]*B[3]),mod(A[2]*B[0]+A[3]*B[2]),mod(A[2]*B[1]+A[3]*B[3])];
function projectiveOrder(l){let Q=[1,0,0,1], order=0;do {Q=mul(Q,[0,mod(-l),1,mod(trace(l))]);order++;assert(order<=1320);}while(Q[1]||Q[2]||Q[0]!==Q[3]);return order;}
assert.equal(trace(7),-1);assert.equal(trace(23),-8);const order=projectiveOrder(7);assert.equal(order,12);assert.equal(projectiveOrder(23),5);
const rows=[];for(let l=7;l<=199;l++){if(!prime(l)||l===11)continue;const t=trace(l),disc=mod(t*t-4*l);const ac=l%3===2?mod(t)===0:!squares.has(disc); // zero discriminant retained conservatively
const root=Array.from({length:l},(_,i)=>i).some(x=>mod(x*x*x-5,l)===0);const b=root&&(mod(t-l-1)===0||mod(t+l+1)===0);rows.push({l,t,ac,b});}
const forbidAll=rows.filter(r=>!r.ac&&!r.b).map(r=>r.l);
assert.deepEqual(forbidAll.slice(0,5),[17,23,29,31,37]);
console.log(JSON.stringify({status:'PASS',gl,zero,nonsplit,scalar,eigen,projectiveOrderAt7:order,projectiveOrderAt23:5,allowedSupportDensityAC:'727/2640',allowedSupportDensityB:'113/900',forbidAll,rows},null,2));

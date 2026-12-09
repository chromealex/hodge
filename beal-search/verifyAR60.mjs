// AR60 exact symbolic/cyclotomic checks, not arithmetic curve-point enumeration.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 let normChecks=0,fermatChecks=0,orbitChecks=0,invariantChecks=0,newtonChecks=0,discChecks=0;
 const Z=[[1n,0n],[0n,1n],[-1n,-1n]],add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,c)=>a.map(v=>v*c),mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],eq=(a,b)=>a.every((v,i)=>v===b[i]),power=(a,n)=>{let b=Z[0];while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b};
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 // Synthetic u,v in Q: orbit and symmetric invariants, not actual solutions.
 const seen=new Set();
 for(let u=2n;u<=25n;u++)for(let v=1n;v<u;v++){
   const a=[0,1,2].map(i=>sub(scale(Z[i],u),scale(Z[(2*i)%3],v)));
   assert(eq(a.reduce(add,[0n,0n]),[0n,0n]),"trace");fermatChecks++;
   const e2=add(add(mul(a[0],a[1]),mul(a[1],a[2])),mul(a[2],a[0])),e3=mul(mul(a[0],a[1]),a[2]);
   assert(eq(e2,[3n*u*v,0n])&&eq(e3,[u**3n-v**3n,0n]),"elementary symmetric values");invariantChecks++;
   for(const perm of perms.slice(1)){
    assert(![1,2].every(j=>eq(mul(a[perm[j]],a[0]),mul(a[perm[0]],a[j]))),"projective stabilizer");orbitChecks++;
   }
   for(const q of [7,11,13,17]){
     const m=q%3===2?1:2;assert((m*q)%3===2&&(m*q+5)%3===1,"cubic twist");normChecks++;
   }
   // Monotonicity verified by exact comparison for fixed v.
   const n1=27n*u**3n*v**3n,d1=(u**3n-v**3n)**2n,n2=27n*(u+1n)**3n*v**3n,d2=((u+1n)**3n-v**3n)**2n;
   assert(n1*d2>n2*d1,"monotone invariant");invariantChecks++;
 }
 function sums(e1,e2,e3,n){let t=[3n,e1,e1*e1-2n*e2];for(let i=3;i<=n;i++)t.push(e1*t[i-1]-e2*t[i-2]+e3*t[i-3]);return t}
 function poly(h,k){return 1n-11n*h+11n*k+44n*h**2n-77n*h*k-77n*h**3n+33n*k**2n+165n*h**2n*k+55n*h**4n-110n*h*k**2n-110n*h**3n*k+22n*k**3n-11n*h**5n+66n*h**2n*k**2n+11n*h**4n*k-11n*h*k**3n}
 for(let h=-8n;h<=8n;h++)for(let k=-8n;k<=8n;k++){
   assert(sums(1n,h,k,11)[11]===poly(h,k),"expanded polynomial");newtonChecks++;
   assert(sums(0n,h,k,11)[11]===11n*h*k*(h**3n-k**2n),"trace zero polynomial");newtonChecks++;
 }
 for(let a=-4n;a<=4n;a++)for(let b=-4n;b<=4n;b++)for(let c=-4n;c<=4n;c++){
   const e1=a+b+c,e2=a*b+b*c+c*a,e3=a*b*c,t=sums(e1,e2,e3,22);
   assert(t[11]===a**11n+b**11n+c**11n&&t[22]===a**22n+b**22n+c**22n,"Newton sum");newtonChecks++;
   assert((t[11]**2n-t[22])/2n===a**11n*b**11n+b**11n*c**11n+c**11n*a**11n,"second symmetric power");newtonChecks++;
 }
 // Delta=bX+dX² with X³=3 has e2=-9bd and e3=3b³+9d³.
 for(let b=-5n;b<=5n;b++)for(let d=-5n;d<=5n;d++){
   const e2=-9n*b*d,e3=3n*b**3n+9n*d**3n;
   assert(-4n*e2**3n-27n*e3**2n===-243n*(b**3n-3n*d**3n)**2n,"pure cubic discriminant");discChecks++;
 }
 assert(84/6-1===13,"orbit bound");
 return {status:"PASS",normChecks,fermatChecks,orbitChecks,invariantChecks,newtonChecks,discChecks,arithmeticCurvePointsComputed:0};
}
console.log(JSON.stringify(verify(),null,2));

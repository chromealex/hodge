// Exact finite-field Heisenberg identities and Weil-polynomial obstruction (not a test of global cohomology).
function verify(){
 const ck=(v,s)=>{if(!v)throw Error(s)};
 let checks=0;
 const model=[];
 for(let p of [3,5,7,11]){
 const mod=x=>(x%p+p)%p;
 const e=(v,w)=>mod(v[0]*w[1]-v[1]*w[0]);
 const add=(v,w)=>v.map((x,j)=>mod(x+w[j]));
 const n=(c,z,x)=>[mod(x[0]+e(c,x.slice(1,3))+z*x[3]),...add(x.slice(1,3),c.map(t=>t*x[3])),x[3]];
 const pair=(x,y)=>mod(x[0]*y[3]-x[3]*y[0]+e(x.slice(1,3),y.slice(1,3)));
 const eq=(x,y)=>x.every((t,j)=>t===y[j]);
 const basis=Array.from({length:4},(_,j)=>Array.from({length:4},(_,i)=>Number(i===j)));
 const vs=Array.from({length:p*p},(_,j)=>[j%p,Math.floor(j/p)]);
 for(let c of vs)for(let z=0;z<p;z++){
   const cols=basis.map(x=>n(c,z,x));
   for(let j=0;j<4;j++)for(let k=0;k<4;k++){ck(pair(cols[j],cols[k])===pair(basis[j],basis[k]),"symplectic");checks++}
 }
 for(let c of vs)for(let d of vs){
   let z=mod(c[0]+d[1]),w=mod(c[1]+d[0]);
   for(let x of basis){ck(eq(n(c,z,n(d,w,x)),n(add(c,d),mod(z+w+e(c,d)),x)),"Heisenberg product");checks++}
 }
 for(let a=1;a<p;a++)for(let c of vs){
   const diag=x=>[mod(a*x[0]),mod(a*x[1]),x[2],x[3]];
   const v=[mod(a*c[0]),c[1]],z=mod(c[0]+c[1]);
   for(let x of basis){ck(eq(diag(n(c,z,x)),n(v,mod(a*z),diag(x))),"similitude action");checks++}
 }
 model.push({p,unipotentElements:p**3});
 }
 const rows=[];
 for(let s=-6;s<=6;s++)for(let c=-6;c<=18;c++){
   if(4*(c-6)>s*s||(c+6)**2<12*s*s)continue;
   rows.push([s,c]);
 }
 ck(rows.length===63,"Weil outer constraints count");checks++;
 const small=[5,7,11,13,17,19,23,29].map(p=>({p,matches:rows.filter(([s,c])=>(s-4)%p===0&&(c-6)%p===0)}));
 ck(small.filter(x=>x.p>=11).every(x=>x.matches.length===0),"local obstruction");checks++;
 ck(JSON.stringify(rows.filter(([s])=>s===4))===JSON.stringify([[4,8],[4,9],[4,10]]),"exact trace four interval");checks++;
 // For arbitrary p>=11, |s-4|<=10 and c-6 in {2,3,4}; no such p divides both.
 return {status:"PASS_HEISENBERG_AND_WEIL_OBSTRUCTION",checks,model,weilOuterCandidates:rows.length,traceFourCoefficients:rows.filter(([s])=>s===4),small};
}
console.log(JSON.stringify(verify(),null,2));

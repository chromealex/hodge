// STRING-09: exact centralizer and trace-descent identity checks.
function check(){
const ck=(x,s)=>{if(!x)throw Error(s)};let checks=0,rows=[];
for(const p of [3,5,7,11,13,17,19]){
 const m=x=>(x%p+p)%p;
 const J=[0,p-1,1,0],C=[1,0,0,p-1],I=[1,0,0,1];
 const mul=(a,b)=>[m(a[0]*b[0]+a[1]*b[2]),m(a[0]*b[1]+a[1]*b[3]),m(a[2]*b[0]+a[3]*b[2]),m(a[2]*b[1]+a[3]*b[3])];
 const eq=(a,b)=>a.every((x,j)=>x===b[j]),add=(a,b)=>a.map((x,j)=>m(x+b[j])),scale=(a,b)=>a.map(x=>m(x*b));
 let central=0,nonzero=0;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
 const M=[a,b,c,d],commutes=eq(mul(M,J),mul(J,M));
 ck(commutes===(a===d&&m(b+c)===0),"centralizer");checks++;
 if(!commutes)continue;
 central++;
 const conj=mul(mul(C,M),C);
 const tr=add(M,conj),Jm=mul(J,M),twisted=add(Jm,mul(mul(C,Jm),C));
 ck(eq(tr,scale(I,2*a))&&eq(twisted,scale(I,2*b)),"two descent traces");checks++;
 if(a||b){ck(tr.some(Boolean)||twisted.some(Boolean),"nonzero descent");checks++;nonzero++}
 }
 ck(central===p*p&&nonzero===p*p-1,"dimension");checks++;
 rows.push({p,centralizer:central,nonzero,tracePairDetectsAll:true});
}
return {status:"PASS_EXACT_CM_DESCENT_MODEL",checks,rows,scope:"Finite matrix identities, not evidence that the required Chow cycle exists."};
}
console.log(JSON.stringify(check(),null,2));

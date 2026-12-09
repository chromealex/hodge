// Exact finite-character residue checks; not an evaluation of a Katz measure.
function verify(){
 const results=[];
 for(const p of [5,7,13])for(const n of [1,2]){
  const m=p**n,mod=x=>(x%p+p)%p;
  const mul=(a,b)=>[mod(a[0]*b[0]),mod(a[0]*b[1]+a[1]*b[0]),mod(a[0]*b[2]+a[1]*b[1]+a[2]*b[0])];
  const add=(a,b)=>a.map((x,i)=>mod(x+b[i]));
  const scale=(a,c)=>a.map(x=>mod(c*x));
  const squares=new Set(Array.from({length:p-1},(_,i)=>mod((i+1)**2)));
  const nonsq=Array.from({length:p-1},(_,i)=>i+1).find(x=>!squares.has(x));
  const forms=[{name:"anisotropic",A:1,B:0,C:-nonsq,s:0},{name:"split",A:1,B:0,C:-1,s:2},{name:"double",A:1,B:2,C:1,s:1},{name:"axes",A:0,B:1,C:0,s:2}];
  let z=[1,0,0];const ts=[];for(let a=0;a<m;a++){ts.push(add(z,[-1,0,0]));z=mul(z,[1,1,0]);}
  let checks=0;const ok=(b,msg)=>{if(!b)throw Error(msg);checks++};
  for(const f of forms){
   let total=0,bad=0;
   for(let a=0;a<m;a++)for(let b=0;b<m;b++){
    if(a%p===0&&b%p===0)continue;
    let x=ts[a],y=ts[b],xx=mul(x,x),yy=mul(y,y),xy=mul(x,y);
    let value=add(add(scale(xx,f.A),scale(xy,f.B)),scale(yy,f.C));
    value=add(value,add(mul(xx,y),mul(x,yy)));
    ok(value[0]===0&&value[1]===0&&value[2]===mod(f.A*a*a+f.B*a*b+f.C*b*b),"quadratic residue");
    total++;if(value[2]===0)bad++;
   }
   ok(total===m*m-(m/p)**2,"primitive count");
   ok(bad===f.s*(p-1)*p**(2*n-2),"exceptional count");
   ok((total-bad)%(p**(n-1)*(p-1))===0,"orbit count");
   results.push({p,n,form:f.name,total,bad});
  }
  results[results.length-1].groupChecks=checks;
 }
 return {status:"PASS",checks:results.reduce((a,r)=>a+(r.groupChecks??0),0),results};
}
console.log(JSON.stringify(verify(),null,2));

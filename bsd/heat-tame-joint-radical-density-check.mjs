// HEAT-034: exact finite Cartan and commutator-form checks. Not a computation of actual number fields.
function verify(){
 let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 let rows=[];
 for(const p of [5,7,11,13,19]){
  const m=x=>(x%p+p)%p,split=p%4===1;
  const det=([a,b])=>m(a*a+b*b),mul=([a,b],[c,d])=>[m(a*c-b*d),m(a*d+b*c)];
  const torus=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(det([a,b]))torus.push([a,b]);
  const good=torus.filter(([a,b])=>det([a,b])===1&&det([m(a-1),b])!==0);
  const tSize=split?(p-1)**2:p*p-1,gSize=split?p-2:p;
  ok(torus.length===tSize,"Cartan count");ok(good.length===gSize,"admissible Cartan count");
  const e=([a,b],[c,d])=>m(a*d-b*c),B=(x,y)=>m(2*(e(x.slice(0,2),y.slice(2))+e(x.slice(2),y.slice(0,2))));
  const basis=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
  for(const x of basis)for(const y of basis){ok(B(x,y)===m(-B(y,x)),"alternation");for(const a of torus){const act=x=>[...mul(a,x.slice(0,2)),...mul(a,x.slice(2))];ok(B(act(x),act(y))===m(det(a)*B(x,y)),"similitude");}}
  for(let i=0;i<p**4;i++){let x=[i%p,Math.floor(i/p)%p,Math.floor(i/p**2)%p,Math.floor(i/p**3)];ok(basis.every(y=>B(x,y)===0)===(i===0),"nondegenerate commutator");}
  for(const a of good){const t=[m(a[0]-1),a[1]],values=new Set();for(let x=0;x<p;x++)for(let y=0;y<p;y++)values.add(mul(t,[x,y]).join(","));ok(values.size===p*p,"unique fixed division point");}
  const groupSize=BigInt(tSize)*BigInt(p)**5n,success=BigInt(gSize)*BigInt(p)**4n*BigInt(p-1);
  rows.push({p,type:split?"split":"inert",cartan:tSize,admissible:gSize,degree:String(groupSize),successfulLifts:String(success),conditionalSuccess:[p-1,p]});
 }
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};let num=1n,den=2n;for(const r of rows.filter(r=>[5,7,11,13].includes(r.p))){num*=BigInt(r.successfulLifts);den*=BigInt(r.degree)}const g=gcd(num,den);
 return {status:"PASS",checks,rows,jointFor5_7_11_13:[String(num/g),String(den/g)]};
}
console.log(JSON.stringify(verify(),null,2));

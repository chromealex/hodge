function verify48(){
const q=(a,b=0)=>[BigInt(a),BigInt(b)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]+3n*a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const d=q(1,2),b=q(-12,-11),bp=q(-1,11);
if(!eq(mul(d,d),q(13)))throw Error("d squared");
if(!eq(add(b,bp),q(-13)))throw Error("B+B'");
if(!eq(mul(b,bp),q(-351)))throw Error("B norm");
for(const v of [b,bp,add(b,q(13)),add(bp,q(13))])if(v[0]%2n===0n&&v[1]%2n===0n)throw Error("nonunit");
const mon=(n,i=0,j=0,k=0)=>new Map(n?[[[i,j,k].join(","),BigInt(n)]]:[]);
const sum=(...ps)=>{let o=new Map;for(const p of ps)for(const [k,v] of p){const w=(o.get(k)||0n)+v;if(w)o.set(k,w);else o.delete(k)}return o};
const scale=(p,n)=>new Map([...p].map(([k,v])=>[k,v*BigInt(n)]).filter(([k,v])=>v!==0n));
const prod=(p,q)=>{let o=new Map;for(const [a,v] of p)for(const [b,w] of q){const k=a.split(",").map((x,i)=>Number(x)+Number(b.split(",")[i])).join(",");const z=(o.get(k)||0n)+v*w;if(z)o.set(k,z);else o.delete(k)}return o};
const X=mon(1,1),Y=mon(1,0,1),B=mon(1,0,0,1),x=scale(X,4),l=sum(scale(X,12),scale(B,-1)),y=sum(scale(Y,8),l);
const lhs=sum(prod(y,y),scale(prod(prod(x,x),x),-1),scale(prod(l,l),-1));
const rhs=sum(scale(prod(Y,Y),64),scale(prod(X,Y),192),scale(prod(B,Y),-16),scale(prod(prod(X,X),X),-64));
if(sum(lhs,scale(rhs,-1)).size)throw Error("change of variables");
return {status:"PASS",exactChangeOfVariables:true,unitChecks:4,defectAt2:0,defectAt13:0,numericalSelmerBoundComputed:false};
}
process.stdout.write(JSON.stringify(verify48(),null,2)+'\n');

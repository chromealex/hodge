// AR37 exact finite-ring certificates.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const results=[];let totalBefore=0,totalAfter=0,lambdaChecks=0,homChecks=0,periodSteps=0,baseChecks=0;
 for(const [q,smallPeriod,forbidden,expected] of [
 [5,15,[2,7,11,14],[60,200,40,16,40,0]],
 [7,21,[2,8,10,13,16,17],[63,294,30,6,0,0]],
 [11,33,[25],[330,2420,340,80,220,0]],
 [13,39,[5,10],[468,4056,504,96,0,0]]
 ]){
 const Q=BigInt(q),M=Q*Q,mod=(a,m=M)=>(a%m+m)%m;
 const mul=(a,b)=>{let r=[0n,0n,0n];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[(i+j)%3]+=a[i]*b[j]*(i+j>=3?2n:1n);return r.map(x=>mod(x))};
 const pow=(a,e)=>{let r=[1n,0n,0n];while(e){if(e&1n)r=mul(r,a);a=mul(a,a);e>>=1n}return r};
 const t=[0n,1n,0n],eps=[M-1n,1n,0n],one=[1n,0n,0n],key=a=>a.join(","),eq=(a,b)=>a.every((x,i)=>x===b[i]);
 assert(eq(pow(t,3n),[2n,0n,0n])&&eq(mul(eps,[1n,1n,1n]),one),"ring identities");
 let period=0,U=one;do{U=mul(U,t);period++;assert(period<=10000,"period bound");periodSteps++}while(!eq(U,one));
 assert(period%3===0&&period%smallPeriod===0,"period covers conditions");
 const es=Array.from({length:q},(_,e)=>pow(eps,BigInt(e))),map=new Map(),res=new Set(),E=Q**6n-1n;
 function lambda(a){const b=pow(a,E);if(!b.every((v,i)=>mod(v-one[i],Q)===0n))return null;return b.map((v,i)=>mod((v-one[i])/Q,Q))}
 const v=lambda(eps);assert(v!==null,"unit");
 for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++){
 const x=[BigInt(a),BigInt(b),BigInt(c)],y=pow(x,Q);res.add(key(y));
 assert(eq(y,pow([x[0]+Q,x[1]+2n*Q,x[2]+3n*Q],Q)),"lift independence");baseChecks++;
 for(let e=0;e<q;e++){let k=key(mul(es[e],y));map.set(k,(map.get(k)||0)|(1<<e))}
 const w=lambda(x);if(w){const s=lambda(mul(x,eps));assert(s&&eq(s,w.map((a,i)=>mod(a+v[i],Q))),"Lambda homomorphism");homChecks++}
 }
 const scalar=new Set(Array.from({length:q},(_,b)=>String(mod(BigInt(b)**Q))));
 let pre=0,post=0,zeroOnly=0,nonunitPre=0,nonunitPost=0,remainingR=0;
 const rows=[];U=one;
 for(let r=1;r<=period;r++){U=mul(U,t);if(r%3===0)continue;let H=mod(2n**BigInt(r)),pr=0,po=0;
 for(let a=0;a<q*q;a++){
 const A=BigInt(a),N=mod(H-A**3n);if(!scalar.has(String(N)))continue;pre++;pr++;const nonunit=N%Q===0n;if(nonunit)nonunitPre++;
 const x=[mod(U[0]-A),U[1],U[2]],mask=map.get(key(x))||0;
 if(!nonunit){const w=lambda(x);assert(w,"unit at q");let independent=0;for(let e=0;e<q;e++){if(eq(w,v.map(z=>mod(BigInt(e)*z,Q))))independent|=1<<e}assert(independent===mask,"Fermat quotient equals enumeration");lambdaChecks++}
 if(mask&~1){post++;po++;if(nonunit)nonunitPost++}else if(mask&1)zeroOnly++;
 }
 assert((po===0)===forbidden.includes(r%smallPeriod),"forbidden residue compression");
 if(po)remainingR++;rows.push([r,pr,po]);
 }
 assert([period,pre,post,zeroOnly,nonunitPre,nonunitPost].every((x,i)=>x===expected[i]),"exact certificate counts");
 totalBefore+=pre;totalAfter+=post;
 results.push({q,period,smallPeriod,forbidden,pre,post,zeroOnly,nonunitPre,nonunitPost,remainingR,powerResidues:res.size,unitTwists:map.size,lambdaUnit: v.map(String)});
 }
 return {status:"PASS",totalBefore,totalAfter,lambdaChecks,homChecks,periodSteps,baseChecks,results};
}
console.log(JSON.stringify(verify(),null,2));

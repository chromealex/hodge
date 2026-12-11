function verifyGlobal01(){
 const as=(b,m)=>{if(!b)throw Error(m)};
 const gcd=(a,b)=>{while(b){let r=a%b;a=b;b=r}return a};
 const factor=n=>{let out=[];for(let p=2n;p*p<=n;p++){let k=0;while(n%p===0n){n/=p;k++}if(k)out.push([Number(p),k]);}if(n>1n)out.push([Number(n),1]);return out};
 const a=2n**3n*3n**5n*73n**3n,b=271n**3n,c=919n**3n;
 as(a+b===c&&gcd(a,b)===1n&&gcd(a,c)===1n&&gcd(b,c)===1n,"Nitaj control");
 const factors=[a,b,c].map(factor),contents=factors.map(x=>Number(x.reduce((s,[p,v])=>gcd(s,BigInt(v)),0n)));
 as(contents.join()==="1,3,3"&&factors.flat().every(x=>x[1]>=3),"not a perfect-power triple");
 const moduli=[3,5,7,8,11,13],S=new Set([2,3,5,7,11,13]);
 const oddOutsideS=factors.flat().filter(([p])=>!S.has(p));
 const support=moduli.map(m=>oddOutsideS.filter(([p,v])=>(2*v)%m!==0).map(([p])=>p));
 as(support[0].length===0&&support.slice(1).every(s=>s.length===3),"intersection vs union control");
 let checks=0;
 for(let e of [3,4,5,7,11,13])for(let n=1;n<=120;n++){let m=e===4?8:e;as((2*n%m===0)===(n%e===0),"inertia divisibility");checks++}
 const M=2n**8n*3n**5n*5n**3n*11n**2n,local=[M+1n,M,2n*M+1n];
 as(gcd(local[0],local[1])===1n&&gcd(local[1],local[2])===1n&&gcd(local[0],local[2])===1n,"CRT fixture");
 for(let p of [3,4,5,7,11,13])for(let q of [3,4,5,7,11,13])for(let r of [3,4,5,7,11,13]){
   as((local[0]**BigInt(p)+local[1]**BigInt(q)-local[2]**BigInt(r))%M===0n,"congruence fixture");
 }
 return {status:"PASS",nitaj:{terms:[a,b,c].map(String),factors,contents},moduli,ramificationSupportOutsideS:support,valuationChecks:checks,congruenceFixtures:216,universalBealProved:false,noveltyClaim:false};
}
console.log(JSON.stringify(verifyGlobal01(),null,2));

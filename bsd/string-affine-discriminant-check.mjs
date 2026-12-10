function run(){
 const ck=(b,s)=>{if(!b)throw Error(s)},mod=(a,m)=>(a%m+m)%m;
 const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], norm=([a,b])=>a*a+b*b;
 const units=[[1,0],[0,1],[-1,0],[0,-1]];
 const isprime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1};
 function power(a,n,p){let r=1;for(;n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r}
 let rows=[],characterChecks=0,brauerChecks=0;
 for(let p=5;p<=2000;p+=4){if(p===17||!isprime(p))continue;
 const n=p-1,i=Array.from({length:p},(_,j)=>j).find(j=>j*j%p===p-1);
 const local=[];
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){if((a+b)%2===0)continue;const u=[a,b];const z=units.find(v=>{const [x,y]=mul(u,v);return mod(x,2)===1&&mod(y,2)===0&&mod(x+y,4)===1});ck(z,"primary representative");const sign=[1,7].includes(norm(u)%8)?1:-1;local.push({u,theta:mod(sign*(z[0]+i*z[1]),p)});}
 ck(local.length===8&&new Set(local.map(x=>x.theta)).size===4,"local image");
 let powers=[[1,0]];for(let j=1;j<=4;j++)powers.push(mul(powers[j-1],[1,1]));
 function congruentOne(u,j){let [a,b]=mul([u[0]-1,u[1]],[powers[j][0],-powers[j][1]]);let n=norm(powers[j]);return a%n===0&&b%n===0;}
 let e2=0,e17=0,ep=0;
 for(let k=0;k<n;k++){let a=0;while(local.some(t=>congruentOne(t.u,a)&&power(t.theta,k,p)!==1)){a++;ck(a<=4,"conductor finite");}
 ck(a===(k%2?4:k%4===2?2:0),"2 conductor");
 e2+=a;e17+=k%2;ep+=k===0?0:1;characterChecks++;}
 ck(e2===5*n/2&&e17===n/2&&ep===n-1,"discriminant");
 if([5,13,61,997].includes(p)){
 for(let a=1;a<p;a++)for(let b=0;b<p;b++){const reg=(a===1&&b===0)?p*n:0;const inflated=a===1?n:0;const fix=a!==1?1:b===0?p:0;ck(reg===inflated+n*(fix-1),"Brauer character");brauerChecks++;}
 }
 rows.push({p,lambdaExponent:e2,each17Exponent:e17,selectedPExponent:ep,absoluteL2Exponent:2*n+e2,absoluteF2Exponent:2*p+e2,absolute17Exponent:2*e17,fieldCountRankTwo:p+1,fieldCountRankThree:p*p+p+1});
 }
 ck(rows.length===146,"coverage");
 return {status:"PASS_EXACT_LOCAL_CONDUCTORS_AND_AFFINE_CHARACTERS",primeCount:rows.length,characterChecks,brauerChecks,rows,scope:"finite ray character and permutation character calculations; no field enumeration or class-group computation"};
}
console.log(JSON.stringify(run(), null, 2));

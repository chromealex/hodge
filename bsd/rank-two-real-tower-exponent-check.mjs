// Exact recurrence and exponent bookkeeping, not a computation of Heegner points or leading L-values.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const p=5n,a=-2n,mod=(x,m)=>(x%m+m)%m;
 const prec=5n**8n;
 let alpha=3n,P=5n;while(P<prec){let j=0n;while(mod((alpha+j*P)**2n-a*(alpha+j*P)+p,P*p)!==0n)j++;alpha+=j*P;P*=p}
 let beta=mod(a-alpha,prec);ok(mod(alpha*beta,prec)===p,"roots");
 const S=[1n,a];for(let d=2;d<=8;d++)S.push(a*S[d-1]-p*S[d-2]);
 const pow=(x,n,m)=>{let r=1n;while(n-- >0)r=mod(r*x,m);return r};
 const rows=[];
 for(let n=1;n<=8;n++){
  let m=p**BigInt(n),f=0n,c=0n,weighted=0n;
  for(let k=1;k<=n;k++){let phi=(p-1n)*p**BigInt(k-1);f+=phi;c+=BigInt(k+1)*phi;weighted+=BigInt(-2*n+k+1)*phi;let d=n-k;
   let sum=0n;for(let j=0;j<=d;j++)sum=mod(sum+pow(alpha,j,prec)*pow(beta,d-j,prec),prec);
   ok(sum===mod(S[d],prec)&&mod(S[d],p)!==0n,"Lucas coefficient and unit")
  }
  ok(f===m-1n,"character count");
  let exp=BigInt(n)*(m-4n)+weighted;
  ok(exp===3n*(m-1n)/4n-2n*BigInt(n),"fixed height exponent");
  ok(c-exp-BigInt(n)*(m+2n)===0n,"all discriminant powers cancel");
  rows.push({n,degree:String(m),conductorExponent:String(c),regulatorExponent:String(exp),remainingExponent:0})
 }
 return {status:"PASS",unitRootMod:String(prec),alpha:String(alpha),lucas:S.map(String),rows,syntheticOnly:true}
}
console.log(JSON.stringify(verify(),null,2));

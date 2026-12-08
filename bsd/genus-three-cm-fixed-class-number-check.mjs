// Exact norm and splitting certificates for the fixed CM field B.
function verify(){
 const Z=(a,b=0)=>[BigInt(a),BigInt(b)],add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[0],-x[1]],mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]],sub=(x,y)=>add(x,neg(y)),norm=x=>x[0]**2n+x[1]**2n;
 const A=Z(-11,10),B=Z(7,-4),C=Z(3,2);
 function determinant(m){return add(sub(mul(m[0][0],sub(mul(m[1][1],m[2][2]),mul(m[1][2],m[2][1]))),mul(m[0][1],sub(mul(m[1][0],m[2][2]),mul(m[1][2],m[2][0])))),mul(m[0][2],sub(mul(m[1][0],m[2][1]),mul(m[1][1],m[2][0]))));}
 function timesS(v){return [neg(mul(C,v[2])),sub(v[0],mul(B,v[2])),sub(v[1],mul(A,v[2]))];}
 function normG(a,b,c){let v=[mul(c,c),sub(mul(Z(2),mul(a,c)),mul(b,b)),mul(a,a)],v1=timesS(v),v2=timesS(v1);return determinant(v.map((x,i)=>[x,v1[i],v2[i]]));}
 const checks=[
 ["r",Z(0),Z(1),Z(0),13n],
 ["r-1",Z(0),Z(1),Z(-1),64n],
 ["r-i",Z(0),Z(1),Z(0,-1),512n],
 ["r^2+(1-i)r+i",Z(1),Z(1,-1),Z(0,1),61n*8n**4n],
 ["(-2-i)r^2+(-2-2i)r+2-i",Z(-2,-1),Z(-2,-2),Z(2,-1),41n*8n**8n]];
 const norms=checks.map(([name,a,b,c,N])=>{let v=normG(a,b,c);if(norm(v)!==N)throw Error(name);return {name,relative:v.map(String),absolute:String(N)}});
 const disc=2n**18n*13n**5n,fac=Array.from({length:12},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
 // pi>3.14 gives an exact strict upper bound M<72.
 if(400n**12n*fac**2n*disc>=72n**2n*314n**12n*12n**24n)throw Error("Minkowski bound");
 const mod=x=>(x%13+13)%13;
 function order(v){let k=1,w=v;while(w!==1){w=mod(w*v);if(++k>12)throw Error("order");}return k;}
 function prime(p){for(let j=2;j*j<=p;j++)if(p%j===0)return false;return p>1;}
 let low=[{norm:8,count:1},{norm:13,count:1}],splitting=[];
 for(let p=3;p<72;p++)if(prime(p)&&p!==13){
 let vals=[];if(p%4===3){if(p*p>71)continue;vals=[[-p,0,p*p]];}
 else for(let a=1;a*a<p;a+=2){let b=Math.sqrt(p-a*a);if(Number.isInteger(b)&&b%2===0){let s=(a+b)%4===1?1:-1;vals=[[s*a,s*b,p],[s*a,-s*b,p]];break;}}
 for(let [a,b,N] of vals){let o=order(mod(mod(a+5*b)**2)),n=BigInt(N)**BigInt(o);splitting.push({p,a,b,f:o,norm:String(n)});if(n<72n)low.push({norm:Number(n),count:6/o});}
 }
 if(order(mod(6*6))!==6||order(mod(6**4))!==3)throw Error("ramified or conjugate prime");
 if(low.map(x=>x.norm+":"+x.count).join(",")!=="8:1,13:1,41:6,61:6")throw Error("small primes");
 const D=251398945898609190730856497212413935039366774001970n,discF=2n**42n*13n**11n*D**12n;
 return {status:"PASS",discB:String(disc),minkowskiUpperBound:72,smallPrimeIdeals:low,norms,splitting,discFFormula:"2^42 * 13^11 * D^12",discFDigits:discF.toString().length};
}
console.log(JSON.stringify(verify(),null,2));

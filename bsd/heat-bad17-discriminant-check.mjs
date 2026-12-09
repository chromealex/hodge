// Rational verification of inequalities in theory-heat-bad17-discriminant-descent.md.
function verify(){
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
 const Q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denom');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
 const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),lt=(a,b)=>a[0]*b[1]<b[0]*a[1],pow=(a,n)=>Q(a[0]**BigInt(n),a[1]**BigInt(n));
 const chk=(b,m)=>{if(!b)throw Error(m)};
 const core=x=>{let z=div(sub(x,Q(1)),add(x,Q(1)));chk(!lt(z,Q(0))&&!lt(Q(1,3),z),'log range');let s=Q(0);for(let j=0;j<30;j++)s=add(s,div(pow(z,2*j+1),Q(2*j+1)));s=mul(Q(2),s);let r=div(mul(Q(2),pow(z,61)),mul(Q(61),sub(Q(1),pow(z,2))));return [s,add(s,r)]};
 const l2=core(Q(2));
 const log=x=>{let k=0;while(lt(Q(2),x)){x=div(x,Q(2));k++}let [a,b]=core(x);return [add(a,mul(Q(k),l2[0])),add(b,mul(Q(k),l2[1]))]};
 const atan=k=>{let s=Q(0);for(let j=0;j<16;j++)s=add(s,Q(j%2?-1:1,BigInt(2*j+1)*BigInt(k)**BigInt(2*j+1)));return [s,add(s,Q(1,33n*BigInt(k)**33n))]};
 const a=atan(5),b=atan(239),pi=[sub(mul(Q(16),a[0]),mul(Q(4),b[1])),sub(mul(Q(16),a[1]),mul(Q(4),b[0]))];
 chk(lt(Q(314159,100000),pi[0])&&lt(pi[1],Q(314160,100000)),'pi');
 let H=Q(0);for(let j=1;j<=100;j++)H=add(H,Q(1,j));let gamma=sub(sub(H,log(Q(100))[1]),Q(1,200));chk(lt(Q(5772,10000),gamma),'gamma');
 const zUpper=(s,n)=>{let a=Q(0);for(let k=1;k<=n;k++)a=add(a,Q(1,BigInt(k)**BigInt(s)));return add(a,Q(1,BigInt(s-1)*BigInt(n)**BigInt(s-1)))};
 chk(lt(zUpper(3,20),Q(1203,1000))&&lt(zUpper(7,8),Q(1009,1000)),'zeta upper');
 const l17=log(Q(17));chk(lt(Q(283,100),l17[0])&&lt(l17[1],Q(284,100)),'log17');
 chk(lt(pi[1],pow(Q(1773,1000),2))&&lt(Q(17),pow(Q(4124,1000),2)),'sqrt upper');
 let x=Q(81,16),term=Q(1),e=term;for(let j=1;j<=30;j++){term=div(mul(term,x),Q(j));e=add(e,term)}e=add(e,div(div(mul(term,x),Q(31)),sub(Q(1),div(x,Q(32)))));chk(lt(e,Q(159)),'exp');
 const logRd=(a,b,n)=>div(add(mul(Q(a),l2[1]),mul(Q(b),l17[1])),Q(n));
 const pilo=Q(314159,100000),baseM=sub(add(gamma,log(mul(Q(4),pilo))[0]),logRd(24,7,16)),baseL=sub(add(gamma,log(mul(Q(8),pilo))[0]),logRd(72,23,32));
 const gM=div(mul(Q(14),Q(1203,1000)),Q(64)),gapM=sub(baseM,gM);
 const gL=add(sub(div(mul(Q(14),Q(1203,1000)),Q(81)),div(mul(Q(372),Q(33,32)),Q(81**2))),div(mul(Q(15240),Q(1009,1000)),Q(81**3)));
 const poleM4=div(mul(Q(16),Q(1773,1000)),Q(64)),poleM3=div(mul(Q(16),Q(1773,1000)),Q(48)),primeM=mul(Q(1,72),mul(Q(283,100),sub(Q(1),div(pow(Q(284,100),2),Q(64)))));
 const n=32*17**3,poleL=div(mul(Q(18),mul(Q(1773,1000),Q(159))),Q(n)),primeL=div(mul(Q(283,100),sub(Q(1),div(pow(Q(284,100),2),Q(81)))),mul(Q(16),Q(4124,1000)));
 chk(lt(Q(565,1000),gapM)&&lt(poleM4,gapM),'hM at least four impossible');
 chk(lt(Q(34,1000),primeM)&&lt(poleM3,add(gapM,primeM)),'hM=3 impossible');
 chk(lt(Q(205,1000),baseL)&&lt(gL,Q(179,1000))&&lt(poleL,Q(33,1000))&&lt(Q(38,1000),primeL),'L coarse bounds');
 chk(lt(Q(31,1000),sub(add(sub(baseL,gL),primeL),poleL)),'L negative zero margin');
 const f=a=>Number(a[0]*1000000000n/a[1])/1e9;
 return {status:"PASS_EXACT_RATIONAL_BOUNDS",degreeM:16,degreeHypotheticalL:n,gapM_lower:f(gapM),poleM4_upper:f(poleM4),poleM3_upper:f(poleM3),primeM_lower:f(primeM),baseL_lower:f(baseL),G_L_upper:f(gL),poleL_upper:f(poleL),primeL_lower:f(primeL),negativeZeroMargin_lower:f(sub(add(sub(baseL,gL),primeL),poleL)),note:"Decimal display is diagnostic; every assertion uses exact rational cross multiplication."};
}
console.log(JSON.stringify(verify(),null,2));

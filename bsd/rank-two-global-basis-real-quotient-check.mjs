// Rigorous global saturation by a bounded-height fundamental parallelogram, plus independent real quotient enclosure.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
 const f=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
 function isqrt(x){if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
 const A=1156n,S=1000000n,loglo=693147n,loghi=693148n;
 // Prove the log(2) interval by the atanh series in exact rational arithmetic.
 let sum=f(0n);for(let j=0;j<12;j++){let k=BigInt(2*j+1);sum=add(sum,f(2n,k*3n**k))}
 let upper=add(sum,f(18n,8n*25n*3n**25n));
 ok(sum[0]*S>loglo*sum[1]&&upper[0]*S<loghi*upper[1],"log2 interval");
 // e>8/3, hence both height-error constants are <exp(16).
 ok(8n**16n>3n**16n*64n*17n**4n&&8n**16n>3n**16n*(1n+A)**2n,"height-error constants");
 function hbound(a,b,n){
  for(let i=0;i<n;i++){let U=(a*a+A*b*b)**2n,V=4n*a*b*(a*a-A*b*b);ok(V!==0n,"non-torsion doubling");[a,b]=f(U,V)}
  const H=abs(a)>b?abs(a):b,bits=H.toString(2).length,N=4n**BigInt(n);
  let lo=(3n*BigInt(bits-1)*loglo-16n*S)/(3n*N),hi=(3n*BigInt(bits)*loghi+16n*S+3n*N-1n)/(3n*N);
  return [lo,hi];
 }
 const P=[f(306n,8n),f(6936n,64n)],Q=[f(850n,9n),f(69360n,81n)];
 let k=div(sub(Q[1],P[1]),sub(Q[0],P[0])),R=sub(sub(sq(k),P[0]),Q[0]);
 const rows=[P[0],Q[0],R].map(([a,b])=>hbound(a,b,5));
 const [a,c,s]=rows,offlo=(s[0]-a[1]-c[1])/2n,offhi=(s[1]-a[0]-c[0]+1n)/2n;
 ok(offlo>0n,"positive off-diagonal");
 const ceil=(a,b)=>(a+b-1n)/b;
 const detlo=(a[0]*c[0]-offhi**2n)/S,dethi=ceil(a[1]*c[1]-offlo**2n,S);
 ok(a[1]+c[1]+2n*offhi<7n*S,"fundamental box height <7/4");
 // h(x) <= canonical height+16/3 < 11 log 2, so numerator, denominator <2048.
 ok(21n*S+64n*S<132n*loglo,"height cutoff"); // (7/4+16/3)*12=85
 let checked=0,points=[];
 for(let d=1n;d*d<2048n;d++)for(let a=-2047n;a<=2047n;a++){
  if(gcd(a,d)!==1n)continue;let v=a*(a*a-A*d**4n);if(v<0n)continue;checked++;
  let y=isqrt(v);if(y*y!==v)continue;
  if(y===0n){ok(d===1n&&(a===0n||abs(a)===34n),"torsion");continue}
  const h=hbound(a,d*d,3);ok(h[0]>1750000n,"no point in fundamental box");points.push({x:[String(a),String(d*d)],absY:String(y),heightLowerScaled:String(h[0])});
 }
 // Omega =4/sqrt(34)*int_0^1 [2/sqrt(1+t+t^2+t^3)] du, t=1-u^2.
 // monotone endpoint quadrature with interval sqrt via scaled integer floor.
 const J=512n,scale=10n**12n,den=J*J;
 function ep(j){let t=den-j*j,num=den**3n+t*den**2n+t*t*den+t**3n;
  // floor sqrt(num/den^3) times scale
  let r=isqrt(num*scale*scale/den**3n);
  return [2n*scale*scale/(r+1n),ceil(2n*scale*scale,r)]
 }
 let ilo=0n,ihi=0n;for(let j=0n;j<=J;j++){let [l,h]=ep(j);if(j<J)ilo+=l;if(j>0n)ihi+=h}
 let root=isqrt(34n*scale*scale),omegaLo=4n*ilo*scale/(J*(root+1n)),omegaHi=ceil(4n*ihi*scale,J*root);
 // Input previous exact interval rounded out: 12.2975 <= L'' <=13.2502.
 const qlo=12297500n*S*scale/(2n*dethi*omegaHi),qhi=ceil(13250200n*S*scale,2n*detlo*omegaLo);
 ok(qlo>950000n&&qhi<1050000n,"real quotient enclosure");
 return {status:"PASS",heightScale:String(S),rows:rows.map(r=>r.map(String)),offdiag:[String(offlo),String(offhi)],regulator:[String(detlo),String(dethi)],enumeratedSquareTests:checked,nonTorsionXCandidates:points,globalBasis:true,periodScale:String(scale),period:[String(omegaLo),String(omegaHi)],realQuotient:[String(qlo),String(qhi)]}
}
console.log(JSON.stringify(verify(),null,2));

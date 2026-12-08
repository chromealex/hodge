// Exact unramified local Miller logarithms modulo 13^2.
function verify(){
 const p=13,q=169,n=6,mod=a=>(a%q+q)%q;
 const D=251398945898609190730856497212413935039366774001970n,m=1773870n,nn=169691n;
 const d=Number(D%169n),i=70;
 if(mod(i*i+1)!==0||i%13!==5)throw Error("i");
 const coeff=[mod(3-2*i),0,mod(7+4*i),0,mod(-11-10*i),0];
 const v=a=>[mod(a),0,0,0,0,0],zero=v(0),one=v(1);
 const va=(a,b)=>a.map((x,j)=>mod(x+b[j])),vn=a=>a.map(x=>mod(-x)),vs=(a,b)=>va(a,vn(b));
 function vm(a,b){let w=Array(11).fill(0);for(let j=0;j<6;j++)for(let k=0;k<6;k++)w[j+k]=mod(w[j+k]+a[j]*b[k]);for(let k=10;k>=6;k--)for(let j=0;j<6;j++)w[k-6+j]=mod(w[k-6+j]-w[k]*coeff[j]);return w.slice(0,6);}
 function ip(a){for(let j=1;j<q;j++)if(mod(a*j)===1)return j;throw Error("scalar inverse");}
 const r=[0,1,0,0,0,0],rinv=coeff.slice(1).concat(1).map(a=>mod(-a*ip(coeff[0]))),x=vm(v(d),rinv),ys=vs(vm(vm(x,x),x),vm(v(d*d),x));
 if(vm(r,rinv).join()!=one.join())throw Error("r inverse");
 const R=a=>[v(a),zero.slice()],eq=(a,b)=>a[0].join()===b[0].join()&&a[1].join()===b[1].join();
 const aadd=(a,b)=>[va(a[0],b[0]),va(a[1],b[1])],aneg=a=>[vn(a[0]),vn(a[1])],sub=(a,b)=>aadd(a,aneg(b)),mul=(a,b)=>[va(vm(a[0],b[0]),vm(vm(a[1],b[1]),ys)),va(vm(a[0],b[1]),vm(a[1],b[0]))];
 function pow(a,e){let s=R(1);while(e){if(e&1n)s=mul(s,a);a=mul(a,a);e>>=1n;}return s;}
 const Q=13n**12n;
 function inv(a){let b=pow(a,Q*(Q-1n)-1n);if(!eq(mul(a,b),R(1)))throw Error("nonunit");return b;}
 const is0=a=>eq(a,R(0)),is0mod=a=>a.flat().every(x=>x%13===0);
 const modEq=(a,b)=>is0mod(sub(a,b)),T=[ [x,zero.slice()],[zero.slice(),one.slice()] ];
 const A=R(-d*d);
 function add(P,S){if(!P)return S;if(!S)return P;let [x,y]=P,[u,w]=S;if(eq(x,u)&&is0(aadd(y,w)))return null;let s=eq(x,u)?mul(aadd(mul(R(3),mul(x,x)),A),inv(mul(R(2),y))):mul(sub(w,y),inv(sub(u,x)));let a=sub(sub(mul(s,s),x),u);return[a,sub(mul(s,sub(x,a)),y)];}
 function scale(P,k){let s=null;while(k){if(k%2)s=add(s,P);P=add(P,P);k=Math.floor(k/2);}return s;}
 const T2=add(T,T),T3=add(T2,T),T6=add(T3,T3),T12=add(T6,T6);
 if(add(T12,T)!==null)throw Error("torsion");
 const IT=[aneg(T[0]),mul(R(i),T[1])],I2=scale(IT,2);
 if(!eq(T3[0],I2[0])||!eq(T3[1],I2[1]))throw Error("pibar");
 if(!modEq(pow(T[0],13n),scale(T,7)[0])||!modEq(pow(T[1],13n),scale(T,7)[1]))throw Error("Frobenius");
 function g(P,S,Z){let [x,y]=P,[u,w]=S,[a,b]=Z;if(eq(x,u)&&is0(aadd(y,w)))return sub(a,x);let s=eq(x,u)?mul(aadd(mul(R(3),mul(x,x)),A),inv(mul(R(2),y))):mul(sub(w,y),inv(sub(u,x)));let W=add(P,S);return mul(sub(sub(b,y),mul(s,sub(a,x))),inv(sub(a,W[0])));}
 function miller(Z){let t=R(1),P=T;for(let bit of "101"){t=mul(mul(t,t),g(P,P,Z));P=add(P,P);if(bit==="1"){t=mul(t,g(P,T,Z));P=add(P,T);}}return t;}
 const s=a=>R(Number((a%169n+169n)%169n)),rat=(a,b)=>mul(s(a),inv(s(b)));
 const h=3n*m*m+nn*nn,B=(m+nn)*(3n*m-nn);
 let P=[rat(D*h,4n*m*nn),rat(D*D,8n*m*m*nn*nn)],S=[rat(-D*h,B),rat(2n*D*D,B*B)],U=add(P,S);
 const values=[P,S,U].map((Z,j)=>{if(!Z)throw Error("infinity");if(!eq(mul(Z[1],Z[1]),aadd(mul(mul(Z[0],Z[0]),Z[0]),mul(A,Z[0]))))throw Error("point");let u=miller(Z),w=pow(u,Q-1n);if(!modEq(w,R(1)))throw Error("Fermat");let log=sub(w,R(1)).flat().map(x=>{if(x%13)throw Error("log");return x/13});return {j,log,zero:log.every(x=>x===0)};});
 const expected=["0,0,0,0,0,0,0,9,0,11,0,12","0,0,0,0,0,0,0,4,0,2,0,1","0,0,0,0,0,0,0,0,0,0,0,0"];
 if(values.some((v,j)=>v.log.join()!==expected[j]))throw Error("local residue");
 return {status:"PASS",coeff,i,d,Q:String(Q),values};
}
console.log(JSON.stringify(verify(),null,2));

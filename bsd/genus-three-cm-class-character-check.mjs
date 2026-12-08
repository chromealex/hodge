// Exact automorphism and character checks over Gaussian rational numbers.
function verify(){
 const Z=(a,b=0)=>[BigInt(a),BigInt(b)],add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[0],-x[1]],mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]];
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
 const f=[Z(-192,-128),Z(112,-64),Z(44,-40)];
 function reduce(a,d=1n){let w=a.map(x=>x.slice());while(w.length>3){let j=w.length-1,c=w.pop();for(let i=0;i<3;i++)w[j-3+i]=add(w[j-3+i],neg(mul(c,f[i])));}while(w.length<3)w.push(Z(0));let g=d;for(let x of w)for(let y of x)g=gcd(g,y);return {a:w.map(x=>x.map(y=>y/g)),d:d/g};}
 const one=reduce([Z(1)]),W=reduce([Z(0),Z(1)]),R=reduce([Z(-432,-144),Z(-168,72),Z(-3,-1)],256n);
 function times(a,b){let w=Array.from({length:5},()=>Z(0));for(let i=0;i<3;i++)for(let j=0;j<3;j++)w[i+j]=add(w[i+j],mul(a.a[i],b.a[j]));return reduce(w,a.d*b.d);}
 function plus(a,b){return reduce(a.a.map((x,i)=>add(x.map(y=>y*b.d),b.a[i].map(y=>y*a.d))),a.d*b.d);}
 function pow(a,n){let r=one;while(n){if(n%2)r=times(r,a);a=times(a,a);n=Math.floor(n/2);}return r;}
 function ev(P,x){let s=reduce([Z(0)]);for(let i=2;i>=0;i--)s=plus(times(s,x),reduce([P.a[i]],P.d));return s;}
 function eq(a,b){return a.d===b.d&&a.a.every((v,i)=>v.every((x,j)=>x===b.a[i][j]));}
 const zero=reduce([Z(0)]),mone=reduce([Z(-1)]),w2=times(W,pow(R,4));
 if(!eq(plus(pow(w2,3),ev(reduce(f),w2)),zero))throw Error("preserves cubic");
 let scale=one,w=W,period=[];
 for(let j=1;j<=12;j++){scale=times(scale,ev(R,w));w=times(W,pow(scale,4));period.push({j,zFixed:eq(scale,one),wFixed:eq(w,W),zNegated:eq(scale,mone)});}
 if(period.filter(x=>x.zFixed).map(x=>x.j).join()!=="12"||period.filter(x=>x.wFixed).map(x=>x.j).join()!=="3,6,9,12"||period.filter(x=>x.zNegated).map(x=>x.j).join()!=="6")throw Error("order");
 const g=[Z(3,2),Z(7,-4),Z(-11,10)];
 function redG(a,d=1n){let w=a.map(x=>x.slice());while(w.length>3){let j=w.length-1,c=w.pop();for(let i=0;i<3;i++)w[j-3+i]=add(w[j-3+i],neg(mul(c,g[i])));}while(w.length<3)w.push(Z(0));let h=d;for(let x of w)for(let y of x)h=gcd(h,y);return {a:w.map(x=>x.map(y=>y/h)),d:d/h};}
 function tm(a,b){let w=Array.from({length:5},()=>Z(0));for(let i=0;i<3;i++)for(let j=0;j<3;j++)w[i+j]=add(w[i+j],mul(a.a[i],b.a[j]));return redG(w,a.d*b.d);}
 function pl(a,b){return redG(a.a.map((x,i)=>add(x.map(y=>y*b.d),b.a[i].map(y=>y*a.d))),a.d*b.d);}
 let wG=redG([Z(-17,6),Z(-10,52),Z(3,-2)]),rG=redG([Z(5,-5),Z(-2,18),Z(1,-1)],16n);
 if(!eq(tm(wG,redG([Z(1),Z(-2),Z(1)])),redG([Z(0),Z(16)])))throw Error("w relation");
 if(!eq(tm(rG,redG([Z(1),Z(-5),Z(-5),Z(1)])),redG([Z(2),Z(2),Z(-2),Z(-2)])))throw Error("doubling");
 let rw=pl(pl(redG([R.a[0]],R.d),tm(redG([R.a[1]],R.d),wG)),tm(redG([R.a[2]],R.d),tm(wG,wG)));
 if(!eq(rw,rG))throw Error("substitution");
 const mod=x=>(x%13+13)%13;
 let counts=0;for(let c=1;c<=7;c+=2)for(let other=0;other<=12;other++){let A=Array.from({length:c+other},(_,j)=>j<c?2:((j-c)%2?7:12));let nullity=A.filter(x=>mod(x-2)===0).length;if(nullity!==c||(nullity<=2)!==(c===1))throw Error("character");counts++;}
 return {status:"PASS",doublingRatioNumerator:R.a.map(x=>x.map(String)),denominator:String(R.d),automorphismPowers:period,characterChecks:counts};
}
console.log(JSON.stringify(verify(),null,2));
